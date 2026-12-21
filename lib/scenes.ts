export type SceneCategory="forest"|"river"|"waterfall"|"beach"|"mountain"|"desert"|"city"|"rain"|"mist"|"sunrise"|"night"|"space";
export type CinematicScene={id:string;name:string;category:SceneCategory;description:string;image:string;motion:"slow-zoom"|"pan-left"|"pan-right"|"drift"};
// Curated photographic references from Unsplash. Review/record asset licence and attribution metadata before bundling or commercial redistribution.
export const cinematicScenes:CinematicScene[]=[
{id:"forest-dawn",name:"Forest at dawn",category:"forest",description:"Sunlight through a quiet green forest",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&auto=format&fit=crop&q=85",motion:"slow-zoom"},
{id:"river-valley",name:"River valley",category:"river",description:"A winding river through a green valley",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&auto=format&fit=crop&q=85",motion:"pan-left"},
{id:"waterfall-green",name:"Hidden waterfall",category:"waterfall",description:"Water and lush tropical greenery",image:"https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1600&auto=format&fit=crop&q=85",motion:"slow-zoom"},
{id:"ocean-blue",name:"Open ocean",category:"beach",description:"Deep blue ocean and coastal light",image:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600&auto=format&fit=crop&q=85",motion:"pan-right"},
{id:"golden-mountains",name:"Golden mountains",category:"mountain",description:"Mountain landscape in warm light",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&auto=format&fit=crop&q=85",motion:"slow-zoom"},
{id:"desert-dunes",name:"Quiet dunes",category:"desert",description:"Open desert landscape",image:"https://images.unsplash.com/photo-1509326785289-025f5b846b35?w=1600&auto=format&fit=crop&q=85",motion:"pan-left"},
{id:"city-after-dark",name:"City after dark",category:"city",description:"A glowing city skyline",image:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1600&auto=format&fit=crop&q=85",motion:"slow-zoom"},
{id:"rainy-street",name:"Rainy reflections",category:"rain",description:"Moody city lights after rain",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600&auto=format&fit=crop&q=85",motion:"pan-right"},
{id:"misty-lake",name:"Misty lake",category:"mist",description:"Still water beneath a soft mist",image:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&auto=format&fit=crop&q=85",motion:"slow-zoom"},
{id:"sunrise-horizon",name:"A new sunrise",category:"sunrise",description:"Warm light over a distant horizon",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1600&auto=format&fit=crop&q=85",motion:"pan-left"},
{id:"night-sky",name:"Under the stars",category:"night",description:"A quiet night sky",image:"https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1600&auto=format&fit=crop&q=85",motion:"slow-zoom"},
{id:"dreamy-sky",name:"Dreamy skies",category:"space",description:"Atmospheric sky and distant light",image:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600&auto=format&fit=crop&q=85",motion:"pan-right"}
];
const chapterCategory:Record<string,SceneCategory>={opening:"sunrise",personality:"forest",win:"mountain",memories:"beach",people:"river",plot:"rain",growth:"waterfall",favourites:"city",awards:"sunrise",next:"night"};
export function suggestedScene(kind:string){const category=chapterCategory[kind]??"forest";return cinematicScenes.find(s=>s.category===category)??cinematicScenes[0];}
export function getScene(id?:string){return cinematicScenes.find(s=>s.id===id)??cinematicScenes[0];}
