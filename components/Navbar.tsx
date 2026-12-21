"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { editions } from "@/lib/content";
const links = [{ href: "/", label: "Home" }, { href: "#editions", label: "Editions", dropdown: true }, { href: "#about", label: "About" }, { href: "#faq", label: "FAQ" }];
export default function Navbar() {
 const [open,setOpen]=useState(false); const [dd,setDd]=useState(false);
 return <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl">
  <div className="container-azh flex h-[72px] items-center justify-between"><Logo />
   <nav className="hidden items-center gap-9 md:flex" aria-label="Main">{links.map((l,i)=><div key={l.label} className="relative" onMouseEnter={()=>l.dropdown&&setDd(true)} onMouseLeave={()=>l.dropdown&&setDd(false)}>
    <Link href={l.href} className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition hover:text-white ${i===0?"text-violet-soft":"text-white/80"}`}>{l.label}{l.dropdown&&<ChevronDown size={14}/>}</Link>
    {i===0&&<span className="absolute -bottom-[1px] left-0 h-0.5 w-full rounded bg-violet-soft"/>}
    {l.dropdown&&dd&&<div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-2"><ul className="glass rounded-2xl bg-panel/95 p-2">{editions.map(e=><li key={e.name}><Link href={e.available?"/create":"#editions"} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-white/85 hover:bg-white/10">{e.name}{!e.available&&<span className="text-[11px] text-white/40">Soon</span>}</Link></li>)}</ul></div>}</div>)}</nav>
   <div className="flex items-center gap-2"><Link href="/create" className="btn-primary hidden !min-h-[42px] !px-5 sm:inline-flex">Get Your Recap <ArrowRight size={15}/></Link><button className="grid h-11 w-11 place-items-center rounded-full border border-white/10 md:hidden" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open?<X size={20}/>:<Menu size={20}/>}</button></div>
  </div>
  {open&&<nav className="container-azh flex flex-col gap-1 pb-5 md:hidden" aria-label="Mobile">{links.map(l=><Link key={l.label} href={l.href} onClick={()=>setOpen(false)} className="rounded-xl px-3 py-3.5 text-base text-white/90 hover:bg-white/5">{l.label}</Link>)}<Link href="/create" className="btn-primary mt-2">Get Your 2026 Recap <ArrowRight size={16}/></Link></nav>}
 </header>;
}
