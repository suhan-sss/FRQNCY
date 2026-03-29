'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// --- ROLLING TEXT COMPONENT ---
const RollingText = ({ children }: { children: React.ReactNode }) => {
  return (
    <div style={{ perspective: '1000px' }} className="inline-block">
      <motion.span
        animate={{ rotateX: [0, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
        className="font-bold tracking-widest bg-[#F0F1F1] px-1 md:px-2"
      >
        {children}
      </motion.span>
    </div>
  );
};

export default function LabHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // --- 1. HERO SCROLL TRACKING ---
  const { scrollYProgress: heroScroll } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // --- 2. WINDOW SCROLL TRACKING ---
  const { scrollYProgress: windowScroll } = useScroll();
  const rulerOpacity = useTransform(windowScroll, [0.95, 0.99], [1, 0]);

  // --- 3. SCROLL MATH & TIMING ---
  const conceptY = useTransform(heroScroll, [0, 0.4], ["0%", "-110%"]);
  const spaceY = useTransform(heroScroll, [0, 0.4], ["0%", "-110%"]);

  return (
    <section ref={containerRef} className="relative w-full h-[180vh] bg-[#F0F1F1] text-[#1D1D1D] z-20">
      
      <div className="sticky top-20 md:top-24 h-screen w-full px-6 md:px-10 pt-2 md:pt-4 pb-32 flex flex-col md:flex-row justify-between items-start">
        
        {/* --- LEFT: THE SPLIT HEADING ANIMATION --- */}
        <div className="flex flex-col">
          <div className="overflow-hidden pb-1 md:pb-2 -mt-2 md:-mt-4"> 
            <motion.div style={{ y: conceptY }} className="pt-2 md:pt-4">
              <motion.h1 
                initial={{ opacity: 0, y: -150, rotate: 20 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }} 
                className="text-[17vw] md:text-[12vw] leading-[0.85] md:leading-[0.8] font-bold tracking-tighter uppercase"
              >
                CONCEPT
              </motion.h1>
            </motion.div>
          </div>

          <div className="overflow-hidden pt-1 md:pt-2 -mt-2 md:-mt-4"> 
            <motion.div style={{ y: spaceY }} className="pt-2 md:pt-4">
              <motion.h1 
                initial={{ opacity: 0, y: -150, rotate: 20 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }} 
                className="text-[17vw] md:text-[12vw] leading-[0.85] md:leading-[0.8] font-bold tracking-tighter uppercase"
              >
                SPACE
              </motion.h1>
            </motion.div>
          </div>
        </div>

        {/* --- RIGHT: DESCRIPTION PARAGRAPH (FIXED) --- */}
        <div className="mt-8 md:mt-0 w-full md:w-auto md:max-w-md flex flex-col items-start md:items-start md:absolute md:right-10 md:top-32">
          <div className="overflow-hidden pb-4 w-full">
            <motion.p 
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl font-medium leading-snug text-left md:text-right md:indent-[100px]"
            >
              Our Lab is where bold visuals, layouts, and ideas are tested offering
              a peek behind our creative process.
            </motion.p>
          </div>
        </div>

      </div>

      {/* --- FIXED CENTER RULER --- */}
      <motion.div 
        style={{ opacity: rulerOpacity }}
        className="hidden md:block fixed top-3/4 left-0 w-full -translate-y-3/4 px-6 md:px-10 z-40 pointer-events-none"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="flex items-center justify-between text-xs md:text-base font-bold tracking-widest text-[#8c8d8c] relative pointer-events-auto mix-blend-difference"
        >
          <RollingText>OUR</RollingText>

          <div
            className="flex-1 mx-3 md:mx-6 h-[10px]"
            style={{
              backgroundImage: 'repeating-linear-gradient(to right, currentColor 0, currentColor 1px, transparent 1px, transparent 10px)',
              opacity: 0.3,
            }}
          ></div>

          <RollingText>LAB</RollingText>
        </motion.div>
      </motion.div>

    </section>
  );
}