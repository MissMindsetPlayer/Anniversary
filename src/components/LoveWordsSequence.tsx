import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LoveWord } from "../types";
import { Sparkles } from "lucide-react";

export default function LoveWordsSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const words: LoveWord[] = [
    { word: "LOVE", subtitle: "प्रत्येक हृदयाच्या ठोक्याला ऊर्जा देणारं अमूल्य नातं.", color: "#E5E4E2" },
    { word: "TRUST", subtitle: "वादळातही कधीही न डगमगणारा विश्वासाचा भक्कम पूल.", color: "#D4AF37" },
    { word: "CARE", subtitle: "न सांगता एकमेकांचे रक्षण करणाऱ्या सुप्त भावना आणि जिव्हाळा.", color: "#F7E7CE" },
    { word: "SACRIFICE", subtitle: "'मी'ऐवजी नेहमी 'आम्ही' निवडण्याची सुंदर शक्ती.", color: "#E5E4E2" },
    { word: "STRENGTH", subtitle: "25 वर्षांच्या सुख-दुःखात सोबत राहून उभारलेला एक बळकट किल्ला.", color: "#D4AF37" },
    { word: "FAMILY", subtitle: "तुमच्या सुंदर संस्कारांनी आणि मूल्यांनी बहरलेली अतिशय सुखद बाग.", color: "#F7E7CE" },
    { word: "MEMORIES", subtitle: "आनंद, प्रवास, अश्रू आणि सोनेरी क्षणांचे गुंफलेले सुंदर धागे.", color: "#E5E4E2" },
    { word: "FOREVER", subtitle: "एकमेकांवर निस्सीम प्रेम करण्याचे जन्मोजन्मीचे अतूट वचन.", color: "#D4AF37" },
    { word: "25 YEARS", subtitle: "एकत्रित सहवासाचा आणि संसाराचा भव्य रौप्य महोत्सव!", color: "#FFFFF0" }
  ];

  // Dynamic Scroll Progress logic to cycle words based on relative position
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Scroll range inside our section
      const progress = -elementTop / (elementHeight - windowHeight);
      const clamped = Math.min(Math.max(progress, 0), 1);
      
      // Map progress with a cushion: let the last word linger for the last 10% of scrolling
      const wordCount = words.length;
      const activeProgressLimit = 0.90;
      let calcIndex = 0;
      
      if (clamped >= activeProgressLimit) {
        calcIndex = wordCount - 1;
      } else {
        const scaledProgress = clamped / activeProgressLimit;
        calcIndex = Math.min(Math.floor(scaledProgress * (wordCount - 1)), wordCount - 2);
      }
      
      if (calcIndex !== activeIndex && calcIndex >= 0 && calcIndex < wordCount) {
        setActiveIndex(calcIndex);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex]);

  // Burst Particles on Word Transition
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      decay: number;
      color: string;
    }> = [];

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 400;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const colors = ["#D4AF37", "#E5E4E2", "#FFFFF0", "#F7E7CE"];

    // Function to trigger a central particle splash
    const explode = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 2;
        particles.push({
          x: centerX + (Math.random() - 0.5) * 100,
          y: centerY + (Math.random() - 0.5) * 50,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 3 + 1.5,
          opacity: 1,
          decay: Math.random() * 0.02 + 0.01,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    // Fire explosion when activeIndex changes
    explode();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.opacity -= p.decay;

        if (p.opacity <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [activeIndex]);

  const activeWordObj = words[activeIndex];

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[600vh] bg-[#050505] flex flex-col items-center"
    >
      {/* Sticky Panel for the word morphing */}
      <div className="sticky top-0 w-full h-screen flex flex-col justify-center items-center overflow-hidden px-4">
        
        {/* Background glow and canvas */}
        <div className="absolute inset-0 bg-radial from-[#1A1A1A]/40 via-black to-black pointer-events-none" />
        <canvas
          ref={canvasRef}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[400px] pointer-events-none z-10"
        />

        {/* Ambient Silver sparks inside the text body */}
        <div className="absolute top-1/3 text-[#C0C0C0]/10 animate-pulse">
          <Sparkles className="w-40 h-40" />
        </div>

        {/* Character Independent Morph Engine */}
        <div className="relative text-center w-full z-20 max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWordObj.word}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -25 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Giant Word Render */}
              <h2
                className="font-serif-lux text-7xl sm:text-9xl font-bold tracking-[0.25rem] md:tracking-[0.4rem] uppercase leading-none break-word text-center mb-6"
                style={{
                  color: activeWordObj.color,
                  // Smooth digital shadow text glow
                  textShadow: `0 0 40px ${activeWordObj.color}35`
                }}
              >
                {activeWordObj.word}
              </h2>

              {/* Word description */}
              <p
                className="font-garamond italic text-xl md:text-2xl text-luxury-champagne tracking-wider max-w-2xl px-4 text-center leading-relaxed font-light"
              >
                {activeWordObj.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic Progress Indicator Dots on Left Side */}
        <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col gap-3.5 z-30">
          {words.map((w, idx) => (
            <button
              key={idx}
              onClick={() => {
                // Scroll page smoothly to show correct section corresponding to index
                if (containerRef.current) {
                  const rect = containerRef.current.getBoundingClientRect();
                  const absoluteTop = window.pageYOffset + rect.top;
                  const scrollableRange = rect.height - window.innerHeight;
                  const activeProgressLimit = 0.90;
                  const targetFraction = (idx / (words.length - 1)) * activeProgressLimit;
                  const targetScroll = absoluteTop + (targetFraction * scrollableRange) + 10;
                  
                  window.scrollTo({
                    top: targetScroll,
                    behavior: "smooth"
                  });
                }
              }}
              className="group flex items-center gap-3 bg-transparent border-0 outline-none cursor-pointer"
            >
              <div
                className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                  activeIndex === idx
                    ? "bg-white border-white scale-125 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                    : "bg-transparent border-white/20 group-hover:border-[#C0C0C0]"
                }`}
              />
              <span
                className={`hidden md:block font-garamond italic text-xs tracking-widest leading-none opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                  activeIndex === idx ? "text-white opacity-100 font-medium" : "text-luxury-dark-silver"
                }`}
              >
                {w.word}
              </span>
            </button>
          ))}
        </div>

        {/* Absolute Instruction Tip */}
        <div className="absolute bottom-8 text-center text-xxs font-sans tracking-[0.3em] uppercase text-luxury-dark-silver/80 pointer-events-none animate-pulse">
          25 वर्षांच्या जिव्हाळ्याच्या खांबांचा प्रवास अनुभवा (खाली स्क्रोल करा)
        </div>
      </div>
    </section>
  );
}
