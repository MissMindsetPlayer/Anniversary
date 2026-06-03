import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { getImageForContent } from "../utils/imageMapper";
import OptimizedImage from "./OptimizedImage";

interface GalleryItem {
  src: string;
  title: string;
  category: "couple" | "family" | "moments";
  description: string;
}

export default function GallerySection() {
  const [filter, setFilter] = useState<"all" | "couple" | "family" | "moments">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      src: getImageForContent("hero"),
      title: "रौप्य सोहळा मुखपृष्ठ",
      category: "couple",
      description: "२५ व्या रौप्य महोत्सवाचे मुख्य छायाचित्र"
    },
    {
      src: getImageForContent("wedding"),
      title: "पवित्र विवाह सोहळा",
      category: "moments",
      description: "३ जून २००१ चा तो अविस्मरणीय सोनेरी दिवस"
    },
    {
      src: getImageForContent("babyshower"),
      title: "डोहाळे जेवण सोहळा",
      category: "moments",
      description: "नवीन जीवाच्या आगमनाची गोड चाहुल"
    },
    {
      src: getImageForContent("journey_jammu"),
      title: "जम्मू प्रवास",
      category: "moments",
      description: "काश्मीर खोऱ्यातील सुंदर जुन्या आठवणी"
    },
    {
      src: getImageForContent("family"),
      title: "सुखी चौकोनी संसार",
      category: "family",
      description: "आई, बाबा, ऋतुजा आणि सानिका यांचा प्रेमळ बंध"
    },
    {
      src: getImageForContent("family_photo"),
      title: "समारंभातील आनंद",
      category: "family",
      description: "सोहळ्यात सजलेला आमचा गोड परिवार"
    },
    {
      src: getImageForContent("family_photo2"),
      title: "घरातील सुखद दुपार",
      category: "family",
      description: "हक्काच्या घरात एकत्र घालवलेले सुंदर क्षण"
    },
    {
      src: getImageForContent("whole_family"),
      title: "एकत्रित महापरिवार",
      category: "family",
      description: "नातेवाईक आणि आप्तांचा भव्य स्नेहमेळा"
    },
    {
      src: getImageForContent("jivhala"),
      title: "जिव्हाळा स्नेह",
      category: "family",
      description: "घरातील प्रत्येक सदस्याचा अतूट जिव्हाळा"
    },
    {
      src: getImageForContent("couple_daily"),
      title: "एकत्र चहाचे क्षण",
      category: "couple",
      description: "संसारातील रोजचा आनंद आणि सुखद सहवास"
    },
    {
      src: getImageForContent("celebration_papa"),
      title: "वाढदिवस सोहळा",
      category: "moments",
      description: "बाबांच्या केक कापण्याचा आनंदी क्षण"
    },
    {
      src: getImageForContent("couple_home"),
      title: "खिडकीपाशी गुजगोष्टी",
      category: "couple",
      description: "घरी घालवलेले निवांत आणि आत्मीय क्षण"
    },
    {
      src: getImageForContent("couple_garden"),
      title: "बागेतील सुखद क्षण",
      category: "couple",
      description: "निसर्गाच्या सानिध्यात निवांत सहवास"
    },
    {
      src: getImageForContent("couple_mountains"),
      title: "डोंगरावरील सफर",
      category: "moments",
      description: "प्रवासातील रोमांचक आणि गोड क्षण"
    },
    {
      src: getImageForContent("couple_river"),
      title: "नदीकाठचा प्रवास (२०१६)",
      category: "moments",
      description: "नदीच्या खडकाळ पात्रातील सुंदर आठवण"
    },
    {
      src: getImageForContent("couple_flower"),
      title: "अनोखी भेट",
      category: "couple",
      description: "प्रेमाचे फूल देऊन व्यक्त केलेले प्रेम"
    },
    {
      src: getImageForContent("couple_portrait1"),
      title: "औपचारिक सुंदर जोडपे",
      category: "couple",
      description: "आई आणि बाबांचा एक देखणा आणि राजेशाही फोटो"
    },
    {
      src: getImageForContent("couple_portrait2"),
      title: "गुलाबी साडीतील साद",
      category: "couple",
      description: "पारंपारिक पेहरावातील सुंदर आठवण"
    }
  ];

  // Filter items based on current active filter
  const filteredItems = galleryItems.filter(
    (item) => filter === "all" || item.category === filter
  );

  // Handle keyboard events for Lightbox navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "Escape") {
        setLightboxIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  const handleNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  };

  return (
    <section className="relative w-full py-24 bg-[#050505] px-4 overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(58,58,58,0.06)_0%,rgba(0,0,0,0)_80%)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto text-center mb-16 relative z-10 font-marathi">
        <div className="flex items-center justify-center gap-2 text-[#C0C0C0] mb-2 animate-pulse">
          <Camera className="w-5 h-5 text-luxury-gold" />
          <span className="font-garamond italic text-lg tracking-[0.25em]">स्मृती गॅलरी</span>
        </div>
        <h2 className="font-serif-lux text-3xl md:text-5xl text-white font-medium tracking-wide">
          आठवणींचे सुवर्ण दालन
        </h2>
        <p className="text-xxs font-sans text-[#E0E0E0] uppercase tracking-[0.3em] mt-2 max-w-md mx-auto">
          २५ वर्षांच्या सहप्रवासातील सर्व सुंदर आणि मौल्यवान छायाचित्रे
        </p>
      </div>

      {/* FILTER BUTTONS TABS */}
      <div className="flex flex-wrap justify-center items-center gap-3 mb-12 relative z-10 font-marathi">
        {[
          { id: "all", label: "सर्व छायाचित्रे" },
          { id: "couple", label: "आई आणि बाबा" },
          { id: "family", label: "सुखी कुटुंब" },
          { id: "moments", label: "विशेष क्षण" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setFilter(tab.id as any);
              setLightboxIndex(null);
            }}
            className={`px-5 py-2 text-xs rounded-full border transition-all duration-300 cursor-pointer ${
              filter === tab.id
                ? "bg-gradient-to-r from-luxury-silver to-luxury-gold border-white text-black font-semibold shadow-lg shadow-luxury-gold/10"
                : "bg-white/5 border-white/10 hover:border-white/35 hover:bg-white/10 text-[#C0C0C0] hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PHOTO GRID MASONRY/FLEX LAYOUT */}
      <motion.div
        layout
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 relative z-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={item.src}
              onClick={() => setLightboxIndex(idx)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-charcoal/40 p-2 shadow-2xl backdrop-blur-xs transition-all duration-300 hover:border-luxury-gold/30 hover:shadow-luxury-gold/5"
            >
              <div className="relative h-60 w-full overflow-hidden rounded-xl bg-[#111]">
                {/* Silver corner lines */}
                <div className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-white/30 group-hover:border-luxury-gold transition-colors duration-300 z-10" />
                <div className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-white/30 group-hover:border-luxury-gold transition-colors duration-300 z-10" />
                <div className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-white/30 group-hover:border-luxury-gold transition-colors duration-300 z-10" />
                <div className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-white/30 group-hover:border-luxury-gold transition-colors duration-300 z-10" />

                <OptimizedImage
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                />
                
                {/* Dark overlay with fade-in details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-10">
                  <span className="text-[10px] font-sans text-luxury-gold font-bold tracking-widest uppercase mb-1">
                    {item.category === "couple" ? "आई आणि बाबा" : item.category === "family" ? "सुखी कुटुंब" : "विशेष क्षण"}
                  </span>
                  <h4 className="font-serif-lux text-sm text-white font-medium mb-1">
                    {item.title}
                  </h4>
                  <p className="font-sans text-[10px] text-luxury-dark-silver line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* LUXURIOUS LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[99999] flex flex-col justify-between p-4"
          >
            {/* Top Bar controls */}
            <div className="flex justify-between items-center w-full max-w-6xl mx-auto py-2 z-10 text-white font-marathi">
              <div className="flex flex-col">
                <span className="text-xxs tracking-widest text-[#C0C0C0] font-sans uppercase">
                  आठवणींचे दालन ({lightboxIndex + 1} / {filteredItems.length})
                </span>
                <span className="font-serif-lux text-lg text-luxury-ivory font-semibold mt-0.5">
                  {filteredItems[lightboxIndex].title}
                </span>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-[#C0C0C0] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Visual Carousel area */}
            <div className="flex-grow flex items-center justify-between w-full max-w-6xl mx-auto gap-4 relative">
              {/* Left Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-2 md:left-4 w-12 h-12 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 hover:border-white/30 flex items-center justify-center text-white transition-all z-20 cursor-pointer shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Central high resolution photo display */}
              <div className="w-full h-[60vh] md:h-[70vh] flex items-center justify-center select-none overflow-hidden relative p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="max-h-full max-w-full flex items-center justify-center"
                  >
                    <img
                      src={filteredItems[lightboxIndex].src}
                      alt={filteredItems[lightboxIndex].title}
                      referrerPolicy="no-referrer"
                      className="max-h-[60vh] md:max-h-[70vh] max-w-full object-contain rounded-lg shadow-2xl border border-white/5"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-2 md:right-4 w-12 h-12 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 hover:border-white/30 flex items-center justify-center text-white transition-all z-20 cursor-pointer shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom details / captions block */}
            <div className="w-full max-w-xl mx-auto text-center py-4 z-10 font-marathi">
              <p className="font-garamond italic text-sm md:text-base text-luxury-champagne leading-relaxed">
                "{filteredItems[lightboxIndex].description}"
              </p>
              <div className="flex items-center justify-center gap-1.5 text-xxs text-luxury-silver font-sans tracking-[0.25em] uppercase mt-3.5 animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
                रौप्य सोहळा २०२६
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
