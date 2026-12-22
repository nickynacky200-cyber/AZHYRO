import { AudioBufferSource, BufferTarget, CanvasSource, Mp4OutputFormat, Output, Quality } from "mediabunny";
import { renderSlidePng, type RenderAspect, type RenderScene } from "@/lib/render-recap";
import type { RecapSlide } from "@/lib/recap";

export type VideoExportOptions = {
  slides: RecapSlide[];
  themeId: string;
  aspect: RenderAspect;
  scenes: Record<string, RenderScene>;
  durations: Record<string, number>;
  transitions: Record<string, "fade" | "dissolve" | "cut" | "wipe" | "page-turn">;
  photoUrl?: string;
  audioBlob?: Blob;
  audioVolume?: number;
  fadeInSeconds?: number;
  fadeOutSeconds?: number;
  onProgress?: (progress: number, label: string) => void;
};

const dimensions: Record<RenderAspect, { width: number; height: number }> = {
  "9:16": { width: 1080, height: 1920 },
  "1:1": { width: 1080, height: 1080 },
  "16:9": { width: 1920, height: 1080 },
};

function waitForFrame() {
  return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

async function prepareAudio(
  blob: Blob,
  durationSeconds: number,
  volume: number,
  fadeInSeconds: number,
  fadeOutSeconds: number,
): Promise<AudioBuffer> {
  const AudioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) throw new Error("This browser cannot decode audio for MP4 export.");
  const context = new AudioContextCtor();
  try {
    const decoded = await context.decodeAudioData(await blob.arrayBuffer());
    const sampleRate = decoded.sampleRate;
    const length = Math.max(1, Math.ceil(durationSeconds * sampleRate));
    const output = context.createBuffer(decoded.numberOfChannels, length, sampleRate);
    const fadeIn = Math.max(0, fadeInSeconds);
    const fadeOut = Math.max(0, fadeOutSeconds);
    for (let channel = 0; channel < decoded.numberOfChannels; channel++) {
      const source = decoded.getChannelData(channel);
      const target = output.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        const sourceIndex = i % source.length;
        const time = i / sampleRate;
        const remaining = durationSeconds - time;
        const inGain = fadeIn > 0 ? Math.min(1, time / fadeIn) : 1;
        const outGain = fadeOut > 0 ? Math.min(1, remaining / fadeOut) : 1;
        target[i] = source[sourceIndex] * (volume / 100) * Math.min(inGain, outGain);
      }
    }
    return output;
  } finally {
    await context.close();
  }
}

