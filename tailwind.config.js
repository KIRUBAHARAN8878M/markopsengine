/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal:"#101828", ink2:"#1D2939", textmuted:"#667085", surface:"#F2F4F7",
        accent:{ green:"#22C55E", purple:"#7C3AED" }
      },
      borderRadius:{ xl:"12px", pill:"9999px" },
      boxShadow:{ softy:"0 8px 24px rgba(0,0,0,.06)" },
      transitionTimingFunction:{ snappy:"cubic-bezier(0.2,0.8,0.2,1)" }
    },
    fontFamily:{ sans:["Inter","ui-sans-serif","system-ui"], display:["General Sans","Inter","ui-sans-serif"] }
  },
  plugins:[]
}
