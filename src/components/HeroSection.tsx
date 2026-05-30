import { motion } from "motion/react";
import { Sparkles, Heart } from "lucide-react";

export default function HeroSection() {
  // Use the high fidelity generated portrait
  const coupleHeroImage = "/src/assets/images/anniversary_hero_1780126747048.png";

  return (
    <section className="relative w-full min-h-screen py-16 flex flex-col justify-center items-center px-4 overflow-hidden bg-[#050505]">
      {/* Decorative ambient glowing silver frosted spots */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[radial-gradient(circle_at_center,rgba(58,58,58,0.18)_0%,rgba(0,0,0,0)_70%)] rounded-full blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[10%] right-[10%] w-[40vw] h-[40vw] bg-[radial-gradient(circle_at_center,rgba(26,26,26,0.35)_0%,rgba(0,0,0,0)_70%)] rounded-full blur-[80px] pointer-events-none animate-pulse" />

      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16 relative z-10">
        
        {/* TEXT LOGIC COLLAPSIBLE SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left flex flex-col"
        >
          {/* Silver badge indicator */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-[#C0C0C0]/20 rounded-full w-max mx-auto lg:mx-0 mb-6 backdrop-blur">
            <Sparkles className="w-4 h-4 text-[#C0C0C0] animate-spin-slow" />
            <span className="text-xxs font-sans font-medium uppercase tracking-[0.3em] text-[#E0E0E0]">
              रौप्य महोत्सव कृतज्ञता • 9,131 आनंदाचे दिवस
            </span>
          </div>

          <h1 className="font-serif-lux text-4xl sm:text-5xl lg:text-6xl text-[#E0E0E0] font-semibold tracking-tight leading-tight mb-6 animate-pulse">
            लग्नाच्या 25 व्या <br />
            <span className="bg-gradient-to-r from-[#C0C0C0] via-white to-[#E5E4E2] bg-clip-text text-transparent silver-text-glow font-style-italic">
              रौप्य महोत्सवाच्या
            </span> <br />
            हार्दिक शुभेच्छा! आई आणि बाबा <Heart className="inline-block w-8 h-8 text-rose-600 animate-pulse ml-1" />
          </h1>

          <p className="font-garamond italic text-lg sm:text-xl text-[#C0C0C0] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            "25 वर्षांचे अतुट प्रेम, हास्य, त्याग, सोबत आणि गोड आठवणी. तुम्ही आम्हाला दाखवले आहे की खरे प्रेम केवळ स्वप्नांत नसते, तर ते प्रत्येक सरत्या वर्षागणिक अधिक घट्ट आणि बळकट होत जाते."
          </p>

          {/* Quick Stats Panel with Glassmorphism */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg mx-auto lg:mx-0">
            <div className="glass-panel p-3 rounded-lg text-center bg-white/5 border border-white/10">
              <div className="font-serif-lux text-lg text-white font-medium">25</div>
              <div className="text-[10px] text-luxury-dark-silver uppercase tracking-wider">वर्षे</div>
            </div>
            <div className="glass-panel p-3 rounded-lg text-center bg-white/5 border border-white/10">
              <div className="font-serif-lux text-lg text-[#C0C0C0] font-medium">300</div>
              <div className="text-[10px] text-luxury-dark-silver uppercase tracking-wider">महिने</div>
            </div>
            <div className="glass-panel p-3 rounded-lg text-center bg-white/5 border border-white/10">
              <div className="font-serif-lux text-lg text-white font-medium">9,131</div>
              <div className="text-[10px] text-luxury-dark-silver uppercase tracking-wider">दिवस</div>
            </div>
            <div className="glass-panel p-3 rounded-lg text-center bg-white/5 border border-white/10">
              <div className="font-serif-lux text-lg text-[#C0C0C0] font-medium">2,19,144</div>
              <div className="text-[10px] text-luxury-dark-silver uppercase tracking-wider">तास</div>
            </div>
          </div>
        </motion.div>

        {/* IMAGE FRAME PORTRAIT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex-1 flex justify-center items-center relative"
        >
          {/* Frosted frame wrapping the portrait as in the Design HTML */}
          <div className="relative group p-4 bg-gradient-to-b from-[#151515] to-[#050505] border border-[#C0C0C0]/25 shadow-[0_20px_50px_rgba(0,0,0,0.9)] rounded-2xl max-w-sm sm:max-w-md overflow-hidden">
            
            {/* Glossy lighting sweep overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-2000 ease-out pointer-events-none z-10"></div>
            
            {/* Elegant silver metallic corner flourishes */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-[#C0C0C0]/50 z-20"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-[#C0C0C0]/50 z-20"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-[#C0C0C0]/50 z-20"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-[#C0C0C0]/50 z-20"></div>

            {/* Inward border design element */}
            <div className="absolute inset-2 border border-[#C0C0C0]/15 rounded-xl pointer-events-none z-10"></div>

            {/* Portrait display */}
            <div className="relative w-full h-[450px] overflow-hidden rounded-lg bg-[#111]">
              <img
                src={coupleHeroImage}
                alt="Silver Jubilee Couple Portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Soft dark vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none z-10"></div>

              {/* Float-in labels on photo */}
              <div className="absolute bottom-5 inset-x-0 text-center px-4 z-20">
                <p className="font-garamond italic text-2xl text-white">
                  सविता आणि राजाराम
                </p>
                <p className="font-sans text-[10px] text-[#E2C275] tracking-[0.2rem] uppercase mt-0.5">
                  3 जून 2001 — 3 जून 2026
                </p>
              </div>
            </div>
          </div>

          {/* Floating Quote from Design HTML */}
          <div className="absolute -right-16 top-1/4 w-64 bg-black/45 backdrop-blur-xl border-l-2 border-[#C0C0C0]/50 p-6 z-30 rounded-r shadow-2xl hidden xl:block">
            <p className="text-[13px] leading-relaxed italic font-serif text-[#E0E0E0]">
              "25 वर्षे तर आमच्या जिव्हाळ्याच्या प्रवासाची सुरुवात आहे. एकत्र येऊन हा सुंदर संस्मरणीय संसार उभा केल्याबद्दल आभार."
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-widest text-[#E2C275]/50">— सविता आणि राजाराम</p>
          </div>

          {/* Floating Particles Effect from Design HTML */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-10 left-[-40px] w-2 h-2 bg-white/20 rounded-full blur-[1px] animate-pulse"></div>
            <div className="absolute bottom-20 right-[-30px] w-1.5 h-1.5 bg-[#C0C0C0]/30 rounded-full blur-[2px] animate-pulse"></div>
            <div className="absolute top-1/2 left-[-100px] w-1 h-1 bg-white/45 rounded-full"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