export async function exportStoryMp4(options: VideoExportOptions): Promise<Blob> {
  const { slides, themeId, aspect, scenes, durations, transitions, photoUrl, audioBlob, onProgress } = options;
  if (!slides.length) throw new Error("There are no visible chapters to export.");
  if (!("VideoEncoder" in window) || (audioBlob && !("AudioEncoder" in window))) {
    throw new Error("MP4 export needs a modern browser with WebCodecs. Update Chrome or try a supported desktop browser.");
  }
  const { width, height } = dimensions[aspect];
  const durationMs = slides.reduce((sum, slide) => sum + (durations[slide.id] ?? 5000), 0);
  if (durationMs > 90_000) throw new Error("This first MP4 exporter is limited to 2 minutes to protect phone memory. Shorten the story and try again.");
  const fps = 30;
  const totalFrames = Math.ceil((durationMs / 1000) * fps);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("Canvas rendering is unavailable in this browser.");

  const output = new Output({ format: new Mp4OutputFormat(), target: new BufferTarget() });
  const videoSource = new CanvasSource(canvas, { codec: "avc", quality: new Quality("medium") });
  output.addVideoTrack(videoSource, { frameRate: fps });
  let audioSource: AudioBufferSource | undefined;
  if (audioBlob) {
    audioSource = new AudioBufferSource({ codec: "aac", quality: new Quality("medium") });
    output.addAudioTrack(audioSource);
  }

  const audioContextCtor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (audioBlob && !audioContextCtor) throw new Error("Audio decoding is unavailable in this browser.");
  const audioBuffer = audioBlob
    ? await prepareAudio(audioBlob, durationMs / 1000, options.audioVolume ?? 70, options.fadeInSeconds ?? 1.5, options.fadeOutSeconds ?? 2)
    : null;

  const bitmaps: ImageBitmap[] = [];
  try {
    onProgress?.(2, "Preparing chapter artwork…");
    for (let i = 0; i < slides.length; i++) {
      const scene = scenes[slides[i].id];
      const png = await renderSlidePng(slides[i], i, slides.length, themeId, scene, photoUrl, aspect);
      bitmaps.push(await createImageBitmap(png));
      onProgress?.(Math.round(2 + ((i + 1) / slides.length) * 8), "Preparing chapter " + (i + 1) + " of " + slides.length);
    }
    await output.start();
    if (audioSource && audioBuffer) await audioSource.add(audioBuffer);

    const slideStarts: number[] = [];
    let cursor = 0;
    for (const slide of slides) {
      slideStarts.push(cursor);
      cursor += (durations[slide.id] ?? 5000) / 1000;
    }
    const transitionSeconds = 0.55;
    for (let frame = 0; frame < totalFrames; frame++) {
      const time = frame / fps;
      let slideIndex = slideStarts.length - 1;
      for (let i = 0; i < slideStarts.length; i++) {
        if (storyTime < slideStarts[i] + (durations[slides[i].id] ?? 5000) / 1000) { slideIndex = i; break; }
      }
      const slide = slides[slideIndex];
      const slideStart = slideStarts[slideIndex];
      const slideDuration = (durations[slide.id] ?? 5000) / 1000;
      const localTime = storyTime - slideStart;
      const transition = transitions[slide.id] ?? (slideIndex === 0 ? "fade" : "dissolve");
      const isTransition = slideIndex > 0 && transition !== "cut" && localTime < transitionSeconds;
      const progress = isTransition ? Math.min(1, localTime / transitionSeconds) : 1;

      ctx.fillStyle = "#080610";
      ctx.fillRect(0, 0, width, height);
      const bitmap = bitmaps[slideIndex];
      const zoom = 1.015 + Math.min(0.025, localTime / Math.max(slideDuration, 1) * 0.025);
      const draw = (image: ImageBitmap, alpha: number, xOffset = 0) => {
        ctx.save();
        ctx.globalAlpha = alpha;
        if (transition === "wipe" && isTransition && image === bitmap) {
          ctx.beginPath();
          ctx.rect(0, 0, width * progress, height);
          ctx.clip();
        }
        const dw = width * zoom;
        const dh = height * zoom;
        ctx.drawImage(image, (width - dw) / 2 + xOffset, (height - dh) / 2, dw, dh);
        ctx.restore();
      };
      if (isTransition && transition === "dissolve") {
        draw(bitmaps[slideIndex - 1], 1 - progress);
        draw(bitmap, progress);
      } else if (isTransition && transition === "fade") {
        draw(bitmap, 1);
        ctx.fillStyle = "rgba(0,0,0," + (1 - progress) + ")";
        ctx.fillRect(0, 0, width, height);
      } else if (isTransition && transition === "wipe") {
        draw(bitmaps[slideIndex - 1], 1);
        draw(bitmap, 1);
      } else {
        draw(bitmap, 1);
      }
      await videoSource.add(time, 1 / fps);
      if (frame % 30 === 0) {
        onProgress?.(10 + Math.round(((frame + 1) / totalFrames) * 85), "Encoding video · " + Math.min(100, Math.round(((frame + 1) / totalFrames) * 100)) + "%");
        await waitForFrame();
      }
    }
    onProgress?.(97, "Finalising MP4…");
    await output.finalize();
    const buffer = output.target.buffer;
    if (!buffer || buffer.byteLength < 1000) throw new Error("The MP4 encoder returned an empty file.");
    onProgress?.(100, "MP4 ready");
    return new Blob([buffer], { type: "video/mp4" });
  } finally {
    bitmaps.forEach((bitmap) => bitmap.close());
  }
}
