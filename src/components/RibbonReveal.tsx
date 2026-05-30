import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { orchestraSynth } from "./AudioPlayer";
import { Scissors, Sparkles, ChevronDown, Check } from "lucide-react";

interface RibbonRevealProps {
  onCutComplete: () => void;
}

export default function RibbonReveal({ onCutComplete }: RibbonRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const soundPlayedRef = useRef(false);

  // Scroll tracking state
  const [scrollVal, setScrollVal] = useState(0);
  const [isCut, setIsCut] = useState(false);
  const [vibration, setVibration] = useState({ x: 0, y: 0 });
  const [autoCutting, setAutoCutting] = useState(false);

  // Maximum scroll range to trigger the cut
  const scrollThreshold = 300;

  // Track window scroll
  useEffect(() => {
    // If we are auto-cutting, do not let normal scroll interfere or trigger duplicate cuts
    if (autoCutting) return;

    const handleScroll = () => {
      const current = window.scrollY;
      setScrollVal(current);

      // Tension vibration as scissors approach ribbon
      if (current > 10 && current < scrollThreshold) {
        const intensity = (current / scrollThreshold) * 4;
        setVibration({
          x: (Math.random() - 0.5) * intensity,
          y: (Math.random() - 0.5) * intensity,
        });
      } else {
        setVibration({ x: 0, y: 0 });
      }

      // Play snip sound near cutting threshold
      if (current >= scrollThreshold - 40 && current < scrollThreshold) {
        if (!soundPlayedRef.current) {
          orchestraSynth.playScissorSnip();
          soundPlayedRef.current = true;
        }
      } else if (current < scrollThreshold - 100) {
        soundPlayedRef.current = false;
      }

      // Complete cut trigger
      if (current >= scrollThreshold) {
        if (!isCut) {
          triggerCutAction();
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isCut, autoCutting]);

  // Particle Engine for Sparkles, Confetti, and Crimson Rose Petals
  useEffect(() => {
    if (!canvasRef.current || !isCut) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        width = canvasRef.current.width;
        height = canvasRef.current.height;
      }
    };
    window.addEventListener("resize", handleResize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      rotation: number;
      rotationSpeed: number;
      type: "confetti" | "sparkle" | "rosepetal";
      opacity: number;
      gravity: number;
      decay: number;
    }

    const particles: Particle[] = [];

    // Sparkle / Confetti Explosion
    const addExplosion = () => {
      const colors = ["#FFFFFF", "#C0C0C0", "#E5E4E2", "#A20021", "#FF2400", "#FF4D4D", "#E2C275"];
      for (let i = 0; i < 180; i++) {
        const typeRand = Math.random();
        const type = typeRand < 0.35 ? "sparkle" : typeRand < 0.65 ? "confetti" : "rosepetal";
        
        particles.push({
          x: width / 2 + (Math.random() - 0.5) * 60,
          y: height / 2 + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.7) * 16 - 4,
          size: type === "rosepetal" ? Math.random() * 8 + 8 : Math.random() * 5 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.12,
          type,
          opacity: 1,
          gravity: type === "rosepetal" ? 0.08 : 0.22,
          decay: Math.random() * 0.009 + 0.006,
        });
      }
    };

    addExplosion();

    // Constant light drift petal shower
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render & update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.decay;

        if (p.opacity <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === "sparkle") {
          // Four-pointed shine
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 2);
          ctx.quadraticCurveTo(0, 0, p.size * 2, 0);
          ctx.quadraticCurveTo(0, 0, 0, p.size * 2);
          ctx.quadraticCurveTo(0, 0, -p.size * 2, 0);
          ctx.quadraticCurveTo(0, 0, 0, -p.size * 2);
          ctx.fill();
        } else if (p.type === "confetti") {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size, -p.size / 2, p.size * 2, p.size);
        } else {
          // Velvet Rose petal
          ctx.fillStyle = "#A20021"; // Crimson Red satin
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size, -p.size * 1.5, p.size * 1.5, -p.size * 0.5, 0, p.size * 1.2);
          ctx.bezierCurveTo(-p.size * 1.5, -p.size * 0.5, -p.size, -p.size * 1.5, 0, -p.size);
          ctx.closePath();
          ctx.fill();

          // Delicate vein outline on the petal
          ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(0, p.size * 1.2);
          ctx.lineTo(0, -p.size * 0.5);
          ctx.stroke();
        }

        ctx.restore();
      }

      // Background drift petals
      if (Math.random() < 0.18 && particles.length < 280) {
        particles.push({
          x: Math.random() * width,
          y: -20,
          vx: Math.random() * 2 - 1,
          vy: Math.random() * 2 + 1,
          size: Math.random() * 8 + 6,
          color: "#990000",
          rotation: Math.random() * Math.PI,
          rotationSpeed: Math.random() * 0.02 - 0.01,
          type: "rosepetal",
          opacity: 1,
          gravity: 0.05,
          decay: 0.002,
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [isCut]);

  // Action function to trigger ribbon cut flawlessly
  const triggerCutAction = () => {
    setIsCut(true);
    orchestraSynth.playScissorSnip();
    orchestraSynth.startLoop(); // Automatically start play background music for romantic depth!
    
    // Smooth transition delay to let user view particle spray before unmounting initial lock screen
    setTimeout(() => {
      onCutComplete();
      // Instantly scroll window to top for newly mounted story portfolio
      window.scrollTo({ top: 0, behavior: "instant" as any });
    }, 1800);
  };

  // Skip / Auto-Cut Fallback Function for click/taps
  const handleAutoCut = () => {
    if (isCut || autoCutting) return;
    setAutoCutting(true);
    
    // Play sound and animate scissors rapidly
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep += 30;
      setScrollVal(currentStep);
      if (currentStep >= scrollThreshold) {
        clearInterval(interval);
        triggerCutAction();
      }
    }, 40);
  };

  // Normalized scroll percentage (0 -> 1)
  const progress = Math.min(Math.max(scrollVal / scrollThreshold, 0), 1);

  // Scissors position & closure mapping
  const scissorX = progress < 0.15 ? -60 : (progress - 0.15) / 0.85 * 60; // moves inward
  const clampRotationLeft = progress > 0.75 ? 24 - (progress - 0.75) / 0.25 * 24 : 24;
  const clampRotationRight = progress > 0.75 ? -24 + (progress - 0.75) / 0.25 * 24 : -24;

  // Stardust fiber threads to snip inside the center gap
  const threadCount = 7;
  const breakThreshold = 0.55;

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${isCut ? "h-0 pointer-events-none" : "h-[160vh]"} transition-all duration-1000 bg-[#050505]`}
    >
      {/* FIXED VISUAL OVERLAY WINDOW (Locks screen view) */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-50 pointer-events-none select-none">
        
        {/* Grand Splitting Left Theater Curtain */}
        <motion.div
          initial={{ x: 0 }}
          animate={isCut ? { x: "-100%" } : { x: 0 }}
          transition={{ duration: 1.6, ease: [0.77, 0, 0.175, 1] }}
          className="absolute left-0 inset-y-0 w-1/2 bg-gradient-to-r from-[#0d0d0d] via-[#141414] to-[#050505] border-r border-[#E2C275]/10 z-0 shadow-2xl"
        />

        {/* Grand Splitting Right Theater Curtain */}
        <motion.div
          initial={{ x: 0 }}
          animate={isCut ? { x: "100%" } : { x: 0 }}
          transition={{ duration: 1.6, ease: [0.77, 0, 0.175, 1] }}
          className="absolute right-0 inset-y-0 w-1/2 bg-gradient-to-l from-[#0d0d0d] via-[#141414] to-[#050505] border-l border-[#E2C275]/10 z-0 shadow-2xl"
        />

        {/* Particle Canvas Layer */}
        {isCut && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-40"
          />
        )}

        {/* Global ambient glowing lights inside curtain */}
        {!isCut && (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(192,192,192,0.06)_0%,rgba(0,0,0,0)_75%)] pointer-events-none z-0 animate-pulse" />
        )}

        {/* Floating Sparks */}
        {!isCut && (
          <>
            <div className="absolute top-12 left-16 animate-pulse text-[#C0C0C0]/20 z-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="absolute bottom-20 right-20 animate-pulse text-[#C0C0C0]/15 z-0">
              <Sparkles className="w-8 h-8" />
            </div>
          </>
        )}

        {/* OVERLAY CORE ACTIONS DISPLAY WITH DISSOLVE EFFECT */}
        <motion.div 
          animate={isCut ? { opacity: 0, scale: 0.9, y: -60 } : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full relative flex flex-col justify-center items-center z-20"
        >
          
          {/* Header instructions banner */}
          <div className="text-center mb-14 px-4 relative z-20">
            <span className="font-garamond italic text-xl md:text-2xl text-white tracking-[0.3em] block mb-2 silver-text-glow">
              सविता आणि राजाराम
            </span>
            <div className="flex items-center justify-center gap-2">
              <span className="w-8 h-[1px] bg-white/20"></span>
              <p className="text-[10px] text-[#E2C275] font-sans tracking-[0.5em] uppercase font-light">
                25 वा लग्नाचा रौप्य महोत्सव सोहळा
              </p>
              <span className="w-8 h-[1px] bg-white/20"></span>
            </div>
            
            <p className="text-[11px] text-[#C0C0C0]/70 font-sans tracking-[0.3em] uppercase mt-6 max-w-sm mx-auto leading-relaxed">
              खाली स्क्रोल करा, लाल रेशमी फित कापा आणि प्रवेश करा
            </p>
          </div>

          {/* MAIN HORIZONTAL VELVET RED RUBBON WRAPPER */}
          <div
            className="relative w-full h-48 flex items-center justify-center"
            style={{
              transform: `translate(${vibration.x}px, ${vibration.y}px)`,
            }}
          >
            {/* LEFT RIBBON HALF - RICH CRIMSON SATIN SILK */}
            <motion.div
              initial={{ x: 0, rotate: 0, skewY: 0 }}
              animate={isCut ? { x: "-100%", rotate: -15, skewY: -10 } : { x: 0, rotate: 0, skewY: 0 }}
              transition={{ duration: 1.6, ease: [0.77, 0, 0.175, 1] }}
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[72px] bg-gradient-to-r from-[#5a0005] via-[#a80010] to-[#e6122d] border-y border-white/20 flex items-center justify-end shadow-[0_15px_35px_rgba(168,0,16,0.3)]"
              style={{
                width: `${50 - progress * 4}%`,
                borderRight: "4px solid #E2C275",
              }}
            >
              {/* Soft gold thread running down ribbon */}
              <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#E2C275]/50 to-transparent opacity-80" />
            </motion.div>
 
            {/* RIGHT RIBBON HALF - RICH CRIMSON SATIN SILK */}
            <motion.div
              initial={{ x: 0, rotate: 0, skewY: 0 }}
              animate={isCut ? { x: "100%", rotate: 15, skewY: 10 } : { x: 0, rotate: 0, skewY: 0 }}
              transition={{ duration: 1.6, ease: [0.77, 0, 0.175, 1] }}
              className="absolute right-0 top-1/2 -translate-y-1/2 h-[72px] bg-gradient-to-l from-[#5a0005] via-[#a80010] to-[#e6122d] border-y border-white/20 flex items-center justify-start shadow-[0_15px_35px_rgba(168,0,16,0.3)]"
              style={{
                width: `${50 - progress * 4}%`,
                borderLeft: "4px solid #E2C275",
              }}
            >
              {/* Soft gold thread running down ribbon */}
              <div className="w-full h-[2px] bg-gradient-to-l from-transparent via-[#E2C275]/50 to-transparent opacity-80" />
            </motion.div>

            {/* GROWING FIBERS/THREADS UNTIL SNIP */}
            {!isCut && progress > 0.05 && (
              <svg className="absolute w-full h-24 pointer-events-none z-10" style={{ left: 0 }}>
                {Array.from({ length: threadCount }).map((_, idx) => {
                  const yPosition = 20 + idx * 10;
                  const leftPivot = window.innerWidth * (0.5 - (progress * 0.05));
                  const rightPivot = window.innerWidth * (0.5 + (progress * 0.05));

                  // Staggered snaps based on index
                  const snapThreshold = breakThreshold + (idx / threadCount) * 0.35;
                  const lives = progress < snapThreshold;

                  if (!lives) return null;

                  const ctrlX1 = leftPivot + 15 * progress;
                  const ctrlY1 = yPosition + (idx % 2 === 0 ? 4 : -4);
                  const ctrlX2 = rightPivot - 15 * progress;
                  const ctrlY2 = yPosition;

                  return (
                    <path
                      key={idx}
                      d={`M ${leftPivot} ${yPosition} C ${ctrlX1} ${ctrlY1}, ${ctrlX2} ${ctrlY2}, ${rightPivot} ${yPosition}`}
                      fill="none"
                      stroke={idx % 2 === 0 ? "#E5E4E2" : "#E2C275"}
                      strokeWidth="1.2"
                      className="opacity-80"
                    />
                  );
                })}
              </svg>
            )}

            {/* REALISTIC METALLIC SILVER SCISSORS ON SCREEN COVER */}
            {!isCut && progress > 0.15 && (
              <div
                className="absolute z-30 pointer-events-none flex items-center"
                style={{
                  left: `${50 + (scissorX - 2)}%`,
                  top: "20%",
                  transform: "translate(-50%, -50%) scale(1.15)",
                }}
              >
                <div className="relative w-28 h-28">
                  {/* Upper Scissor Metal Jaws */}
                  <motion.div
                    className="absolute origin-[30px_50px] w-24 h-6 text-[#C0C0C0]"
                    style={{
                      rotate: clampRotationLeft,
                      left: 10,
                      top: 25,
                    }}
                  >
                    <svg viewBox="0 0 100 20" fill="none" className="w-full h-full">
                      <path
                        d="M10 10 L80 3 C85 2, 95 6, 100 8 L100 12 L10 10"
                        fill="url(#scissorSilver)"
                        stroke="#808080"
                        strokeWidth="0.5"
                      />
                      <defs>
                        <linearGradient id="scissorSilver" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#8A8D96" />
                          <stop offset="50%" stopColor="#E5E4E2" />
                          <stop offset="100%" stopColor="#4A4F59" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </motion.div>

                  {/* Lower Scissor Metal Jaws */}
                  <motion.div
                    className="absolute origin-[30px_50px] w-24 h-6 text-[#C0C0C0]"
                    style={{
                      rotate: clampRotationRight,
                      left: 10,
                      top: 35,
                    }}
                  >
                    <svg viewBox="0 0 100 20" fill="none" className="w-full h-full transform scale-y-[-1]">
                      <path
                        d="M10 10 L80 3 C85 2, 95 6, 100 8 L100 12 L10 10"
                        fill="url(#scissorSilver)"
                        stroke="#808080"
                        strokeWidth="0.5"
                      />
                    </svg>
                  </motion.div>

                  {/* Scissor finger handles */}
                  <div className="absolute left-0 top-10 flex flex-col gap-1 justify-center items-end opacity-90">
                    <div className="w-8 h-8 border-[4px] border-[#C0C0C0] rounded-full bg-transparent shadow-[inset_0_0_8px_rgba(255,255,255,0.2)]"></div>
                    <div className="w-8 h-8 border-[4px] border-[#C0C0C0] rounded-full bg-transparent shadow-[inset_0_0_8px_rgba(255,255,255,0.2)]"></div>
                  </div>

                  {/* Metallic screw bolt pivot */}
                  <div className="absolute left-[30px] top-[50px] w-3 h-3 bg-[#E2C275] border border-black rounded-full z-40"></div>
                </div>
              </div>
            )}

            {/* LUXURY INTERACTIVE CENTRAL WAX SEAL GATE (Has click capability) */}
            <motion.button
              onClick={handleAutoCut}
              disabled={isCut || autoCutting}
              className="absolute z-40 w-44 h-44 flex flex-col items-center justify-center bg-gradient-to-b from-[#1b1916] via-[#2d2214] to-[#120e06] border-2 border-[#E2C275] text-center p-3 rounded-full shadow-[0_0_50px_rgba(226,194,117,0.35),_inset_0_0_25px_rgba(0,0,0,0.9)] backdrop-blur-sm pointer-events-auto hover:scale-105 active:scale-95 transition-transform duration-300 cursor-pointer group"
              style={{
                opacity: 1 - progress * 1.6,
                scale: 1 - progress * 0.4,
              }}
            >
              {/* Inner dotted frame circular trim */}
              <div className="absolute inset-1 border border-dotted border-[#E2C275]/35 rounded-full group-hover:border-[#E2C275]/65 transition-colors" />

              <span className="font-garamond italic text-[11px] text-[#E2C275] tracking-widest uppercase mb-1">
                3 June
              </span>
              <span className="font-serif-lux text-4xl font-bold bg-gradient-to-r from-[#E2C275] via-white to-[#E2C275] bg-clip-text text-transparent tracking-widest leading-none block silver-text-glow">
                25
              </span>
              <span className="font-garamond italic text-[11px] text-[#E2C275] tracking-widest uppercase mt-1">
                Years of Love
              </span>

              {/* Click to cut invitation badge */}
              <div className="mt-3 flex items-center justify-center gap-1 text-[8px] font-sans tracking-[0.2em] text-[#E2C275] uppercase group-hover:text-white transition-colors">
                <Scissors className="w-2.5 h-2.5 animate-pulse" />
                <span>कापण्यासाठी टॅप करा</span>
              </div>
            </motion.button>
          </div>

          {/* BELOW FOOTER HINT FOR USER ELEVATION */}
          {!isCut && (
            <div className="mt-16 text-center animate-bounce flex flex-col items-center gap-1 relative z-20">
              <ChevronDown className="w-5 h-5 text-white/40" />
              <span className="text-[9px] font-sans text-white/30 tracking-[0.4em] uppercase">
                प्रवेश करण्यासाठी खाली स्क्रोल करा
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
