export type RenderSlide={eyebrow:string;title:string;body:string};
export type RenderTheme={id:string;name:string;swatches:readonly string[]|string[]};
export type RenderScene={id:string;image:string;name?:string};
export type RenderAspect="9:16"|"1:1"|"16:9";
const palettes:Record<string,{bg:string;accent:string;accent2:string;ink:string}>={
 electric:{bg:"#100821",accent:"#9b5cff",accent2:"#ff5fa8",ink:"#fff8ff"},
 golden:{bg:"#21130f",accent:"#f6a84a",accent2:"#f27b87",ink:"#fff8ed"},
 midnight:{bg:"#090d1d",accent:"#6577ff",accent2:"#b39aff",ink:"#f5f6ff"},
 soft:{bg:"#1d1426",accent:"#e89acb",accent2:"#b6a4ff",ink:"#fff6ff"},
 pop:{bg:"#071c25",accent:"#10c5d8",accent2:"#ff5c78",ink:"#f5ffff"}
};
const dimensions:Record<RenderAspect,{width:number;height:number}>={"9:16":{width:1080,height:1920},"1:1":{width:1080,height:1080},"16:9":{width:1920,height:1080}};
function rounded(ctx:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function wrap(ctx:CanvasRenderingContext2D,text:string,max:number){const out:string[]=[];for(const para of text.split("\n")){if(!para){out.push("");continue;}let line="";for(const word of para.split(/\s+/)){let candidate=line?line+" "+word:word;if(ctx.measureText(candidate).width>max&&line){out.push(line);line=word;}else line=candidate;}if(line)out.push(line);}return out;}
function fitLines(ctx:CanvasRenderingContext2D,text:string,maxWidth:number,maxHeight:number,startSize:number,minSize:number,weight:number,lineFactor:number){for(let size=startSize;size>=minSize;size-=2){ctx.font=weight+" "+size+"px Arial";const lines=wrap(ctx,text,maxWidth);const lineHeight=size*lineFactor;if(lines.length*lineHeight<=maxHeight)return {size,lines,lineHeight};}ctx.font=weight+" "+minSize+"px Arial";return {size:minSize,lines:wrap(ctx,text,maxWidth),lineHeight:minSize*lineFactor};}
function loadImage(src:string):Promise<HTMLImageElement>{return new Promise((resolve,reject)=>{const image=new Image();image.crossOrigin="anonymous";image.onload=()=>resolve(image);image.onerror=()=>reject(new Error("Image could not be loaded"));image.src=src;});}
export async function renderSlidePng(slide:RenderSlide,index:number,total:number,themeId:string,scene?:RenderScene,photoUrl?:string,aspect:RenderAspect="9:16"):Promise<Blob>{
 const {width,height}=dimensions[aspect];const c=document.createElement("canvas");c.width=width;c.height=height;const ctx=c.getContext("2d");if(!ctx)throw new Error("Canvas is unavailable");const scale=width/1080;const p=palettes[themeId]??palettes.electric;
 const bg=ctx.createLinearGradient(0,0,width,height);bg.addColorStop(0,p.bg);bg.addColorStop(1,"#080610");ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
 if(scene?.image){try{const img=await loadImage(scene.image);const cover=Math.max(width/img.width,height/img.height);const w=img.width*cover,h=img.height*cover;ctx.drawImage(img,(width-w)/2,(height-h)/2,w,h);}catch{/* Branded fallback */}}
 const overlay=ctx.createLinearGradient(0,0,0,height);overlay.addColorStop(0,"rgba(5,4,14,.38)");overlay.addColorStop(.52,"rgba(5,4,14,.60)");overlay.addColorStop(1,"rgba(5,4,14,.88)");ctx.fillStyle=overlay;ctx.fillRect(0,0,width,height);
 const margin=aspect==="16:9"?110:90;const contentWidth=width-margin*2;const top=height*(aspect==="9:16"?.22:aspect==="1:1"?.22:.20);const footerY=height-70*scale;
 let photoBox:{x:number;y:number;w:number;h:number}|null=null;
 if(photoUrl){try{const photo=await loadImage(photoUrl);const w=aspect==="16:9"?Math.min(430*scale,contentWidth*.38):Math.min(300*scale,contentWidth*.38);const h=aspect==="9:16"?430*scale:aspect==="1:1"?Math.min(280*scale,height*.26):Math.min(300*scale,height*.48);photoBox={x:width-margin-w,y:height-(aspect==="9:16"?560:aspect==="1:1"?390:180)*scale,w,h};ctx.save();rounded(ctx,photoBox.x,photoBox.y,w,h,24*scale);ctx.clip();const cover=Math.max(w/photo.width,h/photo.height);ctx.drawImage(photo,photoBox.x+(w-photo.width*cover)/2,photoBox.y+(h-photo.height*cover)/2,photo.width*cover,photo.height*cover);ctx.restore();ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=4*scale;rounded(ctx,photoBox.x,photoBox.y,w,h,24*scale);ctx.stroke();}catch{photoBox=null;}}
 const glow=ctx.createRadialGradient(width*.8,height*.12,10,width*.8,height*.12,width*.75);glow.addColorStop(0,p.accent+"55");glow.addColorStop(1,p.accent+"00");ctx.fillStyle=glow;ctx.fillRect(0,0,width,height*.7);
 ctx.strokeStyle="rgba(255,255,255,.20)";ctx.lineWidth=2*scale;rounded(ctx,28*scale,28*scale,width-56*scale,height-56*scale,30*scale);ctx.stroke();
 ctx.fillStyle=p.accent2;rounded(ctx,margin,70*scale,12*scale,12*scale,6*scale);ctx.fill();
 ctx.font="600 "+(22*scale)+"px Arial";ctx.fillStyle="rgba(255,255,255,.78)";ctx.fillText("AZHYRO  /  EVERY YEAR LEAVES A STORY",margin+28*scale,82*scale);
 ctx.font="700 "+(24*scale)+"px Arial";ctx.fillStyle=p.accent;ctx.fillText((slide.eyebrow||"YOUR STORY").toUpperCase().slice(0,48),margin,top);
 const photoReserve=photoBox?photoBox.h+65*scale:0;const titleMaxH=aspect==="9:16"?height*.24:height*.25;const title=fitLines(ctx,slide.title,contentWidth,titleMaxH,aspect==="16:9"?88*scale:82*scale,34*scale,700,1.12);ctx.fillStyle=p.ink;ctx.font="700 "+title.size+"px Arial";let y=top+100*scale;for(const line of title.lines){ctx.fillText(line,margin,y);y+=title.lineHeight;}
 const bodyTop=y+40*scale;const bodyMaxH=Math.max(100*scale,footerY-bodyTop-photoReserve-30*scale);const body=fitLines(ctx,slide.body,contentWidth,bodyMaxH,aspect==="16:9"?42*scale:39*scale,22*scale,400,1.38);ctx.fillStyle="rgba(255,255,255,.94)";ctx.font="400 "+body.size+"px Arial";let by=bodyTop;for(const line of body.lines){if(line)ctx.fillText(line,margin,by);by+=body.lineHeight;}
 ctx.fillStyle="rgba(255,255,255,.65)";ctx.font="500 "+(21*scale)+"px Arial";ctx.fillText("A PERSONAL WRAPPED",margin,footerY);ctx.textAlign="right";ctx.fillText(String(index+1).padStart(2,"0")+" / "+String(total).padStart(2,"0"),width-margin,footerY);
 return await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(new Error("Could not render PNG")),"image/png"));
}
