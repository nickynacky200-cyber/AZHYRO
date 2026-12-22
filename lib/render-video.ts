import { AudioBufferSource, BufferTarget, CanvasSource, Mp4OutputFormat, Output, Quality } from "mediabunny";
import { renderSlidePng, type RenderAspect, type RenderScene } from "@/lib/render-recap";
import type { RecapSlide } from "@/lib/recap";
export type VideoExportOptions={slides:RecapSlide[];themeId:string;aspect:RenderAspect;scenes:Record<string,RenderScene>;durations:Record<string,number>;transitions:Record<string,"fade"|"dissolve"|"cut"|"wipe"|"page-turn">;photoUrl?:string;audioBlob?:Blob;audioVolume?:number;fadeInSeconds?:number;fadeOutSeconds?:number;onProgress?:(progress:number,label:string)=>void};
const dimensions:Record<RenderAspect,{width:number;height:number}>={"9:16":{width:1080,height:1920},"1:1":{width:1080,height:1080},"16:9":{width:1920,height:1080}};
const waitForFrame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
async function prepareAudio(blob:Blob,durationSeconds:number,volume:number,fadeInSeconds:number,fadeOutSeconds:number):Promise<AudioBuffer>{
 const C=window.AudioContext||(window as typeof window&{webkitAudioContext?:typeof AudioContext}).webkitAudioContext;if(!C)throw new Error("This browser cannot decode audio for MP4 export.");const context=new C();
 try{const decoded=await context.decodeAudioData(await blob.arrayBuffer());const rate=decoded.sampleRate;const length=Math.max(1,Math.ceil(durationSeconds*rate));const out=context.createBuffer(decoded.numberOfChannels,length,rate);
 for(let ch=0;ch<decoded.numberOfChannels;ch++){const src=decoded.getChannelData(ch),dst=out.getChannelData(ch);for(let i=0;i<length;i++){const t=i/rate,remaining=durationSeconds-t;const fi=fadeInSeconds>0?Math.min(1,t/fadeInSeconds):1;const fo=fadeOutSeconds>0?Math.min(1,remaining/fadeOutSeconds):1;dst[i]=src[i%src.length]*(volume/100)*Math.min(fi,fo);}}return out;
 }finally{await context.close();}
}
export async function exportStoryMp4(o:VideoExportOptions):Promise<Blob>{
 const {slides,themeId,aspect,scenes,durations,transitions,photoUrl,audioBlob,onProgress}=o;if(!slides.length)throw new Error("There are no visible chapters to export.");
 if(!("VideoEncoder" in window)||(audioBlob&&!("AudioEncoder" in window)))throw new Error("MP4 export needs a modern browser with WebCodecs. Update Chrome or try a supported desktop browser.");
 const {width,height}=dimensions[aspect];const contentMs=slides.reduce((sum,s)=>sum+(durations[s.id]??5000),0);const introMs=1800,outroMs=2200;const durationMs=contentMs+introMs+outroMs;
 if(durationMs>90000)throw new Error("This first MP4 exporter is limited to 90 seconds to protect phone memory. Shorten the story and try again.");
 const fps=30,totalFrames=Math.ceil(durationMs/1000*fps);const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;const ctx=canvas.getContext("2d",{alpha:false});if(!ctx)throw new Error("Canvas rendering is unavailable.");
 const output=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()});const video=new CanvasSource(canvas,{codec:"avc",quality:new Quality("medium")});output.addVideoTrack(video,{frameRate:fps});
 let audio:AudioBufferSource|undefined;if(audioBlob){audio=new AudioBufferSource({codec:"aac",quality:new Quality("medium")});output.addAudioTrack(audio);}
 const C=window.AudioContext||(window as typeof window&{webkitAudioContext?:typeof AudioContext}).webkitAudioContext;if(audioBlob&&!C)throw new Error("Audio decoding is unavailable.");
 const audioBuffer=audioBlob?await prepareAudio(audioBlob,durationMs/1000,o.audioVolume??70,o.fadeInSeconds??1.5,o.fadeOutSeconds??2):null;
 const bitmaps:ImageBitmap[]=[];
 const cover=(back:boolean,progress:number)=>{
  const palette=themeId==="golden"?["#7b3f22","#e9b86b"]:themeId==="midnight"?["#111a3a","#8e9cff"]:themeId==="soft"?["#542d56","#f1b8d8"]:themeId==="pop"?["#073d48","#49d8df"]:["#32104f","#d69cff"];
  ctx.fillStyle="#080610";ctx.fillRect(0,0,width,height);const x=width*.11,y=height*.09,w=width*.78,h=height*.82;const grad=ctx.createLinearGradient(x,y,x+w,y+h);grad.addColorStop(0,palette[0]);grad.addColorStop(1,"#090611");
  ctx.save();ctx.shadowColor="rgba(0,0,0,.65)";ctx.shadowBlur=width*.035;ctx.shadowOffsetX=width*.018;ctx.shadowOffsetY=height*.012;ctx.fillStyle=grad;ctx.beginPath();ctx.roundRect(x,y,w,h,width*.025);ctx.fill();ctx.shadowColor="transparent";
  ctx.fillStyle="rgba(0,0,0,.28)";ctx.fillRect(x+w*.09,y,w*.035,h);ctx.strokeStyle=palette[1];ctx.lineWidth=Math.max(2,width*.003);ctx.strokeRect(x+w*.15,y+h*.08,w*.77,h*.84);ctx.textAlign="center";ctx.fillStyle=palette[1];
  ctx.font="600 "+Math.round(width*.025)+"px Georgia";ctx.fillText(back?"A YEAR WORTH KEEPING":"AZHYRO · PERSONAL EDITION",width/2,y+h*.24);ctx.font="700 "+Math.round(width*(back?.065:.085))+"px Georgia";ctx.fillText(back?"THE STORY":"2026",width/2,y+h*.43);
  ctx.font="italic "+Math.round(width*.036)+"px Georgia";ctx.fillStyle="#fff4ff";ctx.fillText(back?"And the story goes on.":"Every year leaves a story.",width/2,y+h*.52);ctx.font="500 "+Math.round(width*.018)+"px Arial";ctx.fillStyle="rgba(255,255,255,.7)";ctx.fillText(back?"Made with your memories · AZHYRO":"A collection of moments, people and becoming.",width/2,y+h*.76);ctx.restore();
  if(!back){ctx.save();ctx.translate(x+w,y);ctx.scale(Math.max(.015,1-progress),1);ctx.fillStyle="rgba(255,255,255,.12)";ctx.fillRect(-w,0,w,h);ctx.fillStyle="rgba(0,0,0,.18)";ctx.fillRect(-w,0,w,h);ctx.restore();}
 };
 try{
  onProgress?.(2,"Preparing the pages of your story…");
  for(let i=0;i<slides.length;i++){const png=await renderSlidePng(slides[i],i,slides.length,themeId,scenes[slides[i].id],photoUrl,aspect);bitmaps.push(await createImageBitmap(png));onProgress?.(Math.round(2+(i+1)/slides.length*8),"Preparing page "+(i+1)+" of "+slides.length);}
  await output.start();if(audio&&audioBuffer)await audio.add(audioBuffer);
  const starts:number[]=[];let cursor=0;for(const s of slides){starts.push(cursor);cursor+=(durations[s.id]??5000)/1000;}
  const pageSeconds=.9;
  for(let frame=0;frame<totalFrames;frame++){const time=frame/fps;
   if(time<introMs/1000){cover(false,time/(introMs/1000));await video.add(time,1/fps);if(frame%30===0){onProgress?.(10+Math.round((frame+1)/totalFrames*85),"Opening the book…");await waitForFrame();}continue;}
   if(time>=(introMs+contentMs)/1000){cover(true,1);await video.add(time,1/fps);if(frame%30===0){onProgress?.(10+Math.round((frame+1)/totalFrames*85),"Closing the final cover…");await waitForFrame();}continue;}
   const t=time-introMs/1000;let index=slides.length-1;for(let i=0;i<starts.length;i++){if(t<starts[i]+(durations[slides[i].id]??5000)/1000){index=i;break;}}
   const slide=slides[index],local=t-starts[index],duration=(durations[slide.id]??5000)/1000;const automatic:VideoExportOptions["transitions"][string]=slide.kind==="opening"?"fade":slide.kind==="memories"||slide.kind==="favourites"?"dissolve":slide.kind==="plot"?"wipe":slide.kind==="awards"?"fade":"page-turn";const transition=transitions[slide.id]??automatic;const turning=index>0&&transition!=="cut"&&local<pageSeconds;const p=turning?Math.min(1,local/pageSeconds):1;
   const zoom=1.015+Math.min(.025,local/Math.max(duration,1)*.025);const draw=(img:ImageBitmap)=>{const dw=width*zoom,dh=height*zoom;ctx.drawImage(img,(width-dw)/2,(height-dh)/2,dw,dh);};
   ctx.fillStyle="#080610";ctx.fillRect(0,0,width,height);
   if(turning&&transition==="dissolve"){ctx.globalAlpha=1-p;draw(bitmaps[index-1]);ctx.globalAlpha=p;draw(bitmaps[index]);ctx.globalAlpha=1;}
   else if(turning&&transition==="fade"){draw(bitmaps[index]);ctx.fillStyle="rgba(0,0,0,"+(1-p)+")";ctx.fillRect(0,0,width,height);}
   else if(turning&&transition==="wipe"){draw(bitmaps[index-1]);ctx.save();ctx.beginPath();ctx.rect(0,0,width*p,height);ctx.clip();draw(bitmaps[index]);ctx.restore();}
   else if(turning&&transition==="page-turn"){draw(bitmaps[index-1]);ctx.save();ctx.beginPath();ctx.rect(width*(1-p),0,width*p,height);ctx.clip();draw(bitmaps[index]);ctx.restore();const fold=width*(1-p),shade=ctx.createLinearGradient(fold-width*.09,0,fold+width*.09,0);shade.addColorStop(0,"rgba(0,0,0,.42)");shade.addColorStop(.5,"rgba(255,255,255,.30)");shade.addColorStop(1,"rgba(0,0,0,.22)");ctx.fillStyle=shade;ctx.fillRect(fold-width*.09,0,width*.18,height);}
   else draw(bitmaps[index]);
   await video.add(time,1/fps);if(frame%30===0){onProgress?.(10+Math.round((frame+1)/totalFrames*85),"Turning pages · "+Math.min(100,Math.round((frame+1)/totalFrames*100))+"%");await waitForFrame();}
  }
  onProgress?.(97,"Finishing your storybook MP4…");await output.finalize();const buffer=output.target.buffer;if(!buffer||buffer.byteLength<1000)throw new Error("The MP4 encoder returned an empty file.");onProgress?.(100,"Your storybook is ready");return new Blob([buffer],{type:"video/mp4"});
 }finally{bitmaps.forEach(b=>b.close());}
}