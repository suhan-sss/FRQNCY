'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// --- Animation Variants ---
const fadeUpVariant = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1], // Very smooth, premium easing
    },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Manifesto() {
  return (
    <section 
      id="manifesto" 
      className="w-full bg-[rgb(240,241,241)] text-[#454747] px-6 md:px-10 py-8 md:py-12 flex flex-col gap-[7.5vh] md:gap-[12vh] overflow-hidden"
      >
      {/* --- 1. TOP ROW: Bars, Image, "ABOUT" --- */}
      {/* --- 1. TOP ROW: Bars, Image, "ABOUT" --- */}
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        // 1. Made this 'relative' and gave it a fixed height so the absolute image fits!
        className="relative flex w-full justify-between items-start h-32 md:h-48 lg:h-56"
      >
        {/* Left: 4 Vertical Bars */}
        <motion.div variants={fadeUpVariant}>
          <div className="flex gap-[3px] md:gap-[4px]">
            <div className="w-1.5 h-5 md:w-2 md:h-6 bg-[#454747]"></div>
            <div className="w-1.5 h-5 md:w-2 md:h-6 bg-[#454747]"></div>
            <div className="w-1.5 h-5 md:w-2 md:h-6 bg-[#454747]"></div>
            <div className="w-1.5 h-5 md:w-2 md:h-6 bg-[#454747]"></div>
          </div>
        </motion.div>

        {/* Center/Right: 3D Object Image */}
        {/* 2. Used the EXACT same 'right-[25%] lg:right-[30%]' from the Header! */}
        <motion.div 
          variants={fadeUpVariant} 
          className="absolute right-[24%] lg:right-[29%] top-0 w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-gradient-to-br from-gray-300 to-gray-400 rounded-md overflow-hidden mix-blend-multiply shadow-inner hidden md:block"
        >
          <Image 
            src="/Main/1.jpg" 
            alt="3D Studio Object" 
            fill
            className="object-cover opacity-90 grayscale"
          />
        </motion.div>

        {/* Right: ABOUT text */}
        <motion.div variants={fadeUpVariant}>
          <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-[#5C5F5F]">
            ABOUT
          </span>
        </motion.div>
      </motion.div>

      {/* --- 2. FIRST MASSIVE TEXT BLOCK --- */}
      {/* --- 2. FIRST MASSIVE TEXT BLOCK --- */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
        className="w-full"
      >
        {/* CHANGED: Tag is now <p> and added indent-[20vw] md:indent-[30vw] */}
        <p className="text-3xl md:text-5xl lg:text-[4.5vw] leading-[1.1] font-bold tracking-tight  max-w-[95%] text-[#454747] indent-[14vw] md:indent-[24vw]">
          We’re a creative studio focused <br/>on turning ideas into expressive digital experiences. Rooted in clarity and culture, our work connects brands to people in meaningful ways.
        </p>
      </motion.div>

      {/* --- 3. SECOND MASSIVE TEXT BLOCK --- */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
        className="w-full"
      >
        <h2 className="text-3xl md:text-5xl lg:text-[4.5vw] leading-[1.1] font-bold tracking-tight md:tracking-tighter max-w-[95%] text-[#454747]">
          Every project begins with intention from visual identity to interaction. We design with purpose, helping brands move with confidence and stand out with timeless relevance.
        </h2>
      </motion.div>

      {/* --- 4. BOTTOM FOOTER TEXT --- */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 w-full items-start mt-3 md:mt-6 pb-10"
      >
        {/* Bottom Left: Small Title */}
        <motion.div variants={fadeUpVariant} className="md:col-span-4 lg:col-span-5">
          <p className="text-lg font-bold tracking-wide text-[#5C5F5F]">
            Design without resonance
          </p>
        </motion.div>

        {/* Bottom Right: Medium Description */}
        <motion.div variants={fadeUpVariant} className="md:col-span-8 lg:col-span-7">
          <p className="text-xl md:text-2xl lg:text-3xl font-semibold leading-snug tracking-tight text-[#454747] max-w-2xl">
            We believe in systems that move,<br/> identities that breathe, and narratives <br/>that resonate all built to evolve and <br/>connect with real human experiences.
          </p>
        </motion.div>
      </motion.div>

    </section>
  );
}