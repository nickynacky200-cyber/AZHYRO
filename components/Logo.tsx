import Link from "next/link";
export function LogoMark({ size = 36 }: { size?: number }) {
 return <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c3aed" /><stop offset="1" stopColor="#d27cff" /></linearGradient></defs><path d="M20 3 4 37h9l2.8-6.5h8.4L27 37h9L20 3Zm0 14.5 2.9 6.8h-5.8L20 17.5Z" fill="url(#lg)" /></svg>;
}
export function Logo({ small = false }: { small?: boolean }) {
 return <Link href="/" className="inline-flex items-center gap-2.5" aria-label="AZHYRO home"><LogoMark size={small ? 28 : 38} /><span className={`font-bold tracking-[0.12em] text-white ${small ? "text-lg" : "text-2xl"}`}>AZHYRO</span></Link>;
}
