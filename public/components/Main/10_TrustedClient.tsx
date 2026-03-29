'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function TrustedClient() {
  // --- ANIMATION CONFIGURATIONS ---
  
  // 1. The 20-degree "Up to Down" swing for the massive text
  const swingDownConfig = {
    initial: { 
      y: "-120%",     // Starts high up (hidden outside the box)
      rotate: 20,     // Tilted 20 degrees
      opacity: 0 
    },
    whileInView: { 
      y: "0%",        // Drops down to normal position
      rotate: 0,      // Straightens out perfectly
      opacity: 1 
    },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
  };

  // 2. A simple smooth fade-up for the smaller text
  const fadeUpConfig = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
  };

  return (
    <section className="w-full h-full bg-[#F0F1F1] text-[#2A2A2A] pt-60 md:pt-96 overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-2 md:px-6">
        
        {/* We use a grid that stacks on mobile, but aligns to the bottom (items-end) on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          
          {/* LEFT SIDE: MASSIVE TEXT */}
          <div className="md:col-span-7 flex flex-col uppercase font-bold tracking-tighter text-[18vw] md:text-[11vw] leading-[0.85]">
            
            {/* Word 1: TRUSTED */}
            {/* overflow-hidden creates the "mask" so the text comes from out of nowhere */}
            <div className="overflow-hidden w-full pb-2">
              <motion.div 
                {...swingDownConfig} 
                className="origin-top-left"
              >
                TRUSTED
              </motion.div>
            </div>

            {/* Word 2: CLIENT */}
            <div className="overflow-hidden w-full pb-2">
              <motion.div 
                {...swingDownConfig} 
                // Adding a slight delay to the second word makes it feel incredibly premium
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                className="origin-top-left"
              >
                CLIENT
              </motion.div>
            </div>

          </div>

          {/* MIDDLE: DESCRIPTION TEXT */}
          <motion.div
            {...fadeUpConfig}
            // mb-2 md:mb-6 pushes it slightly up so it perfectly aligns with the bottom of "CLIENT"
            className="md:col-span-3 mb-2 md:mb-6 mt-8 md:mt-0"
          >
            <p className="font-semibold text-[#5C5F5F] text-base md:text-lg leading-snug max-w-[250px]">
              Chosen by brands that value purposeful design and direction.
            </p>
          </motion.div>

          {/* RIGHT SIDE: SMALL LABEL */}
          <motion.div 
            {...fadeUpConfig}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="md:col-span-2 md:text-right mb-2 md:mb-6"
          >
            <p className="font-semibold text-[#5C5F5F] text-sm md:text-base">
              (Our Client)
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}