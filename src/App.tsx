import { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import AudioPlayer from "./components/AudioPlayer";
import RibbonReveal from "./components/RibbonReveal";
import HeroSection from "./components/HeroSection";
import LoveWordsSequence from "./components/LoveWordsSequence";
import TimelineJourney from "./components/TimelineJourney";
import MemoryBook from "./components/MemoryBook";
import FamilyLegacy from "./components/FamilyLegacy";
import GrandFinale from "./components/GrandFinale";

export default function App() {
  // Lock or fade sections based on ribbon cut progress state
  const [ribbonCutComplete, setRibbonCutComplete] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 35,
    restDelta: 0.001
  });

  const handleCutComplete = () => {
    setRibbonCutComplete(true);
  };

  return (
    <div id="silver-anniversary-app" className="relative min-h-screen bg-[#050505] text-[#E0E0E0] selection:bg-white/10 selection:text-white font-sans antialiased overflow-hidden">
      
      {/* High-fidelity top-edge scroll tracker in Crimson and Chrome */}
      {ribbonCutComplete && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-[#e6122d] via-white to-[#e6122d] origin-left z-50 shadow-[0_1px_15px_rgba(230,18,45,0.7)]"
        />
      )}
      
      {/* BACKGROUND LUXURY AMBIENCE CONTROLLERS */}

      {/* Background Atmospheric Effects from Frosted Glass design */}
      <div className="absolute inset-0 opacity-40 pointer-events-none overflow-hidden select-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[radial-gradient(circle_at_center,rgba(58,58,58,0.25)_0%,rgba(0,0,0,0)_70%)] rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] bg-[radial-gradient(circle_at_center,rgba(26,26,26,0.5)_0%,rgba(0,0,0,0)_70%)] rounded-full blur-[80px]" />
      </div>
      
      {/* Singleton audio synth melody tracker loop */}
      <AudioPlayer />

      {/* OPENING RIBBON REVEAL */}
      {!ribbonCutComplete && (
        <RibbonReveal onCutComplete={handleCutComplete} />
      )}

      {/* CINEMATIC PAGE SECTIONS */}
      <div 
        className={ribbonCutComplete ? "w-full relative opacity-100 transition-all duration-[1500ms] pointer-events-auto z-10 scale-100" : "w-full opacity-0 pointer-events-none z-0 scale-95 select-none h-screen overflow-hidden"}
      >
        {true && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={ribbonCutComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full relative z-10"
          >
            {/* HERO INTRODUCTION */}
            <HeroSection />

            {/* INTERACTIVE SHIFTING CORE WORDS */}
            <LoveWordsSequence />

            {/* CHRONOLOGICAL MULTI-DIMENSIONAL TIMELINE */}
            <TimelineJourney />

            {/* THE HANDWRITTEN ALBUMS LEDGER */}
            <MemoryBook />

            {/* DYNAMIC FAMILY ROOTS GRAPHICAL TREE */}
            <FamilyLegacy />

            {/* SPECTACULAR FIREWORKS FINALE */}
            <GrandFinale />

          </motion.div>
        )}
      </div>

      {/* IF RIBBON IS NOT CUT, PLACE A GLOSS/FOOTER HINT */}
      {!ribbonCutComplete && (
        <div className="fixed bottom-4 inset-x-0 text-center pointer-events-none z-30 select-none animate-pulse">
          <p className="text-[10px] font-sans tracking-[0.4em] uppercase text-luxury-silver/60">
            सविता आणि राजाराम • लग्नाचा 25 वा रौप्य महोत्सव सोहळा
          </p>
        </div>
      )}
    </div>
  );
}
