/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Times New Roman"', "Times", "serif"],
      },
      colors: {
        brand: {
          green: "#22C55E",
          blue: "#38BDF8",
          dark: "#050816",
          dark2: "#0F172A",
          gray: "#E5E7EB",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #22C55E 0%, #38BDF8 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, rgba(34,197,94,0.15) 0%, rgba(56,189,248,0.15) 100%)",
        "brand-radial": "radial-gradient(circle at 50% 0%, rgba(56,189,248,0.25), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(34,197,94,0.25)",
        "glow-blue": "0 0 40px rgba(56,189,248,0.25)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
