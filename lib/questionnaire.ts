export type QuestionType = "text" | "textarea" | "list" | "select";
export type Question = { id: string; label: string; hint?: string; type: QuestionType; placeholder?: string; options?: string[] };
export type QuestionSection = { id: string; title: string; subtitle: string; questions: Question[] };
export const questionnaireSections: QuestionSection[] = [
 { id:"about", title:"The person behind the year", subtitle:"A little context for the story. Share only what feels comfortable.", questions:[
  {id:"displayName",label:"What should we call you?",type:"text",placeholder:"Your name or nickname"},
  {id:"year",label:"Which year are we wrapping up?",type:"text",placeholder:"2026"},
  {id:"location",label:"Where did your year happen?",type:"text",placeholder:"City, country (optional)"},
  {id:"ageRange",label:"Your age range (optional)",type:"select",options:["Under 18","18–24","25–34","35–44","45+","Prefer not to say"]}
 ]},
 { id:"year", title:"The year, in your words", subtitle:"Set the tone. There are no right answers.", questions:[
  {id:"yearTitle",label:"If your year had a title, what would it be?",type:"text",placeholder:"The year I found my way"},
  {id:"threeWords",label:"Describe your year in three words",type:"text",placeholder:"Unexpected, brave, beautiful"},
  {id:"yearMood",label:"What was the overall mood?",type:"select",options:["A beautiful mess","A year of growth","Quiet but meaningful","A rollercoaster","One for the books","Still figuring it out"]},
  {id:"expectations",label:"How did the year compare with what you expected?",type:"textarea",placeholder:"I thought..., but..."}
 ]},
 { id:"moments", title:"The moments that mattered", subtitle:"Big wins and small moments both belong here.", questions:[
  {id:"biggestAchievement",label:"What is one thing you are proud of achieving?",type:"textarea",placeholder:"Tell the story behind the win..."},
  {id:"proudestMoment",label:"A moment you felt proud of yourself",type:"textarea",placeholder:"What happened?"},
  {id:"happiestMoment",label:"One of your happiest moments",type:"textarea",placeholder:"A moment worth keeping..."},
  {id:"favouriteExperience",label:"Your favourite experience this year",type:"textarea",placeholder:"The place, event or little adventure..."},
  {id:"gratitude",label:"Something you are grateful for",type:"textarea",placeholder:"It could be a person, chance or simple thing."}
 ]},
 { id:"people", title:"Your people", subtitle:"The people and connections that made the year what it was.", questions:[
  {id:"specialPeople",label:"Who made this year special?",type:"list",placeholder:"Add a name, then press Enter"},
  {id:"supporters",label:"Who showed up for you?",type:"textarea",placeholder:"Friends, family, mentors or someone unexpected..."},
  {id:"sharedMemory",label:"A memory you shared with someone",type:"textarea",placeholder:"A moment you would relive..."},
  {id:"appreciation",label:"Anything you wish you could say thank you for?",type:"textarea",placeholder:"A note of appreciation..."}
 ]},
 { id:"plot", title:"The unexpected chapter", subtitle:"Only share what you are comfortable including in your recap.", questions:[
  {id:"surprise",label:"What surprised you this year?",type:"textarea",placeholder:"Something you never saw coming..."},
  {id:"challenge",label:"What was difficult, and how did you respond?",type:"textarea",placeholder:"You can keep this as light or as personal as you like."},
  {id:"unexpectedChange",label:"What changed in a way you did not expect?",type:"textarea",placeholder:"A change of plans, perspective or direction..."}
 ]},
 { id:"growth", title:"Character development", subtitle:"Look at how you changed, learned and kept going.", questions:[
  {id:"lesson",label:"What is the biggest lesson you learned?",type:"textarea",placeholder:"This year taught me that..."},
  {id:"overcame",label:"What did you get through?",type:"textarea",placeholder:"A challenge, habit or fear..."},
  {id:"personalChange",label:"How are you different now?",type:"textarea",placeholder:"Something you understand or do differently..."},
  {id:"newSkill",label:"Something new you learned or tried",type:"textarea",placeholder:"A skill, hobby or experience..."}
 ]},
 { id:"favourites", title:"Your favourites", subtitle:"The soundtrack, comfort food and little things of your year.", questions:[
  {id:"song",label:"Your song of the year",type:"text",placeholder:"Song — Artist"},
  {id:"artist",label:"Artist you had on repeat",type:"text",placeholder:"Artist name"},
  {id:"film",label:"Film or series you loved",type:"text",placeholder:"Title"},
  {id:"food",label:"Food you could not get enough of",type:"text",placeholder:"Your favourite"},
  {id:"place",label:"A place that stayed with you",type:"text",placeholder:"A place you visited or loved"},
  {id:"hobby",label:"A hobby or experience you enjoyed",type:"text",placeholder:"What did you love doing?"}
 ]},
 { id:"future", title:"A note to the next chapter", subtitle:"Close the year by looking ahead.", questions:[
  {id:"goal",label:"One thing you want to achieve next year",type:"textarea",placeholder:"A goal you want to move towards..."},
  {id:"leaveBehind",label:"What are you leaving behind?",type:"textarea",placeholder:"A habit, fear or expectation..."},
  {id:"hope",label:"What are you hoping for?",type:"textarea",placeholder:"For yourself, your people or your world..."},
  {id:"futureMessage",label:"A message to your future self",type:"textarea",placeholder:"Dear future me..."}
 ]}
];
export const themes = [
 {id:"electric",name:"Electric",description:"Bold violet and neon energy",swatches:["#7c3aed","#ec4899","#f97316"]},
 {id:"golden",name:"Golden Hour",description:"Warm light and soft amber",swatches:["#f59e0b","#fb7185","#7c3aed"]},
 {id:"midnight",name:"Midnight",description:"Quiet, minimal and cinematic",swatches:["#111827","#6366f1","#a78bfa"]},
 {id:"soft",name:"Soft Memories",description:"Gentle blush and lavender",swatches:["#f9a8d4","#c4b5fd","#818cf8"]},
 {id:"pop",name:"Pop Culture",description:"Playful colour and big energy",swatches:["#06b6d4","#f43f5e","#facc15"]}
] as const;
export type Answers = Record<string, string | string[]>;
export const DRAFT_KEY = "azhyro:personal-wrapped:2026:v1";
