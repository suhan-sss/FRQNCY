'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function FeaturedWork() {   
  
  // The specific 30-degree tilted animation for words
  const titleWord = {
    hidden: { opacity: 0, y: 150, rotate: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      rotate: 0, 
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section className="w-full bg-[rgb(240,241,241)] px-6 md:px-10 pt-72 pb-6 overflow-hidden text-[#333333]">
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 w-full pb-6">
        
        {/* HUGE STAGGERED TEXT */}
        <motion.h2 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.15 }} // Delay between "FEATURED" and "WORK"
          className="text-[14vw] md:text-[8vw] leading-[0.85] font-bold tracking-tighter uppercase flex flex-col items-start"
        >
          {/* We wrap words in overflow-hidden so they slide UP out of nothingness */}
          <div className="overflow-hidden pb-2 md:pb-4">
            <motion.div variants={titleWord} className="origin-top-left">
              FEATURED
            </motion.div>
          </div>
          <div className="overflow-hidden">
            <motion.div variants={titleWord} className="origin-top-left">
              WORK
            </motion.div>
          </div>
        </motion.h2>

        {/* MIDDLE TEXT */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="md:mb-4 lg:mb-8"
        >
          <p className="text-base md:text-xl font-semibold tracking-tight leading-snug text-[#454747] max-w-xs">
            Curated selection of<br/>distinctive digital experiences.
          </p>
        </motion.div>

        {/* RIGHT TEXT (Our Work) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="md:mb-4 lg:mb-8"
        >
          <p className="text-sm font-bold tracking-widest text-[#454747]">
            (Our Work)
          </p>
        </motion.div>

      </div>

      {/* BOTTOM DIVIDER RULER (Matches the one from Hero) */}
     <motion.div 
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 0.4 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        // CHANGED: Added md:w-[85%] to make it span exactly 3/4 of the page on desktop
        className="w-full md:w-[85%] flex items-center gap-4 text-[#8c8d8c] origin-left mt-6"
      >
        
        {/* 1. The Solid Thin Line */}
        <div className="flex-1 h-[1px] bg-[#8c8d8c]" />

        {/* 2. The "Gun Aim" / Crosshair SVG Icon */}
        <svg 
          width="18" 
          height="18" 
          viewBox="0 0 16 16" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1"
          className="shrink-0"
        >
          {/* Draws the 4 edges of the aim with an empty center */}
          <path d="M8 0V5M8 11V16M0 8H5M11 8H16" />
        </svg>
        
      </motion.div>
    </section>
  );
}