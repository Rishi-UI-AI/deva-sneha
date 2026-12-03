import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { ivory: "#FAF8F2", blush: "#EBD9D8", rose: "#C99D9B", sage: "#A7B39F", olive: "#7E8B76", champagne: "#C6AE83", lavender: "#E5DFF0", taupe: "#82776D", charcoal: "#393630" } } }, plugins: [] };
export default config;
