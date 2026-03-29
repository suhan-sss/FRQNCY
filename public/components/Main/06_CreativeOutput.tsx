'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function CreativeOutput() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"] 
  });

  // THE MATH: 
  // Container is 300vh. The screen is 100vh. This leaves 200vh of actual scrolling distance.
  // 50% (0.5) of 200vh = exactly 100vh. 
  // So, from 0 to 0.5, nothing happens (it waits 1 page).
  // From 0.5 to 0.8, the text splits and disappears into its boxes.

  const creativeY = useTransform(scrollYProgress, [0.5, 0.8], ["0%", "-100%"]);
  const outputY = useTransform(scrollYProgress, [0.5, 0.8], ["0%", "100%"]);
  
  // Fade out completely ONLY after it finishes splitting
  const textBlockOpacity = useTransform(scrollYProgress, [0.75, 0.9], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-[300vh] bg-[rgb(240,241,241)]">
      
      <div className="sticky top-0 w-full h-screen  flex flex-col items-center justify-center overflow-hidden">
        
        <motion.div 
          style={{ opacity: textBlockOpacity }} 
          // Removed absolute inset and arbitrary heights so it centers perfectly
          className="flex flex-col items-center justify-center text-[#2A2A2A] leading-[0.85] z-10"
        >
          {/* MASK BOX: Fits perfectly around the word */}
          <div className="overflow-hidden">
            <motion.h2 
              style={{ y: creativeY }}
              className="text-[8vw] md:text-[6vw] font-bold tracking-tighter uppercase m-0 pb-1 md:pb-2"
            >
              Creative
            </motion.h2>
          </div>
          
          {/* MASK BOX: Fits perfectly around the word */}
          <div className="overflow-hidden">
            <motion.h2 
              style={{ y: outputY }}
              className="text-[8vw] md:text-[6vw] font-bold tracking-tighter uppercase m-0 pt-1 md:pt-2"
            >
              Output
            </motion.h2>
          </div>
        </motion.div>

      </div>
    </section>
  );
}