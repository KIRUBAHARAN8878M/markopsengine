// src/App.tsx
import { useEffect } from "react";
import BackgroundDecor from "@/components/BackgroundDecor";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import CursorVars from "./components/CursorVars";
import BackgroundBubbles from "./components/BackgroundBubbles";
import ScrollToTop from "./components/ScrollToTop";
import RouteTransition from "./components/RouteTransistion";

export default function App() {
  useEffect(()=>{
    document.body.classList.add("theme-neon","cursor-spotlight");
    return ()=> document.body.classList.remove("theme-neon","cursor-spotlight");
  },[]);
  return (
    <div className="min-h-screen flex flex-col">
      <BackgroundDecor />
      <CursorVars />
      <ScrollToTop />
      <BackgroundBubbles />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-surface-neon p-2 rounded">Skip to content</a>
      <Navbar />
      <main id="main" className="flex-1">
         <RouteTransition>
          <Outlet />
         </RouteTransition>
        
      </main>
      <Footer />
    </div>
  );
}
