'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// --- IMPORT YOUR FOOTER ---
import Footer from "@/components/Lab/17_Footer"; 

export default function NotFound() {
  const svgRef = useRef<SVGSVGElement>(null);
  const feDisplacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const feTurbulenceRef = useRef<SVGFETurbulenceElement>(null);

  // --- SVG DISTORTION LOGIC ---
  useEffect(() => {
    const svg = svgRef.current;
    const displacement = feDisplacementRef.current;
    const turbulence = feTurbulenceRef.current;

    if (!svg || !displacement || !turbulence) return;

    let timeoutId: NodeJS.Timeout;

    // Extracted the math so it can be used for both Mouse and Touch
    const triggerDistortion = (clientX: number) => {
      const rect = svg.getBoundingClientRect();
      const inputX = clientX - rect.left;

      // Update filter frequency based on X position
      turbulence.setAttribute(
        "baseFrequency",
        `${0.02 + Math.abs(inputX / rect.width) * 0.02}`
      );

      // Trigger the strong wrinkle/warp effect
      displacement.setAttribute("scale", "60");

      clearTimeout(timeoutId);

      // Snap back to 0
      timeoutId = setTimeout(() => {
        displacement.setAttribute("scale", "0");
      }, 80);
    };

    // Desktop Mouse Event
    const handleMouseMove = (e: MouseEvent) => triggerDistortion(e.clientX);
    
    // Mobile Touch Event (Allows the effect to work when sliding a finger on phones!)
    const handleTouchMove = (e: TouchEvent) => triggerDistortion(e.touches[0].clientX);

    svg.addEventListener("mousemove", handleMouseMove);
    svg.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      svg.removeEventListener("mousemove", handleMouseMove);
      svg.removeEventListener("touchmove", handleTouchMove);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="w-full bg-[#F0F1F1] selection:bg-black selection:text-white">
      
      {/* --- HERO SECTION --- */}
      {/* THE FIX: Changed to h-[100dvh] for mobile browser bars, and centered it with padding for phones, while reverting to your exact justify-end for desktop! */}
      <main className="relative w-full h-[100dvh] md:min-h-screen flex flex-col items-center justify-center md:justify-end pb-16 md:pb-0 overflow-hidden">
        
        {/* 1. THE LIQUID SVG TEXT */}
        <div className="w-full max-w-[1200px] px-4 cursor-pointer z-10 flex justify-center">
          <svg
            ref={svgRef}
            width="100%"
            viewBox="0 0 1200 300"
            style={{ overflow: "visible" }}
            className="touch-none" // Prevents the screen from scrolling when swiping the effect on mobile
          >
            <defs>
              <filter id="warpFilter">
                <feTurbulence
                  ref={feTurbulenceRef}
                  type="turbulence"
                  baseFrequency="0.02"
                  numOctaves="2"
                  result="turbulence"
                />
                <feDisplacementMap
                  ref={feDisplacementRef}
                  in="SourceGraphic"
                  in2="turbulence"
                  scale="0"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>

            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="200"
              fontWeight="800"
              fill="#2A2A2A"
              style={{
                fontFamily: "sans-serif",
                letterSpacing: "-2px", 
              }}
              filter="url(#warpFilter)"
            >
              NOT FOUND
            </text>
          </svg>
        </div>

        {/* 2. THE ANIMATED BUTTON */}
        {/* Added a slightly larger top margin (mt-8) strictly for mobile to space it from the SVG */}
        <Link href="/" className="mt-8 md:mt-4 z-20">
          <motion.div 
            initial="initial" 
            whileHover="hover" 
            className="group relative flex items-center justify-between gap-4 bg-[#2A2A2A] text-[#F0F1F1] px-6 py-2 rounded-[4px] overflow-hidden cursor-pointer min-w-[180px]"
          >
            {/* TEXT CONTAINER */}
            <div className="relative h-6 w-full overflow-hidden flex items-center">
              <motion.span 
                variants={{
                  initial: { y: '0%', rotate: 0, opacity: 1 },
                  hover: { y: '-120%', rotate: -20, opacity: 0 }
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center font-medium text-sm md:text-base origin-left whitespace-nowrap"
              >
                Back Home
              </motion.span>
              <motion.span 
                variants={{
                  initial: { y: '120%', rotate: 30, opacity: 0 },
                  hover: { y: '0%', rotate: 0, opacity: 1 }
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center font-medium text-sm md:text-base text-[#838584] origin-left whitespace-nowrap"
              >
                Back Home
              </motion.span>
            </div>

            {/* ICON CONTAINER */}
            <div className="relative w-6 h-4 flex items-center justify-end shrink-0">
              <motion.div 
                variants={{
                  initial: { scaleX: 1, opacity: 1 },
                  hover: { scaleX: 3, opacity: 0 }
                }}
                transition={{ duration: 0.3 }}
                className="w-2.5 h-2.5 rounded-full bg-[#838584] absolute right-1"
              />
              <motion.div 
                variants={{
                  initial: { opacity: 0, x: 10 },
                  hover: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="flex gap-[2px] absolute right-1"
              >
                <div className="w-[2px] h-3.5 bg-[#F0F1F1] rounded-sm"></div>
                <div className="w-[2px] h-3.5 bg-[#F0F1F1] rounded-sm"></div>
                <div className="w-[2px] h-3.5 bg-[#F0F1F1] rounded-sm"></div>
                <div className="w-[2px] h-3.5 bg-[#F0F1F1] rounded-sm"></div>
              </motion.div>
            </div>
          </motion.div>
        </Link>
      </main>

      {/* --- FOOTER --- */}
      <Footer />

    </div>
  );
}