'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function StudioHero() {
  // We use this tall container to track how far down the user has scrolled
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- THE ANIMATION MATH ---
  // The scroll track is 400vh long.
  // 0.0 to 0.3: You scroll down, F and S naturally scroll up and disappear.
  // 0.3 to 0.5: The minus-sign video stays small and alone on the screen.
  // 0.5 to 0.8: The video animates and expands to full screen!
  // 0.8 to 1.0: Video is fully expanded, ready for the next section.

  // Start shape: 22vw wide, 8vh tall (Looks exactly like the minus sign in your screenshot)
  // End shape: 100vw wide, 100vh tall (Full screen)
  const videoWidth = useTransform(scrollYProgress, [0.5, 0.8], ["16vw", "100vw"]);
  const videoHeight = useTransform(scrollYProgress, [0.5, 0.8], ["10vh", "100vh"]);
  
  // Optional: keep sharp corners or add a tiny border radius that disappears
  const videoRadius = useTransform(scrollYProgress, [0.5, 0.8], ["0px", "0px"]);

  return (
    <section ref={containerRef} className="relative h-[400vh] w-full bg-[#E5E6E4]">
      
      {/* --- LAYER 1: The Massive 'F' and 'S' --- */}
      {/* Absolute positioning means it sits at the very top of the 400vh container.
          As you scroll down, this entire block naturally scrolls up and out of view. */}
      <div className="absolute top-0 left-0 w-full h-screen flex items-center justify-between px-4 md:px-12 pointer-events-none z-0">
        <h1 className="text-[52vw] md:text-[48vw] font-semibold text-[#2A2A2A] leading-none tracking-tighter">
          F
        </h1>
        <h1 className="text-[52vw] md:text-[48vw] font-semibold text-[#2A2A2A] leading-none tracking-tighter">
          S
        </h1>
      </div>

      {/* --- LAYER 2: The Sticky Center Video --- */}
      {/* "sticky top-0 h-screen" pins this invisible box to your monitor viewport, 
          keeping the video perfectly centered while you scroll down the 400vh track. */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center z-10 overflow-hidden">
        
        <motion.div
          style={{ 
            width: videoWidth, 
            height: videoHeight,
            borderRadius: videoRadius
          }}
          className="relative bg-black flex items-center justify-center overflow-hidden "
        >
          {/* The Video Element */}
          <video
            src="/Studio/main_video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}