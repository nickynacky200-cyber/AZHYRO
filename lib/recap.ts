import type { Answers } from "@/lib/questionnaire";
export type RecapSlide={id:string;kind:string;eyebrow:string;title:string;body:string;visible:boolean};
const clean=(v:unknown)=>Array.isArray(v)?v.filter(Boolean).join(", "):typeof v==="string"?v.trim():"";
const first=(a:Answers,ids:string[])=>ids.map(id=>clean(a[id])).find(Boolean)??"";
const paragraphs=(items:Array<[string,string]>)=>items.filter(([,value])=>value.trim()).map(([label,value])=>label+": "+value).join("\n\n");
export function buildRecap(answers:Answers,year="2026",limit=8):RecapSlide[]{
 const name=first(answers,["displayName"])||"You"; const y=first(answers,["year"])||year; const slides:RecapSlide[]=[];
 const add=(kind:string,eyebrow:string,title:string,body:string)=>{if(body.trim())slides.push({id:kind,kind,eyebrow,title,body,visible:true});};
 add("opening","A YEAR TO REMEMBER",first(answers,["yearTitle"])||y+": a year in your own words.",name+" · "+y);
 const words=first(answers,["threeWords"]);
 add("personality","HOW THE YEAR FELT",words||"The feeling of the year",paragraphs([["The words you chose",words],["The overall mood",first(answers,["yearMood"])],["What you expected",first(answers,["expectations"])]]));
 add("win","A MOMENT YOU EARNED","Something to be proud of.",paragraphs([["Your biggest achievement",first(answers,["biggestAchievement"])],["A moment you felt proud",first(answers,["proudestMoment"])]]));
 add("memories","MOMENTS THAT STAY","The memories you want to keep.",paragraphs([["A happy moment",first(answers,["happiestMoment"])],["An experience you loved",first(answers,["favouriteExperience"])],["Something you are grateful for",first(answers,["gratitude"])]]));
 const people=paragraphs([["People who mattered",clean(answers.specialPeople)],["People who supported you",clean(answers.supporters)],["A moment you shared",clean(answers.sharedMemory)],["A message of appreciation",clean(answers.appreciation)]]); add("people","THE PEOPLE BESIDE YOU","Good memories have people in them.",people);
 add("plot","WHEN THINGS CHANGED","The year did not follow one straight line.",paragraphs([["A surprise",first(answers,["surprise"])],["An unexpected change",first(answers,["unexpectedChange"])],["A challenge you faced",first(answers,["challenge"])]]));
 add("growth","WHAT YOU LEARNED","You are taking more than memories with you.",paragraphs([["A lesson you learned",first(answers,["lesson"])],["Something you worked through",first(answers,["overcame"])],["A way you changed",first(answers,["personalChange"])],["A skill you picked up",first(answers,["newSkill"])]]));
 const favourites=[["Song",first(answers,["song"])],["Artist",first(answers,["artist"])],["Film or series",first(answers,["film"])],["Food",first(answers,["food"])],["Place",first(answers,["place"])],["Favourite activity",first(answers,["hobby"])]].filter((x)=>x[1]); add("favourites","THE LITTLE THINGS YOU LOVED","Your personal highlights, on repeat.",favourites.map(([k,v])=>String(k)+": "+String(v)).join("\n\n"));
 const awards=[first(answers,["biggestAchievement"])&&"For showing up and getting it done: The Quiet Achiever",first(answers,["overcame"])&&"For keeping going through a hard moment: The Kept-Going Award",first(answers,["newSkill"])&&"For staying curious: The Curiosity Award",first(answers,["sharedMemory","specialPeople"])&&"For making memories with others: The Memory Collector"].filter(Boolean); add("awards","A LITTLE RECOGNITION","A few things worth celebrating.",awards.join("\n\n"));
 add("next","THE NEXT CHAPTER","There is more story ahead.",paragraphs([["A goal for the year ahead",first(answers,["goal"])],["Something you are ready to leave behind",first(answers,["leaveBehind"])],["A hope you are carrying forward",first(answers,["hope"])],["A note to your future self",first(answers,["futureMessage"])]]));
 return slides.slice(0,Math.max(1,Math.min(20,limit)));
}