'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function NextMove() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"] 
  });

  const nextY = useTransform(scrollYProgress, [0.5, 0.8], ["0%", "-100%"]);
  const moveY = useTransform(scrollYProgress, [0.5, 0.8], ["0%", "100%"]);

  return (
    <section 
      ref={containerRef} 
      // THE FIX: Changed -mt-[100vh] to -mt-[100dvh] to prevent glitchy behavior on mobile scroll!
      className="relative z-30 w-full h-[300vh] bg-[#F0F1F1] -mt-[100dvh] "
    >
      
      {/* THE FIX: Changed h-screen to h-[100dvh] to perfectly fit phone screens */}
      <div className="sticky top-0 w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
        
        <motion.div 
          className="flex flex-col items-center justify-center text-[#2A2A2A] leading-[0.85] z-10"
        >
          {/* MASK BOX: NEXT */}
          <div className="overflow-hidden">
            <motion.h2 
              style={{ y: nextY }}
              // Adjusted mobile font size slightly up to 16vw for a stronger presence
              className="text-[16vw] md:text-[10vw] font-semibold tracking-tighter uppercase m-0 pb-1 md:pb-2"
            >
              NEXT
            </motion.h2>
          </div>
          
          {/* MASK BOX: MOVE */}
          <div className="overflow-hidden">
            <motion.h2 
              style={{ y: moveY }}
              className="text-[16vw] md:text-[10vw] font-semibold tracking-tighter uppercase m-0 pt-1 md:pt-2"
            >
              MOVE
            </motion.h2>
          </div>
        </motion.div>

      </div>
    </section>
  );
}