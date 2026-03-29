'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function NextMove() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"] 
  });

  // THE MATH: 
  // Container is 300vh. The screen is 100vh. This leaves 200vh of actual scrolling distance.
  // 50% (0.5) of 200vh = exactly 100vh. 
  // So, from 0 to 0.5, nothing happens (it waits 1 full page scroll).
  // From 0.5 to 0.8, the text splits and disappears into its masking boxes.
  const nextY = useTransform(scrollYProgress, [0.5, 0.8], ["0%", "-100%"]);
  const moveY = useTransform(scrollYProgress, [0.5, 0.8], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative w-full h-[300vh] bg-[#F0F1F1]">
      
      <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* REMOVED opacity styling: Text stays solid black now */}
        <motion.div 
          className="flex flex-col items-center justify-center text-[#2A2A2A] leading-[0.85] z-10"
        >
          {/* MASK BOX: Fits perfectly around the word NEXT */}
          <div className="overflow-hidden">
            <motion.h2 
              style={{ y: nextY }}
              className="text-[13vw] md:text-[10vw] font-semibold tracking-tighter uppercase m-0 pb-1 md:pb-2"
            >
              NEXT
            </motion.h2>
          </div>
          
          {/* MASK BOX: Fits perfectly around the word MOVE */}
          <div className="overflow-hidden">
            <motion.h2 
              style={{ y: moveY }}
              className="text-[13vw] md:text-[10vw] font-semibold tracking-tighter uppercase m-0 pt-1 md:pt-2"
            >
              MOVE
            </motion.h2>
          </div>
        </motion.div>

      </div>
    </section>
  );
}