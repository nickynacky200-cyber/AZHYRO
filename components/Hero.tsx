"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Sparkles, Mountain, Headphones, Plane, PartyPopper, Users } from "lucide-react";
function Tile({className,icon:Icon,from,to}:{className:string;icon:typeof Mountain;from:string;to:string}) {
 return <div className={`absolute overflow-hidden rounded-2xl border-2 border-violet-soft/60 shadow-[0_0_30px_rgba(139,61,255,.35)] ${className}`} style={{background:`linear-gradient(160deg, ${from}, ${to})`}} aria-hidden="true"><div className="absolute inset-0 grid place-items-center"><Icon className="h-1/3 w-1/3 text-white/70" strokeWidth={1.2}/></div><div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent"/></div>;
}
export default function Hero() {
 return <section className="container-azh grid items-center gap-10 pb-10 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pt-14"><div>
  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold"><Star size={15} className="fill-amber-400 text-amber-400"/> 2026 EDITION</span>
  <h1 className="mt-5 text-[3.6rem] font-extrabold leading-none tracking-[0.04em] sm:text-7xl lg:text-[5.5rem]"><span className="grad-text bg-gradient-to-b from-violet-azh to-white">AZHYRO</span></h1>
  <p className="grad-text mt-3 text-3xl font-bold leading-tight sm:text-4xl">Every year leaves a story.</p>
  <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">Relive your moments, celebrate your growth, and see the bigger picture of your year.</p>
  <div className="mt-8 flex flex-wrap items-center gap-5"><Link href="/create" className="btn-primary !px-7">Get Your 2026 Recap <ArrowRight size={16}/></Link><Link href="#how" className="inline-flex min-h-[48px] items-center gap-3 text-sm font-semibold">Learn More <span className="grid h-9 w-9 place-items-center rounded-full border border-violet-azh/70"><Play size={13} className="fill-white"/></span></Link></div>
 </div>
 <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="relative mx-auto h-[380px] w-full max-w-[520px] sm:h-[440px] lg:h-[460px]">
  <div className="absolute left-[2%] top-[38%] h-[22%] w-[96%] rotate-[-14deg] rounded-[50%] border border-violet-azh/60 shadow-[0_0_40px_rgba(139,61,255,.4)]" aria-hidden="true"/>
  <Tile icon={Mountain} from="#f59e6b" to="#3b1d6e" className="left-[6%] top-[2%] h-[34%] w-[28%] -rotate-6"/><Tile icon={Users} from="#a35b2e" to="#2a1450" className="left-[56%] top-0 h-[34%] w-[30%] rotate-6"/><Tile icon={PartyPopper} from="#f472b6" to="#3b1b7a" className="left-[78%] top-[26%] h-[30%] w-[22%] rotate-[8deg]"/><Tile icon={Headphones} from="#e8a15a" to="#7a2f6b" className="left-[2%]] top-[54%] h-[40%] w-[32%] rotate-[-8deg]"/><Tile icon={Plane} from="#fb923c" to="#312e81" className="left-[58%] top-[52%] h-[42%] w-[38%] rotate-[4deg]"/>
  <motion.div animate={{y:[0,-6,0]}} transition={{duration:6,repeat:Infinity,ease:"easeInOut"}} className="absolute left-[30%] top-[14%] z-10 flex h-[68%] w-[40%] -rotate-3 flex-col items-center justify-center rounded-3xl border-2 border-violet-soft bg-gradient-to-b from-[#3a1a8a] to-[#150a35] p-4 text-center shadow-[0_0_50px_rgba(168,85,247,.55)]"><Sparkles className="text-pink-300" size={22}/><p className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">Your 2026 Wrapped</p><p className="mt-3 text-[11px] leading-snug text-white/80 sm:text-xs">A year of growth, joy and unforgettable moments.</p><span className="mt-4 grid h-8 w-8 place-items-center rounded-full border border-white/30"><ArrowRight size={14}/></span></motion.div>
 </motion.div></section>;
}
