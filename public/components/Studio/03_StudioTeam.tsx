'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

// --- DATA: TEAM MEMBERS ---
const teamMembers = [
  { id: '01', name: 'MARA VELYN', role: 'CREATIVE DIRECTOR', img: '/Studio/5.jpg' },
  { id: '02', name: 'JULES TAKEDA', role: 'DESIGN LEAD', img: '/Studio/6.jpg' },
  { id: '03', name: 'REN WARD', role: 'TECHNICAL DIRECTOR', img: '/Studio/7.jpg' },
  { id: '04', name: 'NIKO SERRA', role: 'STRATEGY PARTNER', img: '/Studio/8.jpg' },
  { id: '05', name: 'SOFIA CHEN', role: 'UX SPECIALIST', img: '/Studio/9.jpg' },
  { id: '06', name: 'ETHAN COLE', role: 'FRONTEND', img: '/Studio/10.jpg' },
  { id: '07', name: 'LEO SANDERS', role: 'BRAND STRATEGIST', img: '/Studio/11.jpg' },
  { id: '08', name: 'ARTHUR', role: 'BACKEND', img: '/Studio/12.jpg' },
];

// --- REUSABLE TEAM CARD ---
// --- REUSABLE TEAM CARD ---
const TeamCard = ({ member }: { member: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="flex flex-col w-full relative"
  >
    {/* Top Badge */}
    <div className="absolute top-0 left-0 -mt-8 flex items-center bg-[#333333] text-[#E5E6E4] px-1.5 py-0.5 z-10">
      <div className="flex gap-[2px] h-3 mr-2 items-end ">
        <div className="w-[3px] h-full bg-current"></div>
        <div className="w-[3px] h-full bg-current"></div>
        <div className="w-[3px] h-full bg-current"></div>
      </div>
      <span className="text-xs font-bold tracking-widest leading-none">{member.id}</span>
    </div>

    {/* Image */}
    <div className="relative w-full aspect-[4/5] overflow-hidden mb-4">
      <Image 
        src={member.img} 
        alt={member.name} 
        fill 
        className="object-cover object-center transition-all duration-500"
      />
    </div>

    {/* Bottom Info */}
    <div className="flex justify-between items-center w-full uppercase text-xs md:text-sm font-bold tracking-widest text-[#2A2A2A]">
      <span>{member.name}</span>
      <div className="flex gap-1 opacity-20 mx-4 flex-grow justify-center">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="w-[2px] h-[8px] bg-[#1D1D1D]"></div>
        ))}
      </div>
      <span>{member.role}</span>
    </div>
  </motion.div>
);

// --- MASSIVE PARALLAX IMAGE COMPONENT ---
const FullScreenParallax = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // This creates the exact 200px "sliding inside the box" effect
  const y = useTransform(scrollYProgress, [0, 1], ["-100px", "300px"]);

  return (
    <div ref={ref} className="relative w-full h-[90vh] md:h-screen overflow-hidden  mt-2">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[140%] -top-[17%]">
        <Image 
          src="/Studio/13.jpg" 
          alt="Meditation" 
          fill 
          className="object-cover object-center"
        />
      </motion.div>
      
      {/* Overlay Text */}
      {/* CHANGED: left-6 md:left-10 matches the header padding exactly */}
      <div className="absolute bottom-10 md:bottom-20 left-6 md:left-10 max-w-lg z-10">
        {/* CHANGED: text-white added back for optimal mix-blend-difference */}
        <h2 className="text-2xl md:text-4xl font-semibold leading-tight tracking-tight mix-blend-difference text-black">
          Our commitment to design excellence and innovation
        </h2>
      </div>
    </div>
  );
};

