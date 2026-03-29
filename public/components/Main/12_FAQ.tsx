'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- FAQ DATA ---
const faqs = [
  {
    question: "What services do you offer?",
    answer: "We craft brand strategy, visual identity, websites, and digital products — all tuned to your audience."
  },
  {
    question: "What's your typical timeline?",
    answer: "Projects typically range from 4 to 8 weeks, depending on the scope and complexity of the deliverables. We establish clear milestones before we begin."
  },
  {
    question: "Do you work with startups?",
    answer: "Absolutely. We love partnering with ambitious founders and startups to build their foundational brand and digital presence from the ground up."
  },
  {
    question: "What's your process like?",
    answer: "Our process is rooted in collaboration: Discovery, Definition, Design, Development, and Delivery. We ensure a strategic and seamless execution at every phase."
  },
  {
    question: "How do we get started?",
    answer: "Reach out via our contact form, and we'll schedule a discovery call to discuss your goals, timeline, and how our team can best support your vision."
  },
  {
    question: "What's your pricing structure?",
    answer: "We offer custom quotes based on project requirements. Our engagements start at an industry-standard tier to ensure dedicated focus and high-quality output."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState<string>("");

  // Live Clock Effect
  useEffect(() => {
    const updateClock = () => {
      setTime(new Date().toLocaleTimeString('en-US', { 
        hour12: true, 
        hour: 'numeric', 
        minute: '2-digit', 
        second: '2-digit' 
      }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Click-Outside Listener to close FAQ
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (faqRef.current && !faqRef.current.contains(event.target as Node)) {
        setOpenIndex(null); 
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fadeUpConfig = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section className="w-full bg-[#E5E6E4] text-[#2A2A2A] py-20 md:py-32">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* =========================================
            ROW 1: FREQUENTLY
        ========================================= */}
        <motion.div {...fadeUpConfig} className="w-full">
          <h2 className="text-[12vw] md:text-[8vw] font-bold leading-[0.85] tracking-tighter text-[#2A2A2A] uppercase">
            FREQUENTLY
          </h2>
        </motion.div>

        {/* =========================================
            ROW 2: THE FLEX LINE (ASKED + TEXT + FAQS)
        ========================================= */}
        <motion.div 
          {...fadeUpConfig} 
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex flex-col md:flex-row md:items-end justify-between w-full mb-16 md:mb-32"
        >
          {/* Left Side: ASKED */}
          <h2 className="text-[12vw] md:text-[8vw] font-bold leading-[0.85] tracking-tighter text-[#2A2A2A] uppercase w-full md:w-[45%]">
            ASKED
          </h2>

          {/* Right Side: Text & Label */}
          <div className="w-full md:w-[50%] flex justify-between items-end pb-2 md:pb-4 mt-8 md:mt-0 border-b md:border-none border-[#C5C7C7]">
            <p className="font-semibold text-[#5C5F5F] text-base md:text-lg max-w-[280px] leading-snug">
              Thoughtful answers to the questions that matter most.
            </p>
            <p className="font-semibold text-[#5C5F5F] text-sm md:text-base">
              (FAQs)
            </p>
          </div>
        </motion.div>


{/* =========================================
            ROW 3: STATS (LEFT) & ACCORDION (RIGHT)
        ========================================= */}
        {/* CHANGED: Added `items-start`. This anchors BOTH columns strictly to the TOP ceiling. 
            When the right side gets taller, the left side completely ignores it! */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 w-full relative items-start">
          
          {/* LEFT: Stats */}
          {/* CHANGED: Removed `self-end` and added `mt-8 md:mt-[120px]`. 
              Now it measures its position from the top, pushing it down perfectly without jumping! */}
          <motion.div 
            {...fadeUpConfig} 
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="md:col-span-5 mt-8 md:mt-[120px]"
          >
            <div className="w-full max-w-[350px] flex flex-col">
              <div className="flex justify-between items-end border-b border-[#C5C7C7] py-3">
                <span className="font-bold text-[#838584] text-sm md:text-base uppercase tracking-wide">LOCAL TIME</span>
                <span className="font-bold text-[#2A2A2A] text-sm md:text-base uppercase">{time || "LOADING..."}</span>
              </div>
              <div className="flex justify-between items-end border-b border-[#C5C7C7] py-3">
                <span className="font-bold text-[#838584] text-sm md:text-base uppercase tracking-wide">OPEN SLOT</span>
                <span className="font-bold text-[#2A2A2A] text-sm md:text-base uppercase">2 SLOT</span>
              </div>
              <div className="flex justify-between items-end border-b border-[#C5C7C7] py-3">
                <span className="font-bold text-[#838584] text-sm md:text-base uppercase tracking-wide">CURRENT LOCATION</span>
                <span className="font-bold text-[#2A2A2A] text-sm md:text-base uppercase">REMOTE</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Accordion Area */}
          <div ref={faqRef} className="md:col-start-7 md:col-span-6 flex flex-col gap-2">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <FAQItem 
                  key={index}
                  faq={faq}
                  isOpen={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  index={index}
                />
              );
            })}
          </div>

        </div>


      

      </div>
    </section>
  );
}

// --- SUB-COMPONENT FOR INDIVIDUAL FAQ ITEMS ---
function FAQItem({ faq, isOpen, onClick, index }: { faq: any, isOpen: boolean, onClick: () => void, index: number }) {
  const [isPlusHovered, setIsPlusHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }} 
      className="w-full bg-[#F4F5F4] rounded-[4px] overflow-hidden"
    >
      <button 
        onClick={onClick}
        // REDUCED PADDING: Changed from py-6 md:py-7 to py-4 md:py-5
        className="w-full flex justify-between items-center px-5 md:px-6 py-4 md:py-5 text-left outline-none cursor-pointer"
      >
        <span className="font-bold text-[#2A2A2A] text-base md:text-lg pr-8">
          {faq.question}
        </span>
        
        <motion.div
          onMouseEnter={() => setIsPlusHovered(true)}
          onMouseLeave={() => setIsPlusHovered(false)}
          animate={{ rotate: isOpen ? 45 : (isPlusHovered ? 180 : 0) }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          // Made the invisible hover area slightly tighter
          className="flex-shrink-0 text-[#2A2A2A] p-2 -mr-2 rounded-full"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden"
          >
            {/* REDUCED BOTTOM PADDING to match the new slimmer button size */}
            <p className="px-5 md:px-6 pb-4 md:pb-5 font-medium text-[#5C5F5F] text-sm md:text-base leading-relaxed max-w-[90%]">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}