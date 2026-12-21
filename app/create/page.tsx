import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/Logo";
export default function CreatePage() {
  return <main className="container-azh flex min-h-screen flex-col items-center justify-center gap-6 text-center">
    <Logo />
    <h1 className="text-3xl font-bold">The questionnaire is <span className="grad-text">coming next</span></h1>
    <p className="max-w-md text-white/70">Stage 1 is the visual foundation. The guided questionnaire and recap builder are the next development milestone.</p>
    <Link href="/" className="btn-ghost"><ArrowLeft size={16} /> Back to home</Link>
  </main>;
}
