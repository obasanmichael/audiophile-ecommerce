import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {DEFAULT: "#D87D4A", active: "#FBAF85"},
        secondary: "#F1F1F1",
        secondaryLight: "#FAFAFA",
        black: "#000000",
        white: "#FFFFFF",
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
      },
      fontSize: {
        h1: ["56px", { lineHeight: "58px", fontWeight: "700" }],
        h2: ["40px", { lineHeight: "44px", fontWeight: "700" }],
        h3: ["32px", { lineHeight: "46px", fontWeight: "700" }],
        subTitle: ["13px", { lineHeight: "13px", fontWeight: "700" }],
        body: ["15px", { lineHeight: "25px", fontWeight: "500" }],
      },
    },
  },
};

export default config;
