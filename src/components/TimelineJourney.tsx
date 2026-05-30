import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useAnimation, Variant } from "motion/react";
import { TimelineItem } from "../types";
import { Calendar, Heart, Shield, Sparkles, Home, Milestone } from "lucide-react";

export default function TimelineJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // High quality curated memories timeline
  const timelineEvents: TimelineItem[] = [
    {
      id: "1",
      year: 2001,
      title: "पवित्र विवाह बंध",
      category: "विवाह",
      description: "तो पवित्र आणि सर्वात सुंदर दिवस जेव्हा सविता आणि राजारामांनी एकमेकांच्या हातात हात देऊन, नवीन संसाराचा आरंभ केला आणि जन्मोजन्मी सोबत राहण्याची वचनं दिली.",
      imageUrl: "/src/assets/images/wedding_vintage_1780126768129.png",
      quote: "दोन हृदय, एक ताल आणि आयुष्यभराच्या अनंत प्रवासाची गोड सुरुवात."
    },
    {
      id: "2",
      year: 2005,
      title: "पालकत्वाचे पहिले पाऊल",
      category: "आशीर्वाद",
      description: "त्यांच्या पहिल्या अपत्याचे - लाडक्या अंजलीचे घरात आगमन झाले आणि बाळाच्या रडण्याने-हसण्याने संसाराला एक नवा आनंद व पवित्र अर्थ मिळाला.",
      imageUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eb2?q=80&w=600&auto=format&fit=crop",
      quote: "अंजलीच्या छोट्या हातांनी जेव्हा तुमची बोटे धरली, तेव्हा प्रेमाला एक नवा आकार मिळाला."
    },
    {
      id: "3",
      year: 2010,
      title: "सुखी आणि पूर्ण परिवार",
      category: "पूर्णता",
      description: "लाडक्या सोहमच्या आगमनाने चार जणांचा सुखी संसार पूर्ण झाला. मुलांच्या दंग्याने, खेळण्यांनी आणि बहीण-भावाच्या नात्याने घर गोड किलबिलाटाने भरून गेले.",
      imageUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop",
      quote: "घराघरात आनंदाचे सूर उमटले आणि चौकोनी सुखी संसार पूर्ण झाला."
    },
    {
      id: "4",
      year: 2015,
      title: "स्वप्नातील हक्काचे घर",
      category: "यश",
      description: "रात्रंदिवस केलेले कठोर परिश्रम, सोसलेले अपार कष्ट आणि एक भक्कम निश्चय यातून त्यांनी एक सुंदर स्वप्नातील घर उभे केले, ज्याने आमच्या सुखी कुटुंबाला प्रेमळ छप्पर दिले.",
      imageUrl: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?q=80&w=600&auto=format&fit=crop",
      quote: "विटेवर वीट रचून तुम्ही आमचे हे सुंदर घर आणि समाधानी मंदिर तयार केले."
    },
    {
      id: "5",
      year: 2020,
      title: "अडचणींमधील भक्कम ढाल",
      category: "धैर्य",
      description: "जेव्हा जागतिक आव्हानांनी साऱ्या मानवतेला घेरले होते, तेव्हा तुमच्या प्रेमाची आणि विश्वासाची ढाल आमच्या पाठीशी होती. तुमच्यामुळे आम्ही घरात सुरक्षित व आनंदी राहिलो.",
      imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop",
      quote: "बाहेर कितीही मोठे वादळ असले, तरी तुमच्या पंखांखाली आमचे घर नेहमीच सुरक्षित राहिले."
    },
    {
      id: "6",
      year: 2026,
      title: "भव्य 25 वा रौप्य सोहळा",
      category: "अनंत प्रेम",
      description: "संयमाचे, आदराचे आणि निस्सीम सोबतीचे 25 सोनेरी वर्षे. 25 वर्षांच्या गोड आठवणी पाठीशी आणि समोर एक सुंदर भव्य भविष्यकाळ.",
      imageUrl: "/src/assets/images/journey_walk_1780126810636.png",
      quote: "ताऱ्यांच्या साक्षीने सजलेला हा 25 वर्षांचा समृद्ध सोहळा, जो खऱ्या निष्ठेची ग्वाही देतो."
    }
  ];

  // Helper icons representing milestones
  const getMilestoneIcon = (year: number) => {
    switch (year) {
      case 2001: return <Heart className="w-5 h-5 text-luxury-gold" />;
      case 2005: return <Calendar className="w-5 h-5 text-luxury-silver" />;
      case 2010: return <Sparkles className="w-5 h-5 text-luxury-gold" />;
      case 2015: return <Home className="w-5 h-5 text-luxury-silver" />;
      case 2020: return <Shield className="w-5 h-5 text-luxury-gold" />;
      default: return <Milestone className="w-5 h-5 text-luxury-silver" />;
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 bg-[#050505] px-4 overflow-hidden"
    >
      {/* Dynamic ambient radial lighting matching Frosted Glass shadow specs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-white/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#C0C0C0]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center mb-20 relative z-10">
        <span className="font-garamond italic text-xl text-[#C0C0C0] tracking-[0.2em] block mb-2">
          काळजी आणि प्रेमाची 25 वर्षे
        </span>
        <h2 className="font-serif-lux text-4xl md:text-5xl text-white font-medium tracking-wide">
          सुवर्ण आठवणींचा सुखद प्रवास
        </h2>
        <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Glow Timeline main path line with refined fine silver gradient */}
        <div className="absolute left-4 md:left-1/2 -translate-x-[1px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#C0C0C0]/60 via-white/40 to-[#C0C0C0]/60 shadow-[0_0_10px_rgba(192,192,192,0.2)]"></div>

        {/* Timeline Items loop */}
        <div className="space-y-24">
          {timelineEvents.map((event, index) => {
            const isEven = index % 2 === 0;

            return (
              <TimelineCard
                key={event.id}
                event={event}
                isEven={isEven}
                icon={getMilestoneIcon(event.year)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface TimelineCardProps {
  key?: string;
  event: TimelineItem;
  isEven: boolean;
  icon: React.ReactNode;
}

function TimelineCard({ event, isEven, icon }: TimelineCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D rotation coordinates on hover
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [reflection, setReflection] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Track mouse coordinates inside the element
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Compute coordinate deflections from center (range -10 to +10 deg)
    const rotateY = ((mouseX / width) - 0.5) * 12;
    const rotateX = (((mouseY / height) - 0.5) * -12);

    setCoords({ rotateX, rotateY, scale: 1.02 });

    // Light reflection position sweep
    setReflection({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100
    });
  };

  const handleMouseLeave = () => {
    setCoords({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full flex flex-col md:flex-row items-stretch ${
        isEven ? "md:flex-row-reverse" : ""
      } md:justify-between`}
      style={{
        perspective: 1000,
      }}
    >
      {/* Background Giant Ghost Year numbers representing depth */}
      <div
        className={`absolute hidden md:block text-[15rem] font-bold font-serif-lux opacity-[0.03] select-none pointer-events-none -z-10 ${
          isEven ? "left-12 -top-16" : "right-12 -top-16"
        }`}
        style={{
          transform: `translateY(${-coords.rotateY * 1.5}px)`,
        }}
      >
        {event.year}
      </div>

      {/* Timeline core connector dot icon */}
      <div className="absolute left-4 md:left-1/2 -translate-x-[11px] top-6 w-6 h-6 rounded-full bg-black border border-[#C0C0C0] shadow-lg flex items-center justify-center z-20">
        <div className="w-2.5 h-2.5 rounded-full bg-[#C0C0C0] animate-ping absolute"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-[#C0C0C0] z-10"></div>
      </div>

      {/* Actual Content card side */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0, y: 50, scale: 0.95 },
          visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } } as Variant
        }}
        className="w-full md:w-[45%] pl-10 md:pl-0 flex flex-col cursor-grab active:cursor-grabbing"
      >
        <div
          className="glass-panel p-5 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden transition-all duration-300 flex flex-col"
          style={{
            transform: `rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) scale(${coords.scale})`,
            boxShadow: coords.scale > 1 
              ? `0 25px 60px -15px rgba(212,175,55,0.15)` 
              : `0 15px 40px -20px rgba(0,0,0,0.85)`
          }}
        >
          {/* Glass sweep glare overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none opacity-0 transition-opacity duration-300"
            style={{
              opacity: coords.scale > 1 ? 1 : 0,
              background: `radial-gradient(circle at ${reflection.x}% ${reflection.y}%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 60%)`
            }}
          />

          {/* Luxury top detail: Event Category & Year */}
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#C0C0C0] font-medium uppercase px-2 py-0.5 bg-white/5 border border-[#C0C0C0]/20 rounded">
              {event.category}
            </span>
            <div className="flex items-center gap-1.5 text-white">
              {icon}
              <span className="font-serif-lux font-semibold tracking-wider text-lg">
                {event.year}
              </span>
            </div>
          </div>

          {/* Photo Showcase Area */}
          <div className="relative w-full h-52 mb-4 rounded-xl overflow-hidden group/img border border-white/10 shadow-inner bg-[#121212]">
            {/* Smooth liquid lighting mask effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-black/30 pointer-events-none z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-luxury-silver/10 to-transparent -translate-x-full group-hover/img:translate-x-full transition-transform duration-1000 ease-out pointer-events-none z-20"></div>

            <img
              src={event.imageUrl}
              alt={event.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500 ease-out"
              onError={(e) => {
                // Generous premium fallback gradient in case Unsplash suffers delays
                e.currentTarget.src = `https://picsum.photos/seed/${event.year}/600/400?blur=1`;
              }}
            />
          </div>

          {/* Event Content titles */}
          <h3 className="font-serif-lux text-xl text-luxury-ivory tracking-wide font-medium mb-2 group-hover:text-luxury-gold transition-colors duration-300 mb-2">
            {event.title}
          </h3>

          <p className="font-sans text-xs text-luxury-dark-silver leading-relaxed mb-4 flex-grow">
            {event.description}
          </p>

          <div className="w-full border-t border-white/5 pt-3 mt-auto">
            <p className="font-garamond italic text-xs text-luxury-champagne/90 leading-relaxed pl-3.5 border-l border-luxury-gold">
              "{event.quote}"
            </p>
          </div>
        </div>
      </motion.div>

      {/* Blank space to shift blocks nicely sideways on wide screens */}
      <div className="hidden md:block w-[45%]" />
    </div>
  );
}
