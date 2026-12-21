import type { Answers } from "@/lib/questionnaire";
export type RecapSlide={id:string;kind:string;eyebrow:string;title:string;body:string;visible:boolean};
const clean=(v:unknown)=>Array.isArray(v)?v.filter(Boolean).join(", "):typeof v==="string"?v.trim():"";
const first=(a:Answers,ids:string[])=>ids.map(id=>clean(a[id])).find(Boolean)??"";
export function buildRecap(answers:Answers,year="2026",limit=8):RecapSlide[]{
 const name=first(answers,["displayName"])||"You";
 const y=first(answers,["year"])||year;
 const slides:RecapSlide[]=[];
 const add=(kind:string,eyebrow:string,title:string,body:string)=>{if(body.trim())slides.push({id:kind,kind,eyebrow,title,body,visible:true});};
 add("opening", "YOUR YEAR IN REVIEW", first(answers,["yearTitle"])||`${y}, in your own words.`, `${name}'s story of ${y}`);
 add("personality","THE VIBE",first(answers,["threeWords"])||"The year that was",first(answers,["yearMood","expectations"]));
 add("win","A MOMENT TO KEEP","You did that.",first(answers,["biggestAchievement","proudestMoment"]));
 add("memories","CORE MEMORIES","The moments that stayed.",first(answers,["happiestMoment","favouriteExperience","gratitude"]));
 const people=[clean(answers.specialPeople),clean(answers.supporters),clean(answers.sharedMemory),clean(answers.appreciation)].filter(Boolean).join("\n\n");
 add("people","THE PEOPLE CHAPTER","No story happens alone.",people);
 add("plot","THE PLOT TWIST","Not everything went to plan.",[first(answers,["surprise"]),first(answers,["unexpectedChange"]),first(answers,["challenge"])].filter(Boolean).join("\n\n"));
 add("growth","CHARACTER DEVELOPMENT","Look how far you've come.",[first(answers,["lesson"]),first(answers,["overcame"]),first(answers,["personalChange"]),first(answers,["newSkill"])].filter(Boolean).join("\n\n"));
 const favourites=[["Song",first(answers,["song"])],["Artist",first(answers,["artist"])],["Film / series",first(answers,["film"])],["Food",first(answers,["food"])],["Place",first(answers,["place"])],["Favourite thing",first(answers,["hobby"])]].filter((x)=>x[1]);
 add("favourites","THE REPLAY LIST","A few things on repeat.",favourites.map(([k,v])=>`${k}: ${v}`).join("\n"));
 const awards=[first(answers,["biggestAchievement"])&&"The Quiet Achiever",first(answers,["overcame"])&&"The Kept-Going Award",first(answers,["newSkill"])&&"The Curiosity Award",first(answers,["sharedMemory","specialPeople"])&&"The Memory Collector"].filter(Boolean);
 add("awards","YOUR UNOFFICIAL AWARDS","A little recognition, earned.",awards.join("\n"));
 add("next","THE NEXT CHAPTER","Hello, what's next?",[first(answers,["goal"]),first(answers,["leaveBehind"]),first(answers,["hope"]),first(answers,["futureMessage"])].filter(Boolean).join("\n\n"));
 return slides.slice(0,Math.max(1,Math.min(20,limit)));
}
