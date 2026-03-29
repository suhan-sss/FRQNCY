'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// --- DATA: AWARDS LIST ---
const awardsData = [
  {
    category: "Design Awards",
    items: [
      { name: "Red Dot Award", desc: "Best Product Design 2024" },
      { name: "iF Design Award", desc: "User Experience 2023" },
      { name: "Awwwards", desc: "Site of the Day 2023" },
      { name: "CSS Design Awards", desc: "Best UI Design 2022" },
      { name: "Core77 Design", desc: "Interaction Design 2021" },
      { name: "ADC Awards", desc: "Gold in Digital Design 2021" },
      { name: "The Dieline Awards", desc: "Brand Identity 2020" },
      { name: "D&AD Awards", desc: "Graphite Pencil 2020" },
      { name: "Muse Creative Awards", desc: "Platinum Winner 2019" },
      { name: "European Design Awards", desc: "Silver in UX 2019" },
    ]
  },
  {
    category: "Innovation Wins",
    items: [
      { name: "Fast Company", desc: "Most Innovative Companies 2022" },
      { name: "Webby Awards", desc: "Best Visual Design 2021" },
      { name: "SXSW Innovation Awards", desc: "Finalist 2020" },
      { name: "TechCrunch", desc: "Disruptor to Watch 2020" },
      { name: "Forbes", desc: "Top 30 Under 30 in Design 2019" },
      { name: "MIT Technology Review", desc: "Design Innovator 2018" },
      { name: "Google Design", desc: "Spotlight Feature 2018" },
      { name: "Apple", desc: "App of the Day (Worldwide) 2017" },
    ]
  },
  {
    category: "Press Features",
    items: [
      { name: "Dezeen", desc: "Featured Studio, June 2023" },
      { name: "Architectural Digest", desc: "Top 100 Designers 2022" },
      { name: "Designboom", desc: "Studio Spotlight 2021" },
      { name: "Wallpaper* Magazine", desc: "Next Generation Creatives 2020" },
      { name: "It's Nice That", desc: "Studio Interview 2020" },
      { name: "Behance", desc: "Editor's Pick 2019" },
      { name: "Creative Review", desc: "Ones to Watch 2019" },
      { name: "The Verge", desc: "Featured Product Launch 2018" },
      { name: "Hypebeast", desc: "Visual Identity Feature 2018" },
      { name: "Design Milk", desc: "Studio Profile 2017" },
    ]
  }
];

// --- ANIMATION VARIANTS ---

// 1. Container controls the sequence (staggers the words, then image)
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, 
      delayChildren: 0.1,
    }
  }
};

// 2. The exact "Swing from Right to Middle" animation for the words
const swingFromRight = {
  hidden: { 
    opacity: 0, 
    x: '50vw', // Starts off-screen to the right
    rotateY: -25
  },
  show: { 
    opacity: 1, 
    x: 0, 
    rotateY: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  }
};

// 3. The "Step Down" animation for the image and text
const stepDownReveal = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

export default function StudioLead() {
  const titleWords = ["LEAD", "VOICE"];

  return (
    <section className="relative w-full bg-[#F0F1F1] text-[#1D1D1D] pt-10 pb-100 overflow-hidden">
      
      {/* ========================================= */}
      {/* 1. THE AWARDS LIST (Now added BEFORE Lead Role) */}
      {/* ========================================= */}
      <div className="w-full px-6 md:px-10 max-w-[1600px] mx-auto mb-40 md:mb-64">
        <div className="flex flex-col gap-24 md:gap-32">
          {awardsData.map((section, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
              
              {/* Category Title (Left Side) */}
              <div className="md:col-span-4">
                <h3 className="text-lg md:text-xl font-bold text-[#4A4A4A] sticky top-32">
                  {section.category}
                </h3>
              </div>
              
              {/* Awards List (Right Side) */}
              <div className="md:col-span-8 flex flex-col gap-6">
                {section.items.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="text-lg md:text-xl text-[#2A2A2A] leading-snug"
                  >
                    <span className="font-bold">{item.name}</span>
                    <span className="text-[#5A5A5A]"> – {item.desc}</span>
                  </motion.div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* ========================================= */}
      {/* 2. THE LEAD ROLE SECTION */}
      {/* ========================================= */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }} 
        className="flex flex-col items-center w-full px-6 md:px-10"
      >
        
        {/* --- Swinging Words (LEAD VOICE) --- */}
        <div className="flex flex-col items-center justify-center mb-2 w-full">
          {titleWords.map((word, i) => (
            <div key={i} className="overflow-visible w-full flex justify-center"> 
              <motion.h1 
                variants={swingFromRight}
                className="text-[12vw] md:text-[8rem] font-semibold leading-[0.85] tracking-tighter uppercase text-[#2A2A2A] text-center"
              >
                {word}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* --- Lead Role Image (Steps Down) --- */}
        <motion.div 
          variants={stepDownReveal}
          className="relative w-full max-w-[360px] aspect-[3/4] overflow-hidden mb-4 "
        >
          <Image 
            src="/Studio/14.jpg" 
            alt="Ryan Cole" 
            fill 
            className="object-cover object-center"
          />
        </motion.div>

        {/* --- Lead Role Text (Steps Down) --- */}
        <motion.div 
          variants={stepDownReveal} 
          className="flex flex-col items-center text-center max-w-2xl px-4"
        >
          <h3 className="text-lg md:text-xl font-bold text-[#2A2A2A] mb-6">
            Ryan Cole
          </h3>
          <p className="text-m md:text-lg font-medium max-w-[560px] text-[#5A5A5A] leading-relaxed">
            I started Frequency with a belief that digital experiences should move with rhythm, emotion, and clarity. Every project is a chance to push design forward, with intention and cultural awareness.
          </p>
        </motion.div>

      </motion.div>

    </section>
  );
}