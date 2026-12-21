import { User, Users, Heart, Sparkles, Briefcase, type LucideIcon } from "lucide-react";
export type Edition = { name: string; line1: string; line2: string; icon: LucideIcon; gradient: string; iconColor: string; available: boolean };
export const editions: Edition[] = [
 { name: "Personal Wrapped", line1: "Your year,", line2: "your story.", icon: User, gradient: "from-[#4c1d95] to-[#1e1245]", iconColor: "text-violet-300", available: true },
 { name: "Friendship Wrapped", line1: "Your people,", line2: "your moments.", icon: Users, gradient: "from-[#1d4ed8] to-[#0f1b4d]", iconColor: "text-sky-300", available: false },
 { name: "Relationship Wrapped", line1: "Love, in every", line2: "chapter.", icon: Heart, gradient: "from-[#be3a73] to-[#3b1030]", iconColor: "text-pink-300", available: false },
 { name: "Creator Wrapped", line1: "Create. Share.", line2: "Grow.", icon: Sparkles, gradient: "from-[#d9730d] to-[#3d1d08]", iconColor: "text-amber-300", available: false },
 { name: "Business Wrapped", line1: "Build. Achieve.", line2: "Thrive.", icon: Briefcase, gradient: "from-[#0f8a4a] to-[#06281a]", iconColor: "text-emerald-300", available: false }
];
export const faqs = [
 { q: "Do I need an account?", a: "No. You can create a recap as a guest. Nothing needs to be uploaded to a server." },
 { q: "Where is my recap stored?", a: "Drafts are saved in this browser on this device only. They are not backed up to the cloud, so clearing your browser data removes them." },
 { q: "Will AZHYRO invent memories for me?", a: "Never. Every slide is built only from the answers you give. If you skip a chapter, it is left out." },
 { q: "Is my recap public?", a: "No. Recaps are private by default. Cloud sharing is not available yet, so you share by exporting images." },
 { q: "Can I export my recap?", a: "PNG export and sharing are planned for a later release of Personal Wrapped 2026." }
];
