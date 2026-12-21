import Link from "next/link";
import { Logo } from "./Logo";
const nav=[["Home","/"],["Editions","#editions"],["About","#about"],["FAQ","#faq"],["Privacy","#how"],["Terms","#faq"]];
export default function Footer() {
 return <footer className="border-t border-white/10 bg-black/30"><div className="container-azh flex flex-col items-center gap-5 py-7 text-sm lg:flex-row lg:justify-between"><div className="flex flex-wrap items-center justify-center gap-3"><Logo small/><span className="text-white/70">Every year leaves a story.</span></div><nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer">{nav.map(([l,h])=><Link key={l} href={h} className="py-1 text-white/85 hover:text-white">{l}</Link>)}</nav><p className="text-xs text-white/70">Powered by Nexxo Tech</p></div></footer>;
}
