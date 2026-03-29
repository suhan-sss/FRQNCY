'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';

// --- ANIMATION VARIANTS (For Page Load) ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1], 
    },
  },
};

// --- MAGNETIC GRID CONFIGURATION ---
const COLS = 12;
const ROWS = 11;
const PIECE_W = 70; 
const PIECE_H = 70; 
const TOTAL_W = COLS * PIECE_W; 
const TOTAL_H = ROWS * PIECE_H; 
const IMAGE_SRC = "/Main/100.jpg"; 

// --- THE PHYSICS & SLICE COMPONENT ---
const MagneticPiece = ({ col, row, mouseX, mouseY }: { col: number, row: number, mouseX: any, mouseY: any }) => {
  const ref = useRef<HTMLDivElement>(null);

  const baseX = col * PIECE_W;
  const baseY = row * PIECE_H;

  const distance = useTransform([mouseX, mouseY], ([mx, my]) => {
    if (mx === -1000) return 1000; 
    const centerX = baseX + (PIECE_W / 2); 
    const centerY = baseY + (PIECE_H / 2); 
    const dx = mx - centerX;
    const dy = my - centerY;
    return Math.sqrt(dx * dx + dy * dy);
  });

  const magneticForce = useTransform(distance, [0, 110], [1, 0]);

  const pushX = useTransform([mouseX, distance, magneticForce], ([mx, dist, force]) => {
    if (dist === 0 || mx === -1000) return 0;
    const centerX = baseX + (PIECE_W / 2);
    const dx = centerX - mx; 
    return (dx / dist) * (force * 36); 
  });

  const pushY = useTransform([mouseY, distance, magneticForce], ([my, dist, force]) => {
    if (dist === 0 || my === -1000) return 0;
    const centerY = baseY + (PIECE_H / 2);
    const dy = centerY - my; 
    return (dy / dist) * (force * 36); 
  });

  const smoothX = useSpring(pushX, { stiffness: 150, damping: 15, mass: 0.5 });
  const smoothY = useSpring(pushY, { stiffness: 150, damping: 15, mass: 0.5 });
  
  const smoothRotate = useSpring(
    useTransform(pushX, [-36, 36], [-10, 10]), 
    { stiffness: 150, damping: 15 }
  );

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'absolute',
        left: baseX,
        top: baseY,
        x: smoothX,
        y: smoothY,
        rotate: smoothRotate,
        width: PIECE_W,
        height: PIECE_H,
      }}
      className="overflow-hidden mix-blend-multiply"
    >
      <div 
        className="absolute pointer-events-none" 
        style={{ width: TOTAL_W, height: TOTAL_H, left: -baseX, top: -baseY }}
      >
        <Image src={IMAGE_SRC} alt={`shape-slice-${col}-${row}`} fill className="object-contain" priority />
      </div>
    </motion.div>
  );
};

