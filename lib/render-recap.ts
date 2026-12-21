export type RenderSlide={eyebrow:string;title:string;body:string};
export type RenderTheme={id:string;name:string;swatches:readonly string[]|string[]};
export type RenderScene={id:string;image:string;name?:string};
const palettes:Record<string,{bg:string;accent:string;accent2:string;ink:string}>={
 electric:{bg:"#100821",accent:"#9b5cff",accent2:"#ff5fa8",ink:"#fff8ff"},
 golden:{bg:"#21130f",accent:"#f6a84a",accent2:"#f27b87",ink:"#fff8ed"},
 midnight:{bg:"#090d1d",accent:"#6577ff",accent2:"#b39aff",ink:"#f5f6ff"},
 soft:{bg:"#1d1426",accent:"#e89acb",accent2:"#b6a4ff",ink:"#fff6ff"},
 pop:{bg:"#071c25",accent:"#10c5d8",accent2:"#ff5c78",ink:"#f5ffff"}
};
function rounded(ctx:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function wrap(ctx:CanvasRenderingContext2D,text:string,max:number){const out:string[]=[];for(const para of text.split("\n")){if(!para){out.push("");continue;}let line="";for(const word of para.split(/\s+/)){const next=line?line+" "+word:word;if(ctx.measureText(next).width>max&&line){out.push(line);line=word;}else line=next;}if(line)out.push(line);}return out;}
function loadImage(src:string):Promise<HTMLImageElement>{return new Promise((resolve,reject)=>{const image=new Image();image.crossOrigin="anonymous";image.onload=()=>resolve(image);image.onerror=()=>reject(new Error("Background image could not be loaded"));image.src=src;});}
export async function renderSlidePng(slide:RenderSlide,index:number,total:number,themeId:string,scene?:RenderScene,photoUrl?:string):Promise<Blob>{
 const c=document.createElement("canvas");c.width=1080;c.height=1920;const ctx=c.getContext("2d");if(!ctx)throw new Error("Canvas is unavailable");
 const p=palettes[themeId]??palettes.electric;
 const bg=ctx.createLinearGradient(0,0,1080,1920);bg.addColorStop(0,p.bg);bg.addColorStop(1,"#080610");ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1920);
 if(scene?.image){try{const img=await loadImage(scene.image);const scale=Math.max(1080/img.width,1920/img.height);const w=img.width*scale,h=img.height*scale;ctx.drawImage(img,(1080-w)/2,(1920-h)/2,w,h);}catch{/* Keep the branded gradient fallback when a remote image is unavailable or blocks canvas export. */}}
 const overlay=ctx.createLinearGradient(0,0,0,1920);overlay.addColorStop(0,"rgba(5,4,14,.38)");overlay.addColorStop(.48,"rgba(5,4,14,.60)");overlay.addColorStop(1,"rgba(5,4,14,.88)");ctx.fillStyle=overlay;ctx.fillRect(0,0,1080,1920);
 if(photoUrl){try{const photo=await loadImage(photoUrl);const x=660,y=1250,w=300,h=430;ctx.save();rounded(ctx,x,y,w,h,24);ctx.clip();const scale=Math.max(w/photo.width,h/photo.height);const pw=photo.width*scale,ph=photo.height*scale;ctx.drawImage(photo,x+(w-pw)/2,y+(h-ph)/2,pw,ph);ctx.restore();ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=5;rounded(ctx,x,y,w,h,24);ctx.stroke();}catch{/* A missing personal photo must not block the PNG export. */}}
 const glow=ctx.createRadialGradient(850,250,10,850,250,850);glow.addColorStop(0,p.accent+"55");glow.addColorStop(1,p.accent+"00");ctx.fillStyle=glow;ctx.fillRect(0,0,1080,1200);
 ctx.strokeStyle="rgba(255,255,255,.20)";ctx.lineWidth=2;rounded(ctx,54,54,972,1812,34);ctx.stroke();
 ctx.fillStyle=p.accent2;rounded(ctx,92,112,12,12,6);ctx.fill();
 ctx.font="600 25px Arial";ctx.fillStyle="rgba(255,255,255,.78)";ctx.fillText("AZHYRO  /  EVERY YEAR LEAVES A STORY",124,124);
 ctx.font="700 25px Arial";ctx.fillStyle=p.accent;ctx.fillText((slide.eyebrow||"YOUR STORY").toUpperCase().slice(0,48),100,410);
 ctx.fillStyle=p.ink;ctx.font="700 82px Arial";const titleLines=wrap(ctx,slide.title,850);let ty=545;for(const line of titleLines.slice(0,4)){ctx.fillText(line,100,ty);ty+=100;}
 ctx.fillStyle="rgba(255,255,255,.92)";ctx.font="400 39px Arial";const bodyLines=wrap(ctx,slide.body,840);let by=ty+80;for(const line of bodyLines.slice(0,17)){if(line)ctx.fillText(line,100,by);by+=61;}
 ctx.fillStyle="rgba(255,255,255,.65)";ctx.font="500 23px Arial";ctx.fillText("A PERSONAL WRAPPED",100,1780);ctx.textAlign="right";ctx.fillText(String(index+1).padStart(2,"0")+" / "+String(total).padStart(2,"0"),980,1780);
 return await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error("Could not render PNG")),"image/png"));
}
