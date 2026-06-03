import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, ChevronLeft, ChevronRight, Flower, Heart, Sparkles } from "lucide-react";
import { MemoryBookPage } from "../types";
import { getImageForContent } from "../utils/imageMapper";
import OptimizedImage from "./OptimizedImage";

export default function MemoryBook() {
  const [currentPage, setCurrentPage] = useState(0);

  // Curated elegant physical vintage ledger scrapbook sheets — a love story in 5 chapters
  const pages: MemoryBookPage[] = [
    {
      pageNumber: 1,
      title: "अध्याय १: प्रेमाची गोड सुरुवात",
      date: "३ जून २००१",
      note: "या प्रेमाच्या प्रवासाची सुरुवात एका साध्या पण गोड हसण्याने झाली. पवित्र साक्षीने आणि अग्नीच्या साक्षीने दोन जीव एकत्र आले आणि जन्मोजन्मीच्या सोबतीचे वचन दिले. भाड्याच्या छोट्याशा घरात, चटईवर बसून, रिकाम्या खिशाने पण भरलेल्या मनाने आम्ही संसाराची सुरुवात केली. आमच्याकडे फक्त एकमेकांचा हात होता आणि एक अतूट विश्वास — जोपर्यंत आपण सोबत आहोत, तोपर्यंत कोणतेही वादळ आपल्याला हारू शकणार नाही. आणि आज वळून पाहताना, त्या छोट्याशा खोलीतून किती मोठा आणि सुंदर संसार बहरला आहे.",
      stamp: "ईश्वरी वरदान",
      imageUrl: getImageForContent("wedding"),
      angle: -2
    },
    {
      pageNumber: 2,
      title: "अध्याय २: प्रेमाला मिळाला आकार",
      date: "२००३ — २००५",
      note: "प्रेम हे केवळ दोन मनांचे नाते नसते, तर ते नव्या जीवाला जन्म देणारी पवित्र भावना आहे. ऋतुजाच्या आगमनाने आमच्या प्रेमाला एक नवा आकार मिळाला — तिच्या छोट्या बोटांनी आमची बोटं धरली आणि आम्हाला खऱ्या प्रेमाचा अर्थ कळला. मग सानिकाच्या गोड हसण्याने चार जणांचा सुखी संसार पूर्ण झाला. मुलींच्या दंग्याने, किलबिलाटाने आणि बहीणीच्या प्रेमळ भांडणाने आमचे घर स्वर्गासारखे बनले. प्रत्येक रात्रीची जाग आणि प्रत्येक सकाळचे हसू — हे सगळे प्रेमाचेच रूप होते.",
      stamp: "प्रेमाचा अंकुर",
      imageUrl: getImageForContent("babyshower"),
      angle: 1.5
    },
    {
      pageNumber: 3,
      title: "अध्याय ३: कष्टाची आणि त्यागाची जोड",
      date: "कठोर संघर्षाची वर्षे",
      note: "खरे प्रेम केवळ सुखाच्या क्षणात नाही, तर कष्टाच्या रात्रींमध्ये तावून सुलाखून निघते. जेव्हा राजाराम अत्यंत संघर्षाच्या काळात रात्रंदिवस काम करत होते, तेव्हा सविता त्यांच्या मागे खंबीरपणे उभ्या राहून मध्यरात्री चहा बनवत, मुलींना सांभाळत आणि संपूर्ण घरावर प्रेमाची सावली धरून ठेवत होत्या. आमचे कपडे साधे होते, पण आमचे मन प्रेमाने आणि संयमाने भरलेले होते. साठवलेला प्रत्येक कण मुलींच्या उज्ज्वल भविष्यासाठी होता. प्रत्येक पुसलेला डोळा आमच्या मुक वचनबद्धतेची स्वाक्षरी होता.",
      stamp: "त्याग आणि सन्मान",
      imageUrl: getImageForContent("couple_home"),
      angle: -1
    },
    {
      pageNumber: 4,
      title: "अध्याय ४: स्वप्नांचे हक्काचे घर",
      date: "२०१९ — २०२१",
      note: "२०१९ मध्ये कोरोनाने साऱ्या जगाला घेरले, पण आमच्या प्रेमाची ढाल अतूट होती. बाहेर भय होते, पण घरात आई-बाबांच्या प्रेमामुळे आम्ही सुरक्षित आणि आनंदी होतो. या कठीण काळातही त्यांनी एकमेकांना आधार दिला आणि मुलींना धीर दिला. मग २०२१ मध्ये, वर्षांच्या कष्टाने आणि अतूट जिद्दीने त्यांनी आमचे स्वप्नातील हक्काचे घर उभे केले. विटेवर वीट रचून त्यांनी केवळ घर नाही, तर प्रेमाचे मंदिर बांधले — जिथे प्रत्येक कोपऱ्यात आमच्या आठवणी आणि स्वप्ने वसती आहेत.",
      stamp: "स्वप्नांचे घर",
      imageUrl: getImageForContent("family_photo2"),
      angle: 2
    },
    {
      pageNumber: 5,
      title: "अध्याय ५: रौप्य प्रेमकथा",
      date: "३ जून २०२६",
      note: "आज आम्ही प्रेमाच्या एका सुंदर मखमली वाटेवरून चालत आहोत, जिथे २५ वर्षांपूर्वी लावलेली रोपे आता विशाल वटवृक्ष बनली आहेत. रात्रीच्या जागरणांची जागा आता एकत्र चहा पिण्याच्या सोनेरी सकाळने घेतली आहे. डोळ्यांच्या कडांवर आलेल्या सुरकुत्या हे केवळ हसण्याचे बुकमार्क आहेत — आमच्या २५ वर्षांच्या अतूट प्रेमाच्या आणि विश्वासाच्या कथेची साक्ष. संपूर्ण परिवार एकत्र आहे, प्रत्येक चेहऱ्यावर हसू आहे आणि प्रत्येक हृदयात कृतज्ञता आहे. ही प्रेमकथा अजूनही लिहिली जात आहे — प्रत्येक नव्या दिवसासोबत अधिक गोड.",
      stamp: "२५ वा रौप्य सोहळा",
      imageUrl: getImageForContent("family_photo"),
      angle: -1.5
    },
    {
      pageNumber: 6,
      title: "अध्याय ६: कुटुंबवत्सल जिव्हाळा",
      date: "कुटुंबाचा आधारस्तंभ",
      note: "संपूर्ण जिव्हाळा कुटुंबाला तुम्ही दोघांनी नेहमी एका धाग्यात गुंफून एकत्र जपले. घरात कायम जिव्हाळा आणि प्रेम राहण्यासाठी नात्यांचा हा गोड गोतावळा तुम्ही नेहमी सांभाळला आहे. एवढ्या मोठ्या आणि बहरलेल्या कुटुंबाला आजपर्यंत अत्यंत प्रेमाने आणि आदराने तुम्ही दोघांनी बांधून ठेवले आहे. या घराचा मोठा मुलगा आणि मोठी सून म्हणून जबाबदारी पेलताना, प्रत्येकाचे सुख-दुःख आपले मानून, जेवढे करता येईल तेवढे सगळे तुम्ही दोघांनी नेहमीच केले. तुमच्या याच त्यागामुळे आणि संस्कारांमुळे आमचे हे मोठे कुटुंब आज जिव्हाळ्याचे नंदनवन बनले आहे.",
      stamp: "एकत्र कुटुंब",
      imageUrl: getImageForContent("jivhala"),
      angle: 1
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
        <div className="relative w-full max-w-3xl h-[640px] md:h-[540px] bg-gradient-to-b from-[#1b1916] to-[#0d0d0c] rounded-3xl p-4 shadow-[0_30px_70px_rgba(0,0,0,0.9)] border border-luxury-bronze/30">
          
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
                  <div className="w-full h-72 md:h-80 p-3 bg-white border border-[#eae3d2] shadow-xl flex flex-col rounded mb-2 transform hover:scale-[1.01] transition-transform duration-300">
                    <div className="overflow-hidden w-full flex-grow rounded bg-[#edece8]">
                      <OptimizedImage
                        src={activePage.imageUrl}
                        alt="Vintage story shot"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-top grayscale-[35%] hover:grayscale-0 transition-all duration-500"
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
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-between items-start bg-gradient-to-r from-transparent to-[#faf4df] overflow-y-auto">
                  
                  {/* Lined Notebook background lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(100,80,60,0.05)_1px,transparent_1px)] bg-[size:100%_26px] pointer-events-none" />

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
                    <h4 className="font-serif-lux text-lg text-[#523d22] font-semibold tracking-wide mb-4 leading-snug">
                      {activePage.title}
                    </h4>

                    <p className="font-garamond italic text-[#594d3c] text-[15px] leading-[1.85] tracking-wide text-justify indent-8 first-letter:text-3xl first-letter:font-serif-lux first-letter:float-left first-letter:mr-2 first-letter:text-[#A20021] first-letter:leading-none">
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
