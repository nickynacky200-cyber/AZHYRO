import type {RecapSlide} from "@/lib/recap";
import {getScene,suggestedScene,type CinematicScene} from "@/lib/scenes";

export type AspectRatio="9:16"|"1:1"|"16:9";
export type MotionStyle="cinematic"|"energetic";
export type StoryScene={id:string;slideId:string;assetId:string;durationMs:number;motion:CinematicScene["motion"];transition:"fade"|"dissolve"|"cut"|"wipe";};
export type StoryProject={schemaVersion:1;title:string;themeId:string;aspectRatio:AspectRatio;motionStyle:MotionStyle;slides:RecapSlide[];scenes:StoryScene[];createdAt:number;updatedAt:number;};

export function createStoryProject(slides:RecapSlide[],themeId="electric"):StoryProject{
 const now=Date.now();
 return {schemaVersion:1,title:"Personal Wrapped",themeId,aspectRatio:"9:16",motionStyle:"cinematic",slides,scenes:slides.map((slide,index)=>{const scene=suggestedScene(slide.kind);return {id:"scene-"+slide.id,slideId:slide.id,assetId:scene.id,durationMs:Math.max(3500,Math.min(7000,4200+slide.body.length*12)),motion:scene.motion,transition:index===0?"fade":"dissolve"};}),createdAt:now,updatedAt:now};
}
export function resolveStoryScene(slide:RecapSlide,overrides:Record<string,string>):CinematicScene{
 return getScene(overrides[slide.id]??suggestedScene(slide.kind).id);
}
