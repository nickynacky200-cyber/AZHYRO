import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const metadata: Metadata = {
  title: "AZHYRO — Every year leaves a story.",
  description: "Turn your memories, wins and growth into a beautiful, editable year-in-review story. A Nexxo Tech product."
};
export const viewport: Viewport = { themeColor: "#07050f", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={inter.variable}><body className="font-sans antialiased">{children}</body></html>;
}
