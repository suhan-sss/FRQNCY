'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

// --- REUSABLE ENTRANCE ANIMATION ---
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

// --- REUSABLE PARALLAX IMAGE COMPONENT ---
// This handles the "images going up and down inside the box" effect
// --- REUSABLE PARALLAX IMAGE COMPONENT ---
// --- REUSABLE PARALLAX IMAGE COMPONENT ---
const ParallaxImage = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Moves the image slightly as you scroll to create the parallax effect
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#E5E6E4] rounded-sm ${className}`}>
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[130%] -top-[15%]">
        <Image 
          src={src} 
          alt={alt} 
          fill 
          // EXACT FRAMER MATCH: object-cover (fills box) + object-center (center center)
          className="object-cover object-top" 
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>
    </div>
  );
};

// --- REUSABLE STAT CARD COMPONENT ---
const StatCard = ({ title, value }: { title: string, value: string }) => (
  <motion.div 
    variants={fadeUp}
    className="bg-[#F2F2F3] p-6 md:p-8 flex flex-col rounded-sm justify-between h-[240px] md:h-[280px]"
  >
    <div className="flex justify-between items-start w-full">
      <h3 className="text-sm md:text-base font-semibold tracking-widest uppercase text-[#454747]">
        {title}
      </h3>
      {/* 6 Dots */}
      {/* 6 Dots with Linear Opacity */}
      <div className="flex gap-1 md:gap-1.5">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i} 
            className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#454747]"
            // Math magic: (0 * 0.17 + 0.15) = 15% opacity for the first dot,
            // scaling all the way up to 100% for the final dot!
            style={{ opacity: 0.15 + (i * 0.05) }}
          ></div>
        ))}
      </div>
    </div>

    {/* Dashed Line */}
    <div 
      // I removed "opacity-10" here so the middle is 100% purely visible!
      className="w-full h-[12px]"
      style={{ 
        // 1. The dashed line pattern
        backgroundImage: 'repeating-linear-gradient(to right, #454747 0, #454747 2px, transparent 2px, transparent 8px)',
        // 2. The mask that fades the left and right sides
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 25%, black 75%, transparent 100%)',
        maskImage: 'linear-gradient(to right, transparent 0%, black 25%, black 75%, transparent 100%)'
      }}
    ></div>

    <div className="flex justify-end w-full">
      <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-[#454747]">
        {value}
      </h2>
    </div>
  </motion.div>
);

export default function StudioContent() {
  return (
    // "relative z-20" ensures this slides smoothly OVER the sticky video hero!
    <section className="relative z-20 w-full bg-[#E5E6E4] text-[#1D1D1D] px-6 md:px-10 py-32 overflow-hidden">
      
      {/* --- 1. TOP HEADER ROW --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        className="flex justify-between items-start w-full mb-8 md:mb-16 font-semibold tracking-widest uppercase text-m md:text-lg"
      >
        <div className="w-1/3">
          <div className="relative w-48 h-56 md:w-56 md:h-72 rounded-sm overflow-hidden mix-blend-multiply">
            {/* Replace with your exact mask image */}
            <Image 
              src="/Studio/1.jpg" 
              alt="Mask" fill className="object-cover" 
            />
          </div>
        </div>
        <div className="w-1/3 text-center">/01</div>
        <div className="w-1/3 text-right">WE ARE FRQNCY</div>
      </motion.div>

      {/* --- 2. ABOUT HUGE TEXT --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="max-w-5xl mb-24 md:mb-40"
      >
        <h2 className="text-[8vw] md:text-[4.5rem] leading-[1.05] font-semibold tracking-tight text-[#2A2A2A]">
          {/* ABOUT Badge */}
          <span className="inline-flex items-center bg-[#4A4A4A] text-[#E5E6E4] px-2 py-1 mr24 md:mr-32 align-middle relative -top-2">
            <div className="flex items-end gap-[2px] h-4 mr-2">
              <div className="w-1 h-full bg-[#E5E6E4]"></div>
              <div className="w-[2px] h-full bg-[#E5E6E4]"></div>
              <div className="w-1 h-full bg-[#E5E6E4]"></div>
            </div>
            <span className="text-xs tracking-widest font-bold uppercase">ABOUT</span>
          </span>
          Creative studio<br/> building digital<br/> experience with<br/>    rhythm, purpose, and<br/> precision designed to<br/> connect and crafted to<br/> last.
        </h2>
      </motion.div>

      {/* --- 3. FREQUENCY STUDIO TEXT --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="w-full mb-32 md:mb-48"
      >
        <h2 className="text-[8vw] md:text-[4.5rem] leading-[1.05] font-semibold tracking-tight text-[#333333]">
          Frequency studio is where bold ideas evolve into expressive and intentional digital experiences that resonate, inspire, and move.
        </h2>
      </motion.div>

      {/* --- 4. HOW WE DO (2 Columns) --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 w-full mb-32 md:mb-40"
      >
        <div className="md:col-span-6 font-bold tracking-widest uppercase text-sm md:text-base text-[#4A4A4A]">
          /How We Do
        </div>
        <div className="md:col-span-6 flex flex-col gap-10">
          <h2 className="text-xl md:text-3xl font-semibold leading-tight tracking-tight text-[#333333]">
            Merging design systems with compelling storytelling to create experiences defined by clarity, purpose, and cultural relevance.
          </h2>
          <p className="text-m md:text-lg font-medium text-[#5A5A5A] max-w-2xl leading-relaxed">
            Through collaboration and curiosity, we turn abstract ideas into impactful digital moments grounded in purpose and crafted for longevity.
          </p>
        </div>
      </motion.div>

      {/* --- 5. PARALLAX IMAGE GRID --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="grid grid-cols-1 md:grid-cols-12 gap-4 w-full mb-32 md:mb-40"
      >
        {/* Left image (Takes up 1/4 of width) */}
       {/* Left image (Needs horizontal adjustment) */}
        <ParallaxImage 
          src="/Studio/2.jpg" 
          alt="Details 1" 
          className="md:col-span-3 h-[360px] md:h-[360px] object-center" 
        />
        
        {/* Center image (Needs horizontal adjustment) */}
        <ParallaxImage 
          src="/Studio/3.jpg" 
          alt="Details 2" 
          className="md:col-span-3 h-[400px] md:h-[300px] object-right" 
        />
        
        {/* Right tall image (Needs vertical adjustment) */}
        <ParallaxImage 
          src="/Studio/4.jpg"
          alt="Details 3" 
          className="md:col-span-6 h-[400px] md:h-[500px] object-top" 
        />
      </motion.div>

      {/* --- 6. STATS GRID --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.1 } }
        }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4 w-full"
      >
        <StatCard title="PROJECTS SHIPPED" value="/45" />
        <StatCard title="INDUSTRIES" value="/15" />
        <StatCard title="GLOBAL MARKETS" value="/17" />
        <StatCard title="IN PRACTICE" value="/10Y" />
        <StatCard title="REPEAT CLIENT RATE" value="/98%" />
        <StatCard title="CREATIVE HONORS" value="/8" />
      </motion.div>

    </section>
  );
}