// --- MAIN HERO COMPONENT ---
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate the scale factor so mouse interaction works flawlessly on both Mobile and Desktop
    const scale = window.innerWidth < 768 ? 0.45 : 1;

    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    mouseX.set((clientX - rect.left) / scale);
    mouseY.set((clientY - rect.top) / scale);
  };

  const handleMouseLeave = () => {
    mouseX.set(-1000);
    mouseY.set(-1000);
  };

  const pieces = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      pieces.push({ id: `${col}-${row}`, col, row });
    }
  }

  // --- SLIDESHOW LOGIC ---
  const studioImages = [
    "/Main/s1.jpg", "/Main/s2.jpg", "/Main/s3.jpg", "/Main/s4.jpg",
    "/Main/s5.jpg", "/Main/s6.jpg", "/Main/s7.jpg"
  ];

  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % studioImages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [studioImages.length]);

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="relative w-full min-h-screen bg-[#E5E6E4] text-[#1D1D1D] overflow-hidden flex flex-col justify-between px-6 md:px-10 py-6 font-sans selection:bg-black selection:text-white"
    >

      {/* --- 2. MAIN HEADER --- */}
      <div className="relative w-full flex-1 flex flex-col justify-center mt-6 md:mt-20 z-10 order-2 md:order-none">
        
        <motion.h1 
          variants={itemVariants}
          // Added text-[20vw] specifically for mobile sizing
          className="text-[20vw] md:text-[14vw] lg:text-[10vw] leading-[0.85] text-[rgb(46,49,49)] font-bold tracking-tighter uppercase relative z-20 pointer-events-none"
        >
          FRQNCY <br /> STUDIO
        </motion.h1>

        {/* Services List (Right Side) */}
        <motion.div 
          variants={itemVariants}
          // CHANGED FOR MOBILE: Switches from relative stacking to absolute right-side positioning on desktop.
          className="relative md:absolute right-auto md:right-0 top-auto md:top-[45%] lg:top-[55%] flex flex-col items-start gap-3 z-20 pointer-events-none mt-4 md:mt-0"
        >
          {[
            "BRANDING IDENTITY",
            "WEB DESIGN",
            "MOTION ANIMATION"
          ].map((service, idx) => (
            <div key={idx} className="flex items-center gap-3 text-xs md:text-sm font-bold tracking-widest text-[#4A4A4A]">
              <div className="flex gap-[2px]">
                <span className="w-1.5 h-3 bg-[#1D1D1D]"></span>
                <span className="w-1.5 h-3 bg-[#1D1D1D] opacity-60"></span>
                <span className="w-1.5 h-3 bg-[#1D1D1D] opacity-30"></span>
              </div>
              {service}
            </div>
          ))}
        </motion.div>
      </div>

      {/* --- 3. MIDDLE DIVIDER RULER & MAGNETIC SHAPE --- */}
      {/* THE GAP FIX: h-[250px] on mobile cuts out the invisible whitespace. Desktop remains h-auto. */}
      {/* order-first pulls this entire block to the top of the screen on mobile! */}
      <div className="relative w-full flex items-center justify-center h-[250px] md:h-auto my-0 md:my-16 lg:my-24 z-10 order-first md:order-none">
        
        {/* The Ruler Line */}
        <motion.div 
          variants={itemVariants}
          // Hidden on mobile so it doesn't clutter the shape
          className="hidden md:flex w-full items-center justify-between text-[#8c8d8c] relative opacity-60 pointer-events-none z-10"
        >
          <div className="flex items-center justify-center w-5 h-5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
              <path d="M12 2v6M12 16v6M2 12h6M16 12h6" strokeLinecap="square" />
            </svg>
          </div>
          <div className="flex-1 h-[18px] mx-4" style={{ backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 18px, #8c8d8c 18px, #8c8d8c 19px)' }}/>
          <div className="flex items-center justify-center w-5 h-5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
              <path d="M12 2v6M12 16v6M2 12h6M16 12h6" strokeLinecap="square" />
            </svg>
          </div>
        </motion.div>

        {/* --- MAGNETIC SHAPE --- */}
        <motion.div
          variants={itemVariants}
          // Mobile: Natural flow. Desktop: Absolute centered exactly as it was.
          className="relative md:absolute top-auto md:top-1/2 left-auto md:left-1/2 transform-none md:-translate-x-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center opacity-90"
        >
          {/* Subtle floating animation */}
          <motion.div
            animate={{ y: [-15, 15, -15], rotate: [-1, 1, -1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            // Fixes the size: 45% scaled on Mobile, 100% full scale on Desktop!
            className="scale-[0.45] md:scale-100 origin-center"
          >
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchMove={handleMouseMove}
              onTouchEnd={handleMouseLeave}
              className="relative cursor-default" 
              style={{ width: TOTAL_W, height: TOTAL_H }}
            >
              {pieces.map((piece) => (
                <MagneticPiece key={piece.id} col={piece.col} row={piece.row} mouseX={mouseX} mouseY={mouseY} />
              ))}
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* --- 4. BOTTOM SECTION --- */}
      <div className="w-full flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-start md:items-end z-20 pointer-events-none translate-y-0 md:-translate-y-[40px] order-3 md:order-none mt-12 md:mt-0">
        
        {/* Bottom Left Card */}
        <motion.div variants={itemVariants}>
          <div className="bg-[#F8F8F8] p-3 pb-4 rounded-xl shadow-lg w-max flex gap-4 pointer-events-auto">
            <div className="flex flex-col justify-end items-start text-[10px] md:text-xs gap-1 font-bold text-[#4A4A4A] px-1 pb-1">
              <span className="tracking-widest">STUDIO 001</span>
              <span className="tracking-widest opacity-70">SINCE 2018</span>
            </div>

            <div className="relative h-32 w-24 md:h-36 md:w-28 rounded-lg overflow-hidden shrink-0">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentImg}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image src={studioImages[currentImg]} alt={`Studio visual ${currentImg}`} fill className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Bottom Right Text */}
        <motion.div 
          variants={itemVariants} 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-start md:items-end pointer-events-auto"
        >
          {/* indent-0 forces it to be perfectly flush-left on mobile, keeping your indent-[12vw] safe on desktop! */}
          <p className="text-xl md:text-2xl lg:text-[2.0rem] indent-0 md:indent-[1vw] lg:indent-[12vw] font-medium tracking-tight text-[#333333] text-left max-w-full md:max-w-xl lg:max-w-2xl mb-6">
            We are a creative studio shaping high frequency visuals and distinct visual identities that resonate with culture and push boundaries.
          </p>
        </motion.div>

      </div>
    </motion.section>
  );
}