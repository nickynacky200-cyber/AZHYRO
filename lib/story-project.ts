import type {RecapSlide} from "@/lib/recap";
import {getScene,suggestedScene,type CinematicScene} from "@/lib/scenes";

export type AspectRatio="9:16"|"1:1"|"16:9";
export type MotionStyle="cinematic"|"energetic";
export type TransitionStyle="fade"|"dissolve"|"cut"|"wipe";
export type MediaKind="image"|"video"|"audio"|"font";
export type MediaAsset={id:string;kind:MediaKind;source:string;mimeType?:string;sizeBytes?:number;durationMs?:number;width?:number;height?:number;rightsStatus:"user-owned"|"licensed"|"pending-review";attribution?:string;};
export type StoryScene={id:string;slideId:string;assetId:string;durationMs:number;motion:CinematicScene["motion"];transition:TransitionStyle;};
export type AudioCue={id:string;assetId:string;role:"main"|"chapter";slideId?:string;startMs:number;endMs?:number;trimStartMs:number;trimEndMs?:number;gain:number;fadeInMs:number;fadeOutMs:number;};
export type NarrationCue={id:string;slideId:string;script:string;enabled:boolean;provider?:string;voiceId?:string;language?:string;startMs?:number;};
export type RenderSettings={aspectRatio:AspectRatio;width:number;height:number;fps:30;format:"mp4";quality:"preview"|"standard";reducedMotion:boolean;};
export type StoryProject={schemaVersion:2;title:string;themeId:string;aspectRatio:AspectRatio;motionStyle:MotionStyle;slides:RecapSlide[];scenes:StoryScene[];media:MediaAsset[];audioCues:AudioCue[];narrationCues:NarrationCue[];renderSettings:RenderSettings;createdAt:number;updatedAt:number;};
export type StoryProjectOptions={aspectRatio?:AspectRatio;motionStyle?:MotionStyle;durations?:Record<string,number>;transitions?:Record<string,TransitionStyle>;};

const dimensions:Record<AspectRatio,{width:number;height:number}>={"9:16":{width:1080,height:1920},"1:1":{width:1080,height:1080},"16:9":{width:1920,height:1080}};
export function defaultSceneDuration(slide:RecapSlide){return Math.max(3500,Math.min(7000,4200+slide.body.length*12));}
export function createStoryProject(slides:RecapSlide[],themeId="electric",options:StoryProjectOptions={}):StoryProject{
 const now=Date.now();const aspectRatio=options.aspectRatio??"9:16";const size=dimensions[aspectRatio];
 return {schemaVersion:2,title:"Personal Wrapped",themeId,aspectRatio,motionStyle:options.motionStyle??"cinematic",slides,scenes:slides.map((slide,index)=>{const scene=suggestedScene(slide.kind);return {id:"scene-"+slide.id,slideId:slide.id,assetId:scene.id,durationMs:Math.max(2500,Math.min(12000,options.durations?.[slide.id]??defaultSceneDuration(slide))),motion:scene.motion,transition:options.transitions?.[slide.id]??(index===0?"fade":"dissolve")};}),media:[],audioCues:[],narrationCues:[],renderSettings:{aspectRatio,width:size.width,height:size.height,fps:30,format:"mp4",quality:"standard",reducedMotion:false},createdAt:now,updatedAt:now};
}
export function resolveStoryScene(slide:RecapSlide,overrides:Record<string,string>):CinematicScene{
 return getScene(overrides[slide.id]??suggestedScene(slide.kind).id);
}
export function getProjectDurationMs(project:StoryProject){return project.scenes.reduce((sum,scene)=>sum+scene.durationMs,0);}
export function validateAudioCue(cue:AudioCue,projectDurationMs:number){return cue.startMs>=0&&cue.startMs<projectDurationMs&&(!cue.endMs||cue.endMs>cue.startMs)&&cue.trimStartMs>=0&&(!cue.trimEndMs||cue.trimEndMs>cue.trimStartMs)&&cue.gain>=0&&cue.gain<=2;}
