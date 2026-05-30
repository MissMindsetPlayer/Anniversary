import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, ChevronLeft, ChevronRight, Flower, Heart, Sparkles } from "lucide-react";
import { MemoryBookPage } from "../types";

export default function MemoryBook() {
  const [currentPage, setCurrentPage] = useState(0);

  // Curated elegant physical vintage ledger scrapbook sheets
  const pages: MemoryBookPage[] = [
    {
      pageNumber: 1,
      title: "पान 1: संसाराची गोड सुरुवात",
      date: "3 जून 2001",
      note: "या प्रवासाची सुरुवात एका साध्या हसण्याने झाली आणि मग पवित्र साक्षीने आम्ही विवाहबंधनात अडकलो. सुरुवातीला आमच्याकडे फक्त सुंदर स्वप्ने होती. भाड्याच्या घरात चटईवर काढलेले ते सुरुवातीचे दिवस, रिकाम्या हातांनी आणि खिशात पैशांशिवाय पण एकमेकांच्या हातात हात देऊन केलेला प्रवास. आमच्या मनात एकच विश्वास होता - जोपर्यंत आपण सोबत आहोत, तोपर्यंत कोणतीही अडचण आपल्याला अडवू शकणार नाही. आणि आज वळून पाहताना तो खडतर पण तितकाच सुंदर संसार किती बहरला आहे...",
      stamp: "ईश्वरी वरदान",
      imageUrl: "/src/assets/images/wedding_vintage_1780126768129.png",
      angle: -2
    },
    {
      pageNumber: 2,
      title: "पान 2: अपार परिश्रम आणि त्याग",
      date: "कठोर संघर्षाची वर्षे",
      note: "खरे प्रेम केवळ सुखाच्या क्षणात तावून सुलाखून निघत नाही. जेव्हा राजाराम अत्यंत संघर्षाच्या काळात काम करत होते, आणि सविता त्यांच्या मागे खंबीरपणे उभ्या राहून मध्यरात्री चहा बनवून, मुलांना सांभाळून, संपूर्ण घरावर प्रेमाची सावली धरून ठेवत असत, तेव्हा हे प्रेम बहरले. आमचे कपडे अगदी साधे होते, पण आमचे मन संयमाने आणि जिव्हाळ्याने भरलेले होते. साठवलेला प्रत्येक कणाकण मुलांच्या उद्याच्या उज्ज्वल भविष्याची पायाभरणी होती. प्रत्येक पुसलेला डोळा आमच्या अतुट आणि मुक वचनबद्धतेची स्वाक्षरी होता.",
      stamp: "त्याग आणि सन्मान",
      imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600&auto=format&fit=crop",
      angle: 1.5
    },
    {
      pageNumber: 3,
      title: "पान 3: सोन्यासारखा रौप्य सोहळा",
      date: "रौप्य काळ - 2026",
      note: "आज आम्ही एका सुंदर मखमली फुलांच्या वाटेवरून चालत आहोत, जिथे लावलेली रोपे आता विशाल वटवृक्ष बनली आहेत. रात्रीच्या जाग्रणांची जागा आता एकत्र चहा पिण्याच्या सोनेरी सकाळने घेतली आहे. डोळ्यांच्या कडांवर आलेल्या सुरकुत्या हे केवळ हसण्याचे बुकमार्क आहेत, जे आमच्या 25 वर्षांच्या अतूट विश्वासाच्या आणि संसाराच्या अध्यायाची साक्ष देतात. दोन मनं, एक प्रवास जो प्रत्येक उगवत्या दिवसासोबत अधिक तरुण होतो...",
      stamp: "25 वा रौप्य सोहळा",
      imageUrl: "/src/assets/images/journey_walk_1780126810636.png",
      angle: -1
    }
  ];

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const activePage = pages[currentPage];

  return (
    <section className="relative w-full py-24 bg-[#050505] flex flex-col justify-center items-center px-4 overflow-hidden">
      
      {/* Dynamic silver radial backdrops matching Frosted Glass shadow specs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(58,58,58,0.15)_0%,rgba(0,0,0,0)_70%)] rounded-full filter blur-[120px] pointer-events-none" />

      {/* Title */}
      <div className="max-w-3xl text-center mb-16 relative z-10 font-marathi">
        <div className="flex items-center justify-center gap-2 text-[#E2C275] animate-pulse mb-2">
          <BookOpen className="w-5 h-5" />
          <span className="font-garamond italic text-lg tracking-[0.25em]">खाजगी रोजनिशी</span>
        </div>
        <h2 className="font-serif-lux text-3xl md:text-5xl text-luxury-ivory font-medium tracking-wide">
          संस्मरणीय आठवणींचे पुस्तक
        </h2>
        <p className="text-xxs font-sans text-luxury-dark-silver uppercase tracking-[0.3em] mt-2">
          हस्ताक्षरातील या सोनेरी आठवणी वाचण्यासाठी पाने पलटा
        </p>
      </div>

      {/* Main physical binder book element with elegant scroll reveal */}
      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative max-w-4xl w-full flex flex-col items-center"
      >
        
        {/* Book shadow & leather margins backing */}
        <div className="relative w-full max-w-3xl h-[600px] md:h-[480px] bg-gradient-to-b from-[#1b1916] to-[#0d0d0c] rounded-3xl p-4 shadow-[0_30px_70px_rgba(0,0,0,0.9)] border border-luxury-bronze/30">
          
          {/* Internal Pages Slider */}
          <div className="relative w-full h-full bg-[#fdfaf2] rounded-2xl overflow-hidden border border-[#eae2cf] flex flex-col md:flex-row text-[#3d362d] relative shadow-[inset_0_0_40px_rgba(150,120,80,0.15)]">
            
            {/* Scrapbook Left side hinge or steel spiral binder rings */}
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 inset-y-0 w-8 flex-col justify-around py-6 z-30 pointer-events-none">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="w-12 h-4 rounded-full bg-gradient-to-r from-[#4a4a4a] via-[#c0c0c0] to-[#595959] border border-[#2b2b2b] -translate-x-[12px] shadow-md relative">
                  {/* binder shadows */}
                  <div className="absolute inset-x-1 top-0.5 h-1 bg-white/20 rounded-full" />
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 80, rotate: activePage.angle * 1.5 }}
                animate={{ opacity: 1, x: 0, rotate: activePage.angle }}
                exit={{ opacity: 0, x: -80, rotate: -activePage.angle * 1.5 }}
                transition={{ duration: 0.65, ease: "easeInOut" }}
                className="w-full h-full flex flex-col md:flex-row"
              >
                {/* PHOTO CONTAINER SIDE */}
                <div className="flex-1 p-6 flex flex-col justify-center items-center relative border-b md:border-b-0 md:border-r border-[#eddcc1]">
                  
                  {/* Scotch adhesive tape stickers styled at corners */}
                  <div className="absolute top-4 left-6 w-16 h-6 bg-yellow-100/40 border border-yellow-200/50 backdrop-blur-xxs rotate-[-15deg] shadow-sm z-20 pointer-events-none" />
                  <div className="absolute bottom-5 right-6 w-16 h-6 bg-yellow-100/40 border border-yellow-200/50 backdrop-blur-xxs rotate-[25deg] shadow-sm z-20 pointer-events-none" />

                  {/* Elegant photo border backing */}
                  <div className="w-full h-64 md:h-72 p-3 bg-white border border-[#eae3d2] shadow-xl flex flex-col rounded mb-2 transform hover:scale-[1.01] transition-transform duration-300">
                    <div className="overflow-hidden w-full flex-grow rounded bg-[#edece8]">
                      <img
                        src={activePage.imageUrl}
                        alt="Vintage story shot"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale-[35%] hover:grayscale-0 transition-all duration-500"
                        onError={(e) => {
                          e.currentTarget.src = `https://picsum.photos/seed/story${currentPage}/500/500?blur=1`;
                        }}
                      />
                    </div>
                    {/* Caption area */}
                    <p className="font-sans text-[10px] text-center tracking-widest text-[#6b5f4f] mt-2 font-medium uppercase">
                      अजरामर आठवण • {activePage.date}
                    </p>
                  </div>

                  <span className="hidden md:inline-flex items-center gap-1.5 text-xxs text-luxury-bronze font-medium tracking-[0.25em] uppercase hover:text-[#990000] transition-colors cursor-default mt-1">
                    <Flower className="w-3.5 h-3.5 text-[#A20021] animate-spin-slow" />
                    {activePage.stamp}
                  </span>
                </div>

                {/* NOTEBOOK CONTENT TEXT SIDE */}
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between items-start bg-gradient-to-r from-transparent to-[#faf4df]">
                  
                  {/* Lined Notebook background lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(100,80,60,0.05)_1px,transparent_1px)] bg-[size:100%_24px] pointer-events-none" />

                  <div className="relative z-10 w-full">
                    {/* Top Date page indicator */}
                    <div className="flex justify-between items-center border-b border-[#ebdcb8] pb-2 mb-4">
                      <span className="font-garamond font-bold italic text-base text-[#8c7355] tracking-widest">
                        {activePage.date}
                      </span>
                      <span className="font-sans text-[11px] font-bold text-[#bfaea4]">
                        पान क्रमांक 0{activePage.pageNumber}
                      </span>
                    </div>

                    {/* Styled Handwriting text */}
                    <h4 className="font-serif-lux text-lg text-[#523d22] font-semibold tracking-wide mb-3">
                      {activePage.title}
                    </h4>

                    <p className="font-garamond italic text-[#594d3c] text-lg leading-relaxed tracking-wider align-justify indent-8 first-letter:text-3xl first-letter:font-serif-lux first-letter:float-left first-letter:mr-2 first-letter:text-[#A20021]">
                      {activePage.note}
                    </p>
                  </div>

                  {/* Handwritten dynamic sign-off signatures */}
                  <div className="w-full border-t border-[#ebce9d] pt-3 mt-4 flex justify-between items-end relative z-10">
                    <div className="text-xxs font-sans uppercase tracking-widest text-[#a89279]">
                      अतूट जिव्हाळ्या आणि प्रेमासह
                    </div>
                    <div className="font-garamond italic text-[#9c0d24] font-semibold text-lg tracking-wider">
                      ~ सविता व राजाराम ❤️
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>

        {/* Floating Quote Call out Block */}
        <div className="mt-8 flex justify-center items-center gap-6 relative z-10">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
              currentPage === 0
                ? "border-white/5 text-white/5"
                : "border-[#C0C0C0]/40 hover:border-white hover:bg-white/5 text-white"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="font-garamond italic text-sm text-white tracking-[0.2em]">
            अध्याय {currentPage + 1} / {pages.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === pages.length - 1}
            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
              currentPage === pages.length - 1
                ? "border-white/5 text-white/5"
                : "border-[#C0C0C0]/40 hover:border-white hover:bg-white/5 text-white"
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Elegant Quotes Call-out Section divider following Memory Book */}
        <div className="w-full relative py-20 bg-black/45 border-y border-white/10 flex flex-col justify-center items-center text-center px-4 mt-16 overflow-hidden">
          <div className="absolute inset-0 bg-radial from-[#1A1A1A]/40 via-black to-black pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative z-10 space-y-3"
          >
            <Heart className="w-6 h-6 text-rose-600 animate-pulse mx-auto opacity-70" />
            <h3 className="font-serif-lux text-2xl md:text-3xl text-[#E0E0E0] font-light italic leading-relaxed max-w-2xl px-4 luxury-text-glow">
              "आम्ही मिळून एक सुंदर कुटुंब विणले, जे हास्याने सजलेले, विश्वासाने सुशोभित आणि अनंत वचनांनी अतूट जोडलेले आहे."
            </h3>
            <div className="w-16 h-[1px] bg-[#C0C0C0]/30 mx-auto mt-4" />
            <p className="text-[10px] text-luxury-dark-silver font-sans tracking-[0.3em] uppercase">
              हा सुंदर जिवंत वारसा कायम राहील
            </p>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}
