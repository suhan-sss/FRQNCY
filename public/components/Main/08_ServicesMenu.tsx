'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useVelocity, useTransform, AnimatePresence } from 'framer-motion';

// --- 1. DATA WITH IMAGES ---
const services = [
  { text: "Branding", img: "/Main/11.jpg" },
  { text: "Web Design", img: "/Main/12.jpg" },
  { text: "Development", img: "/Main/13.jpg" },
  { text: "Art Direction", img: "/Main/14.jpg" },
  { text: "Visual Design", img: "/Main/15.jpg" }
];

// --- 2. INFINITE TICKER COMPONENT ---
const Ticker = ({ reverse = false }: { reverse?: boolean }) => {
  const iconPaths = [
    <svg key="0" viewBox="0 0 24 24" fill="none" className="w-8 h-8 md:w-10 md:h-10 text-[#5C5F5F]"><circle cx="12" cy="5" r="2.5" fill="currentColor"/><circle cx="5" cy="18" r="2.5" fill="currentColor"/><circle cx="19" cy="18" r="2.5" fill="currentColor"/><path d="M10.5 7.5L6.5 15.5M13.5 7.5l4 8M7.5 18h9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>,
    <svg key="1" viewBox="0 0 24 24" fill="none" className="w-8 h-8 md:w-10 md:h-10 text-[#5C5F5F]"><path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>,
    <svg key="2" viewBox="0 0 24 24" fill="none" className="w-8 h-8 md:w-10 md:h-10 text-[#5C5F5F]"><path d="M8 5H5v14h3M16 5h3v14h-3M10 12h4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    <svg key="3" viewBox="0 0 24 24" fill="none" className="w-8 h-8 md:w-10 md:h-10 text-[#5C5F5F]"><path d="M7 18V10M12 18V6M17 18v-5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/></svg>,
    <svg key="4" viewBox="0 0 24 24" fill="none" className="w-8 h-8 md:w-10 md:h-10 text-[#5C5F5F]"><path d="M12 4v16M6 8l12 8M6 16l12-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>
  ];

  const sequence = [0, 1, 2, 2, 3, 0, 0, 3, 4, 0, 1];
  const fullSequence = [...sequence, ...sequence, ...sequence, ...sequence];
  
  // -ml-[2px] pulls the boxes perfectly together so the 2px borders overlap into a single line
  const boxes = fullSequence.map((idx, i) => (
    // OUTER BOX: Sharp corners, solid gray color acts as the border, p-[2px] makes it 2px thick!
    <div 
      key={i} 
      className="shrink-0 w-24 h-24 md:w-32 md:h-32 bg-[#E1E3E3] p-[3px] -ml-[2px]"
    >
      {/* INNER BOX: Rounded corners, matches your page background color to look empty */}
      <div className="w-full h-full bg-[#F0F1F1] rounded-lg flex items-center justify-center">
        {iconPaths[idx]}
      </div>
    </div>
  ));

  return (
    <div className="w-full overflow-hidden flex items-center py-4 pointer-events-none" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 12.5%, black 87.5%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 12.5%, black 87.5%, transparent 100%)" }}>
      <motion.div initial={{ x: reverse ? "-50%" : "0%" }} animate={{ x: reverse ? "0%" : "-50%" }} transition={{ repeat: Infinity, duration: 80, ease: "linear" }} className="flex items-center whitespace-nowrap">
        <div className="flex items-center">{boxes}</div>
        <div className="flex items-center">{boxes}</div>
      </motion.div>
    </div>
  );
};

// --- 3. STATIC HOVER TEXT COMPONENT ---
const ServiceWord = ({ text, color }: { text: string, color: string }) => {
  return (
    <motion.h2 
      animate={{ color: color }} 
      transition={{ duration: 0.4 }}
      className="cursor-pointer text-[10vw] md:text-[7vw] font-semibold uppercase leading-[0.8em] tracking-[-0.05em] px-5 md:px-10 py-1 md:py-2 m-0"
    >
      {text}
    </motion.h2>
  );
};


// --- 4. MAIN SECTION ---
export default function ServicesMenu() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // MOUSE TRACKING PHYSICS
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 25, stiffness: 200, mass: 0.8 });
  const smoothY = useSpring(mouseY, { damping: 25, stiffness: 200, mass: 0.8 });

  const velocityX = useVelocity(smoothX);

  const skewX = useTransform(velocityX, [-2000, 2000], [15, -15]); 
  const rotate = useTransform(velocityX, [-2000, 2000], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX + 80);
    mouseY.set(e.clientY - 40);
  };

  return (
    <section 
      className="relative w-full min-h-screen bg-[#F0F1F1] flex flex-col items-center justify-between py-10 overflow-hidden z-40 cursor-default"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <Ticker />

      {/* DEFINED HOVER AREA */}
      <div className="flex flex-col items-center justify-center z-10 w-full max-w-5xl mx-auto gap-0 md:gap-2">
        {services.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const isDimmed = hoveredIndex !== null && !isHovered;
          const textColor = isDimmed ? "#C5C7C7" : "#2A2A2A";

          return (
            <div 
              key={index} 
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)} 
              className="w-fit mx-auto flex justify-center"
            >
              <ServiceWord text={item.text} color={textColor} />
            </div>
          );
        })}
      </div>

      <Ticker reverse />

      {/* --- FLOATING "WIND" IMAGE CONTAINER --- */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          skewX: skewX,
          rotate: rotate,
        }}
        animate={{
          opacity: hoveredIndex !== null ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed top-0 left-0 w-[320px] h-[380px] pointer-events-none z-50 rounded-lg  will-change-transform overflow-hidden"
      >
        
        {/* --- PERFECT CENTER-OPEN REVEAL --- */}
        {/* Removed mode="popLayout" so the images strictly overlap each other */}
        <AnimatePresence>
          {hoveredIndex !== null && (
            <motion.div
              key={hoveredIndex} 
              
              // NEW IMAGE: Starts as a tiny point in the center, stacked ON TOP (zIndex: 10)
              initial={{ clipPath: "inset(50%)", zIndex: 10 }}
              
              // NEW IMAGE: Expands to full size
              animate={{ clipPath: "inset(0%)", zIndex: 10 }}
              
              // OLD IMAGE: Stays at full size but drops underneath (zIndex: 0) while the new one covers it!
              exit={{ clipPath: "inset(0%)", zIndex: 0 }}
              
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }} 
              className="absolute inset-0 w-full h-full bg-transparent"
            >
               <Image 
                src={services[hoveredIndex].img} 
                alt="Service preview"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

    </section>
  );
}