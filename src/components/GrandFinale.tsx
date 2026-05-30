import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Heart, Star } from "lucide-react";

export default function GrandFinale() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  // Phase tracker: "flying" | "assembled" | "portrait"
  const [climaxPhase, setClimaxPhase] = useState<"flying" | "assembled" | "portrait">("flying");

  // Core visual assets
  const photosArray = [
    "/src/assets/images/wedding_vintage_1780126768129.png",
    "/src/assets/images/journey_walk_1780126810636.png",
    "/src/assets/images/anniversary_hero_1780126747048.png",
    "/src/assets/images/family_portrait_1780126789939.png"
  ];

  // Stage timeline sequence
  useEffect(() => {
    // 0s-3.5s: Photos fly around
    // 3.5s: Assemble into "25 ❤️"
    const timerAssemble = setTimeout(() => {
      setClimaxPhase("assembled");
    }, 3800);

    // 7.5s: Transform into full gorgeous family portrait
    const timerPortrait = setTimeout(() => {
      setClimaxPhase("portrait");
    }, 7200);

    return () => {
      clearTimeout(timerAssemble);
      clearTimeout(timerPortrait);
    };
  }, []);

  // HTML5 Fireworks, Constellations & Floating Lanterns Canvas Engine
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 800);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle structures
    interface FireworkParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
      gravity: number;
    }

    interface Lantern {
      x: number;
      y: number;
      speed: number;
      size: number;
      sway: number;
      swaySpeed: number;
      opacity: number;
    }

    interface ConstellationStar {
      x: number;
      y: number;
      targetX: number; // mapped to draw giant heart
      targetY: number;
      size: number;
      twinkle: number;
      twinkleSpeed: number;
    }

    const fireworks: FireworkParticle[] = [];
    const lanterns: Lantern[] = [];
    const stars: ConstellationStar[] = [];

    // Mapped heart coordinate offsets for giant background heart constellation
    // centering at (width / 2, height / 2 - 100)
    const generateHeartConstellation = () => {
      stars.length = 0;
      const numStars = 40;
      const cx = width / 2;
      const cy = height * 0.35;

      for (let i = 0; i < numStars; i++) {
        // Parametric equations for a beautiful algebraic heart: x = 16*sin^3(t), y = 13*cos(t)-5*cos(2t)-2*cos(3t)-cos(4t)
        const t = (i / numStars) * Math.PI * 2;
        const hx = 12 * Math.pow(Math.sin(t), 3);
        const hy = -(10 * Math.cos(t) - 4 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        // Random starting positions that will slide to their heart nodes!
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          targetX: cx + hx * 15,
          targetY: cy + hy * 15,
          size: Math.random() * 2 + 1,
          twinkle: Math.random(),
          twinkleSpeed: Math.random() * 0.03 + 0.01
        });
      }
    };

    generateHeartConstellation();

    // Spawn a scheduled firework
    const triggerFirework = (tx?: number, ty?: number) => {
      const x = tx || Math.random() * (width - 200) + 100;
      const y = ty || Math.random() * (height * 0.4) + 100;
      const colors = ["#E5E4E2", "#D4AF37", "#FFD700", "#FF4500", "#FF1493", "#FFFFF0"];
      const coreColor = colors[Math.floor(Math.random() * colors.length)];
      
      const count = 65;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = Math.random() * 7 + 3;
        fireworks.push({
          x,
          y,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force,
          size: Math.random() * 2.5 + 1,
          color: coreColor,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.01,
          gravity: 0.07
        });
      }
    };

    // Spawn starting lanterns
    for (let i = 0; i < 15; i++) {
      lanterns.push({
        x: Math.random() * width,
        y: Math.random() * height + height,
        speed: Math.random() * 0.5 + 0.3,
        size: Math.random() * 5 + 4,
        sway: Math.random() * Math.PI,
        swaySpeed: Math.random() * 0.01 + 0.005,
        opacity: Math.random() * 0.5 + 0.4
      });
    }

    // Interval fireworks erupting
    let lastFireworkTime = 0;

    const gameLoop = (timestamp: number) => {
      ctx.clearRect(0, 0, width, height);

      // Render Deep Constellation Background
      ctx.strokeStyle = "rgba(212, 175, 55, 0.15)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      stars.forEach((s, idx) => {
        // Coherence slide toward heart targets
        s.x += (s.targetX - s.x) * 0.015;
        s.y += (s.targetY - s.y) * 0.015;

        s.twinkle += s.twinkleSpeed;
        const currentTwinkle = Math.abs(Math.sin(s.twinkle));

        // Draw twinkling node
        ctx.fillStyle = `rgba(255, 255, 240, ${0.3 + currentTwinkle * 0.7})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect vectors slightly to subsequent node
        if (idx > 0) {
          const prev = stars[idx - 1];
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(s.x, s.y);
        }
      });
      ctx.stroke();

      // Render and update floating lanterns
      lanterns.forEach((l) => {
        l.y -= l.speed;
        l.sway += l.swaySpeed;
        const swayOffset = Math.sin(l.sway) * 1.5;

        ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#D4AF37";
        ctx.globalAlpha = l.opacity;

        // Custom drawn cute paper lantern style
        ctx.fillStyle = "rgba(235, 170, 75, 0.85)";
        ctx.beginPath();
        ctx.arc(l.x + swayOffset, l.y, l.size, 0, Math.PI * 2);
        ctx.fill();

        // draw base fire block
        ctx.fillStyle = "rgba(255, 255, 220, 0.95)";
        ctx.beginPath();
        ctx.arc(l.x + swayOffset, l.y + l.size * 0.2, l.size * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // Reset if drifted fully off-top boundary
        if (l.y < -30) {
          l.y = height + 40;
          l.x = Math.random() * width;
        }
      });

      // Render and update popping fireworks
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const p = fireworks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          fireworks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Automatically trigger scheduled firework bursts
      if (timestamp - lastFireworkTime > 1900) {
        triggerFirework();
        lastFireworkTime = timestamp;
      }

      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);

    // Interactive clicking sparks a firework!
    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      triggerFirework(clickX, clickY);
    };
    canvas.addEventListener("click", handleCanvasClick);

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("click", handleCanvasClick);
      cancelAnimationFrame(animId);
    };
  }, [climaxPhase]);

  return (
    <section className="relative w-full min-h-screen py-24 flex flex-col justify-center items-center px-4 overflow-hidden bg-gradient-to-b from-[#090909] via-black to-[#050505]">
      
      {/* Absolute Firework canvas overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-auto z-0"
        title="Click anywhere to light a firework!"
      />

      <div className="max-w-5xl w-full flex flex-col items-center relative z-10 text-center">
        
        {/* Dynamic header badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-luxury-gold/20 rounded-full mb-10 backdrop-blur">
          <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse fill-rose-500" />
          <span className="text-[9px] font-sans tracking-[0.3em] font-medium uppercase text-luxury-silver">
            भव्य रौप्य महोत्सव सोहळा आणि कृतज्ञता
          </span>
        </div>

        {/* CLIMAX VIEWPORT FRAME CONTAINER */}
        <div className="relative w-full h-[520px] max-w-lg mb-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            
            {/* PHASE 1: PHOTO FLIGHT */}
            {climaxPhase === "flying" && (
              <motion.div
                key="phase-flying"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 flex flex-wrap justify-center items-center gap-8"
              >
                {photosArray.map((ph, idx) => {
                  // Mapped flight directions: Top left, top right, bottom left, bottom right
                  const startX = idx % 2 === 0 ? -250 : 250;
                  const startY = idx < 2 ? -250 : 250;

                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: startX, y: startY, rotate: (idx % 2 === 0 ? -15 : 15) }}
                      animate={{ opacity: 1, x: 0, y: 0, rotate: (idx % 2 === 0 ? 5 : -5) }}
                      transition={{ duration: 2.2, type: "spring", stiffness: 35 }}
                      className="w-40 h-40 p-2 bg-gradient-to-b from-[#2b2b2b] to-black border border-white/20 shadow-2xl rounded-xl overflow-hidden hover:scale-115 transition-transform duration-300"
                    >
                      <img
                        src={ph}
                        alt="Anniversary milestone flying element"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.src = `https://picsum.photos/seed/final${idx}/250/250`;
                        }}
                      />
                    </motion.div>
                  );
                })}
                <div className="absolute inset-x-0 bottom-4 text-center">
                  <p className="font-garamond italic text-lg text-[#E2C275] animate-pulse tracking-widest uppercase">
                    सोनेरी आठवणींचा आकाशात प्रवास...
                  </p>
                </div>
              </motion.div>
            )}

            {/* PHASE 2: ASSEMBLED INTO 25 ❤️ */}
            {climaxPhase === "assembled" && (
              <motion.div
                key="phase-assembled"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.15 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col justify-center items-center"
              >
                {/* Glowing Giant Heart constellation element */}
                <div className="relative w-72 h-72 border border-luxury-gold/25 rounded-full flex flex-col justify-center items-center p-4 bg-black/60 shadow-[0_0_50px_rgba(212,175,55,0.4)] backdrop-blur-sm">
                  
                  {/* Decorative orbital line */}
                  <div className="absolute inset-2 border border-dashed border-luxury-gold/15 rounded-full animate-spin-slow"></div>

                  <span className="font-serif-lux text-8xl font-bold bg-gradient-to-r from-luxury-silver via-white to-luxury-gold bg-clip-text text-transparent luxury-text-glow leading-none pr-1">
                    25
                  </span>
                  
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="text-rose-600 mt-2 filter drop-shadow-[0_0_10px_rgba(220,38,38,0.6)]"
                  >
                    <Heart className="w-16 h-16 fill-rose-600" />
                  </motion.div>

                  <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-silver mt-3">
                    सोनेरी 25 वर्षांचे अतूट नाते
                  </p>
                </div>
              </motion.div>
            )}

            {/* PHASE 3: MASTER CONSOLIDATED PORTRAIT */}
            {climaxPhase === "portrait" && (
              <motion.div
                key="phase-portrait"
                initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1.5, type: "spring", damping: 18 }}
                className="absolute inset-1 w-full max-w-sm"
              >
                <div className="relative p-4 bg-gradient-to-b from-[#262626] to-[#0d0d0d] border-2 border-luxury-silver shadow-[0_25px_60px_rgba(0,0,0,0.9)] rounded-3xl overflow-hidden group">
                  
                  {/* Glass wipe glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-2000 ease-out pointer-events-none z-10" />

                  {/* Corner metallic nodes */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-luxury-gold z-20" />
                  <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-luxury-gold z-20" />
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-luxury-gold z-20" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-luxury-gold z-20" />

                  <div className="relative h-[430px] rounded-2xl overflow-hidden border border-white/5 bg-[#121212]">
                    <img
                      src="/src/assets/images/family_portrait_1780126789939.png"
                      alt="Anniversary Grand Family Portrait"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none z-10" />

                    <div className="absolute bottom-5 inset-x-0 text-center px-4 z-20">
                      <span className="font-sans text-[10px] tracking-[0.35em] text-[#E2C275] uppercase block mb-1">
                        अतूट आणि आदर्श कुटुंब
                      </span>
                      <p className="font-serif-lux text-xl text-white font-medium">
                        सविता आणि राजाराम यांचा भव्य वारसा
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* FINAL HANDWRITTEN LETTER */}
        <motion.div
          ref={letterRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="glass-panel max-w-2xl w-full p-8 md:p-10 rounded-3xl border border-[#C0C0C0]/25 relative bg-black/80 shadow-2xl select-text text-left text-white"
        >
          {/* Internal ambient glowing hearts */}
          <div className="absolute top-6 right-8 text-white/20 animate-pulse">
            <Heart className="w-12 h-12 fill-white/5" />
          </div>

          <div className="space-y-6 relative z-10 font-garamond italic text-justify">
            
            <span className="font-sans text-[10px] tracking-[0.4em] text-[#E2C275] uppercase font-bold block mb-4">
              आदरयुक्त कृतज्ञता पत्र
            </span>
 
            <h4 className="font-serif-lux text-3xl text-white font-semibold tracking-wide not-italic">
              प्रिय आई आणि बाबा,
            </h4>
 
            <p className="text-xl leading-relaxed tracking-wide align-justify indent-6">
              आम्हाला खऱ्या प्रेमाचा, अमर्याद संयमाचा, अपार त्यागाचा आणि सुखी कुटुंबाचा खरा अर्थ शिकवल्याबद्दल मनापासून धन्यवाद. बदलत गेलेल्या 25 वर्षांच्या अनेक ऋतूंमध्येही तुमचे नाते आमच्यासाठी नेहमीच एक भक्कम आणि सुरक्षित छत्र ठरले आहे.
            </p>
 
            <p className="text-xl leading-relaxed tracking-wide align-justify indent-6">
              एका वास्तूला केवळ विटांचा नव्हे तर संस्कारांनी कसे घरपण दिले जाते आणि विश्वासाच्या बळावर सुखी कुटुंब कसे उभे केले जाते, हे तुम्ही प्रत्यक्ष जगून दाखवले आहे. तुमचा हा 25 वर्षांचा प्रवास आम्हा मुलांसाठी दररोज प्रेमाची आणि कर्तव्याची नवी प्रेरणा देतो.
            </p>
 
            <span className="font-serif-lux text-2xl text-white font-bold leading-normal block mt-8 not-italic">
              लग्नाच्या 25 व्या रौप्य महोत्सवाच्या खूप खूप शुभेच्छा! ❤️
            </span>
 
            <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <p className="text-xs font-sans uppercase tracking-[0.2em] text-luxury-dark-silver mb-1">
                  तुमची लाडकी मुले,
                </p>
                <div className="text-xl text-white font-semibold font-garamond">
                  अंजली आणि सोहम
                </div>
              </div>
              <div className="text-right flex items-center gap-1.5 text-xxs text-[#C0C0C0] font-sans tracking-[0.3em] uppercase animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-[#E2C275]" />
                अखंड सहवास सोहळा
              </div>
            </div>

          </div>
        </motion.div>

        {/* Small credit note to respect design */}
        <div className="mt-16 text-center text-xxs font-sans tracking-[0.4em] uppercase text-luxury-dark-silver/40">
          3 जून 2001 — 3 जून 2026 • अनंत प्रेमाने आणि कृतज्ञतेने सादर
        </div>

      </div>
    </section>
  );
}
