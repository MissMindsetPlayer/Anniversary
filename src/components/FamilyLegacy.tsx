import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FamilyMember } from "../types";
import { Sparkles, Trophy, Users, Heart, GraduationCap, Code, ShieldCheck, X } from "lucide-react";

export default function FamilyLegacy() {
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);

  // Custom family profiles with heartfelt milestone tributes
  const familyMembers: FamilyMember[] = [
    {
      id: "father",
      name: "राजाराम",
      role: "वडील (कुटुंबप्रमुख)",
      bio: "राजाराम हे एका शांत आणि भक्कम पर्वतासारखे आहेत, ज्यांच्या छायेत आमचे कुटुंब बहरले. एक महत्त्वाकांक्षी तरुण म्हणून सुरुवात करण्यापासून ते संसाराची व व्यवसायाची 25 वर्षे अत्यंत सचोटीनं, धीराने व यशाने पार पाडण्यापर्यंत, ते नेहमीच आमचे रक्षणकर्ते आणि आधारस्तंभ राहिले आहेत. 'माझ्या पत्नीच्या साथीने मला पूर्णत्व दिले आणि माझ्या मुलांचे हसू हाच माझा रोजचा विजय आहे.'",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
      generation: 1
    },
    {
      id: "mother",
      name: "सविता",
      role: "आई (कुटुंबस्वामिनी)",
      bio: "सविता या आमच्या घराला प्रेमाने आणि मायेने एकत्र ठेवणारी ऊबदार ज्योत आहेत. घरातल्या प्रत्येकाच्या आरोग्याचा, सुखाचा विचार करून त्यांनी नोकरी, गृहव्यवस्थापन आणि मुलांचे संस्कार अत्यंत उत्कृष्टपणे सांभाळले. 'राजाराम सोबतचे माझे 25 वर्षांचे सोनेरी नाते हा माझा सर्वात मौल्यवान जिव्हाळा आहे, आणि आमची मुले हाच आमचा खरा वारसा आहे.'",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
      generation: 1
    },
    {
      id: "daughter",
      name: "अंजली",
      role: "मोठी मुलगी",
      bio: "अंजली ही सविता आणि राजाराम यांच्या प्रेमाची पहिली निशाणी असून, सध्या ती वैद्यकीय क्षेत्रात (एम.बी.बी.एस.) आपले शिक्षण घेत आहे. आई-वडिलांच्या प्रेमळ संस्कारांमुळे ती रुग्णसेवा आणि आरोग्यासाठी आपले योगदान देत आहे. 'तुमच्या प्रेमळ छत्रछायेखाली वाढल्यामुळे मला खऱ्या प्रेमाची आणि संघर्षाची व्याख्या कळाली. तुम्ही माझे आदर्श आहात.'",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
      generation: 2
    },
    {
      id: "son",
      name: "सोहम",
      role: "लहान मुलगा",
      bio: "सोहम या सुखी कुटुंबाचा सर्वात लहान व महत्त्वपूर्ण दुवा असून, तो एक हुशार सॉफ्टवेअर इंजिनिअर आहे. तो सतत नवनवीन तंत्रज्ञानाचा अभ्यास करून डिजिटल विश्वात स्वतःचे स्थान निर्माण करत आहे. 'बाबांनी मला शिस्त आणि तर्कशास्त्र शिकवले, तर आईने मला संवेदनशीलता आणि जिद्द दिली. जगातील सर्वात भारी आई-बाबांना रौप्य महोत्सवाच्या खूप खूप शुभेच्छा!'",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
      generation: 2
    }
  ];

  // Map icon decorations according to their roles
  const getRoleIcon = (roleId: string) => {
    switch (roleId) {
      case "father": return <ShieldCheck className="w-5 h-5 text-luxury-gold" />;
      case "mother": return <Users className="w-5 h-5 text-rose-500" />;
      case "daughter": return <GraduationCap className="w-5 h-5 text-luxury-silver" />;
      default: return <Code className="w-5 h-5 text-luxury-gold animate-pulse" />;
    }
  };

  return (
    <section className="relative w-full py-24 bg-[#050505] px-4 overflow-hidden">
      {/* Background Star Ambient layer matching Frosted Glass specs */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(58,58,58,0.06)_0%,rgba(0,0,0,0)_80%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center mb-16 relative z-10 font-marathi">
        <span className="font-garamond italic text-xl text-[#C0C0C0] tracking-[0.2em] block mb-2">
          आदर आणि संस्कारांचा विस्तार
        </span>
        <h2 className="font-serif-lux text-3xl md:text-5xl text-white font-medium tracking-wide">
          आमचा बहरलेला फॅमिली ट्री
        </h2>
        <p className="text-xxs font-sans text-[#E0E0E0] uppercase tracking-[0.3em] mt-2 max-w-md mx-auto">
          कुटुंबाच्या सुंदर सदस्यांवर क्लिक करून राजाराम आणि सविता यांच्याबद्दलची कृतज्ञता वाचा
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10"
      >
        
        {/* INTERACTIVE VECTOR SECTIONS DRAWING (Left/Top side) */}
        <div className="flex-1 w-full flex justify-center items-center relative h-[360px] md:h-[420px] bg-black/40 border border-white/10 rounded-3xl p-4 shadow-2xl overflow-hidden backdrop-blur-md">
          
          {/* Shimmering forest lights */}
          <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-white/5 via-transparent to-transparent pointer-events-none" />

          {/* SVG Animated growing tree frame */}
          <svg viewBox="0 0 400 400" className="w-full h-full max-w-[360px] relative z-0">
            {/* Roots coming out */}
            <motion.path
              d="M 200 370 Q 185 390, 160 395 M 200 370 Q 215 390, 240 395"
              fill="none"
              stroke="#C0C0C0"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0.2 }}
              whileInView={{ pathLength: 1, opacity: 0.6 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
            />

            {/* Core Trunk */}
            <motion.path
              d="M 200 370 L 200 240"
              fill="none"
              stroke="#C0C0C0"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />

            {/* Left Parents Branch */}
            <motion.path
              d="M 200 280 C 140 260, 110 200, 100 150"
              fill="none"
              stroke="#C0C0C0"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1.5 }}
            />

            {/* Right Children Branch */}
            <motion.path
              d="M 200 260 C 260 240, 290 180, 300 130"
              fill="none"
              stroke="#C0C0C0"
              strokeWidth="4.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 1.5 }}
            />

            {/* Branch offshoots connecting elder and younger parts */}
            <motion.path
              d="M 120 185 C 80 180, 60 150, 50 120"
              fill="none"
              stroke="#C0C0C0"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 1 }}
            />
            <motion.path
              d="M 280 160 C 320 150, 340 120, 350 90"
              fill="none"
              stroke="#C0C0C0"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4, duration: 1 }}
            />
          </svg>

          {/* DYNAMIC CLICKABLE NODES REPRESENTING MEMORIES FRUITS */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            {/* Father Anchor Spot (Upper Left) */}
            <div className="absolute left-[13%] top-[24%]">
              <NodeBubble
                member={familyMembers[0]}
                onClick={() => setSelectedMember(familyMembers[0])}
                icon={getRoleIcon("father")}
              />
            </div>

            {/* Mother Anchor Spot (Center Left Upper) */}
            <div className="absolute left-[36%] top-[12%]">
              <NodeBubble
                member={familyMembers[1]}
                onClick={() => setSelectedMember(familyMembers[1])}
                icon={getRoleIcon("mother")}
              />
            </div>

            {/* Daughter Anchor Spot (Center Right Upper) */}
            <div className="absolute right-[33%] top-[18%]">
              <NodeBubble
                member={familyMembers[2]}
                onClick={() => setSelectedMember(familyMembers[2])}
                icon={getRoleIcon("daughter")}
              />
            </div>

            {/* Son Anchor Spot (Far Right Lower) */}
            <div className="absolute right-[12%] top-[34%]">
              <NodeBubble
                member={familyMembers[3]}
                onClick={() => setSelectedMember(familyMembers[3])}
                icon={getRoleIcon("son")}
              />
            </div>
          </div>

          <div className="absolute top-4 left-6 text-xxs font-sans text-[#C0C0C0] uppercase tracking-wider">
            राजाराम आणि सविता यांच्या सुखी कुटुंबाचा आलेख
          </div>
          <div className="absolute bottom-4 right-6 flex items-center gap-1.5 text-xxs text-[#E2C275] font-light animate-pulse font-garamond italic tracking-widest">
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
            येथे एक सुंदर वटवृक्ष बहरला
          </div>
        </div>

        {/* DETAILS/BIOGRAPHIES SIDE OVERVIEW (Right/Bottom side) */}
        <div className="flex-1 w-full flex flex-col justify-center">
          <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5 relative bg-charcoal/60 hover:border-luxury-gold/20 transition-all duration-300">
            
            {/* Silver trophy outline decorative */}
            <div className="absolute top-6 right-6 text-luxury-silver/20">
              <Trophy className="w-14 h-14" />
            </div>

            <span className="font-garamond italic text-base text-[#E2C275] block mb-1">
              25 वर्षांचा सोनेरी इतिहास
            </span>
            <h3 className="font-serif-lux text-2xl text-luxury-ivory font-semibold mb-4">
              घराला घरपण देणारा प्रवास
            </h3>
            <p className="font-sans text-xs text-luxury-dark-silver leading-relaxed mb-6">
              सविता आणि राजाराम यांनी केवळ एकत्र 25 वर्षे काढली नाहीत, तर प्रेमाने आणि समरसतेने एक आदर्श आणि संस्मरणीय संसार उभा केला. त्यांनी आपल्या मुलांचे उत्कृष्ट संगोपन केले, हक्काचे हसते-खेळते घर बनवले आणि घरातील प्रत्येक कोपरा पावित्र्याने भरून काढला.
            </p>

            {/* Highlighted Family Collage link */}
            <div className="relative rounded-2xl overflow-hidden h-40 border border-[#E5E4E2]/25 shadow-xl group">
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300 z-10" />
              <img
                src="/src/assets/images/family_portrait_1780126789939.png"
                alt="Consolidated Family portrait background"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 z-20">
                <p className="font-serif-lux text-sm text-white font-medium">एकत्रित सुखी परिवार</p>
                <p className="font-sans text-[9px] text-[#E2C275] tracking-widest uppercase mt-0.5">राजाराम, सविता, अंजली आणि सोहम</p>
              </div>
            </div>
          </div>
        </div>

      </motion.div>

      {/* NODE PROFILE REVEAL POP-OVER MODAL MODULAR RENDER */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="glass-panel max-w-lg w-full relative rounded-2xl border border-[#C0C0C0]/20 p-6 md:p-8 text-white overflow-hidden shadow-[0_12px_45px_rgba(0,0,0,0.9)]"
            >
              {/* Closing Trigger button */}
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-[#C0C0C0] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Layout Content block */}
              <div className="flex flex-col items-center text-center mt-4">
                
                {/* Node Portrait avatar */}
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#C0C0C0] via-white to-[#8A8D96] mb-4 overflow-hidden shadow-xl">
                  <div className="w-full h-full rounded-full overflow-hidden bg-black">
                    <img
                      src={selectedMember.imageUrl}
                      alt={selectedMember.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale-[20%]"
                      onError={(e) => {
                        e.currentTarget.src = `https://picsum.photos/seed/${selectedMember.id}/200/200?blur=1`;
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 mb-1 text-[#C0C0C0]">
                  {getRoleIcon(selectedMember.id)}
                  <span className="font-serif-lux text-2xl font-semibold tracking-wide silver-text-glow">
                    {selectedMember.name}
                  </span>
                </div>

                <span className="font-sans text-[10px] tracking-[0.25em] text-[#C0C0C0] uppercase font-semibold mb-6">
                  {selectedMember.role}
                </span>

                <div className="w-full border-t border-white/10 pt-4">
                  <p className="font-sans text-xs text-luxury-dark-silver leading-relaxed align-justify font-light mb-6">
                    {selectedMember.bio}
                  </p>
                </div>

                {/* Footnote accent */}
                <div className="flex items-center gap-1 text-xxs font-garamond italic text-[#C0C0C0] tracking-widest animate-pulse">
                  <Sparkles className="w-3.5 h-3.5 text-[#C0C0C0]" />
                  "हा नात्याचा अखंड रेशमी बंध"
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

interface NodeBubbleProps {
  member: FamilyMember;
  onClick: () => void;
  icon: React.ReactNode;
}

function NodeBubble({ member, onClick, icon }: NodeBubbleProps) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center bg-transparent border-0 outline-none cursor-pointer focus:outline-none"
    >
      {/* Circle Photo node */}
      <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full p-0.5 bg-luxury-gold/35 group-hover:bg-luxury-gold group-hover:scale-110 transition-all duration-300 shadow-xl flex items-center justify-center">
        
        {/* Glow pulsing ring around */}
        <div className="absolute inset-0 rounded-full bg-luxury-gold/5 scale-100 group-hover:scale-130 group-hover:opacity-0 transition-all duration-700 pointer-events-none" />

        <div className="w-full h-full rounded-full overflow-hidden bg-charcoal">
          <img
            src={member.imageUrl}
            alt={member.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-300 group-hover:opacity-80"
            onError={(e) => {
              e.currentTarget.src = `https://picsum.photos/seed/${member.id}/150/150`;
            }}
          />
        </div>

        {/* Small role symbol attached to bottom right segment */}
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-black border border-luxury-gold/60 flex items-center justify-center shadow-md">
          {icon}
        </div>
      </div>

      {/* Label under segment */}
      <span className="font-serif-lux text-xs text-luxury-silver mt-1.5 tracking-wider font-medium group-hover:text-luxury-gold transition-colors duration-300">
        {member.name}
      </span>
    </button>
  );
}
