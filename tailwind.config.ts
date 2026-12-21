import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#07050f", panel: "#100b1f", violet: { azh: "#8b3dff", soft: "#b57cff" }, pinkazh: "#ff5fa8", amberazh: "#ffb067" },
    fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
    backgroundImage: { "brand-text": "linear-gradient(90deg,#8b5cff 0%,#ff5fa8 60%,#ffb067 100%)", "brand-btn": "linear-gradient(90deg,#7c3aed 0%,#c05cf0 55%,#ffa66b 100%)" }
  }}, plugins: []
};
export default config;