export default function StudioTeam() {
  return (
    // Background explicitly set to #F0F1F1
    <section className="relative z-20 w-full bg-[#F0F1F1] text-[#1D1D1D] pt-32 pb-20 overflow-hidden">
      
      {/* --- 1. TEAM HEADER --- */}
      {/* CHANGED: px-6 md:px-10 matches the header padding exactly */}
      <div className="px-6 md:px-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-32 md:mb-48 gap-8">
        <h1 className="text-[12vw] md:text-[8rem] font-bold leading-[0.85] tracking-tighter uppercase text-[#2A2A2A]">
          FRQNCY<br/>TEAM
        </h1>
        <p className="text-lg md:text-xl font-medium text-[#5A5A5A] max-w-xs md:-ml-20">
          Collaborative thinkers and makers behind every project we bring to life.
        </p>
        <div className="font-bold tracking-widest text-sm uppercase text-[#4A4A4A]">
          (Our Team)
        </div>
      </div>

     {/* --- 2. TEAM GRID WITH CENTER WAVE --- */}
      {/* px-6 md:px-10 perfectly matches your Header padding */}
      <div className="relative w-full px-6 md:px-10 max-w-[1600px] mx-auto mb-48">
        
        {/* Center Sticky Wave / Line (Desktop Only) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 hidden md:flex flex-col items-center justify-center opacity-20 pointer-events-none z-0">
          <div className="w-[1px] h-1/3 bg-gradient-to-b from-transparent to-black"></div>
          <div className="flex flex-col gap-[3px] my-8 items-center">
            {[2, 4, 8, 12, 16, 24, 16, 12, 8, 4, 2].map((width, i) => (
              <div key={i} className="h-[2px] bg-black" style={{ width: `${width}px` }}></div>
            ))}
          </div>
          <div className="w-[1px] h-1/3 bg-gradient-to-t from-transparent to-black"></div>
        </div>

        {/* THE FLEX GRID: justify-between pushes items to the absolute edges */}
        <div className="flex flex-wrap justify-between gap-y-24 md:gap-y-32 relative z-10">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              // THE EXACT FIX: w-[35%] strictly shrinks the width and height!
              // Since 35% + 35% = 70%, that leaves a massive 30% gap perfectly in the middle.
              className="w-full md:w-[35%]"
            >
              <TeamCard member={member} />
            </div>
          ))}
        </div>
        
      </div>

      {/* --- 3. RECOGNIZED AWARDS --- */}
    {/* --- 3. RECOGNIZED AWARDS TITLE --- */}
      <div className="relative w-full h-[60vh] flex items-center justify-center mb-20 md:mb-32">
        
        {/* CHANGED: Added motion.div wrapper to handle the stair-step sequence */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            // This staggerChildren creates the "stair" delay between the words!
            show: { transition: { staggerChildren: 0.2 } } 
          }}
          className="text-center flex flex-col items-center"
        >
          {/* Word 1: RECOGNIZED */}
          <div className="overflow-hidden pb-2">
            <motion.h1 
              variants={{
                hidden: { y: "100%" }, // Starts pushed down out of frame
                show: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="text-[10vw] md:text-[8rem] font-bold leading-[0.85] tracking-tighter uppercase text-[#2A2A2A]"
            >
              RECOGNIZED
            </motion.h1>
          </div>

          {/* Word 2: AWARDS */}
          <div className="overflow-hidden pt-2">
            <motion.h1 
              variants={{
                hidden: { y: "100%" }, // Starts pushed down out of frame
                show: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="text-[10vw] md:text-[8rem] font-bold leading-[0.85] tracking-tighter uppercase text-[#2A2A2A]"
            >
              AWARDS
            </motion.h1>
          </div>
        </motion.div>
        
        {/* Bottom Right Badge (Unchanged) */}
        <div className="absolute bottom-1 right-6 md:bottom-2 md:right-10 flex items-center bg-[#333333] text-[#E5E6E4] px-2 py-1">
          <div className="flex gap-[2px] h-4 mr-3 items-end opacity-70">
            <div className="w-[4px] h-full bg-current"></div>
            <div className="w-[4px] h-full bg-current"></div>
            <div className="w-[4px] h-full bg-current"></div>
          </div>
          <span className="text-sm font-bold tracking-widest leading-none">28</span>
        </div>
      </div>

      {/* --- 4. FULL SCREEN PARALLAX IMAGE --- */}
      <FullScreenParallax />

    </section>
  );
}