'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

// --- DATA: EDITORIAL WORK GALLERY ---
const projects = [
  { id: '01', title: 'Lumen', img: '/Work/1.jpg', align: 'self-center', size: 'w-[75vw] md:w-[28vw] aspect-[4/3]' },
  { id: '02', title: 'NineOne', img: '/Work/2.jpg', align: 'self-start', size: 'w-[65vw] md:w-[24vw] aspect-square' },
  { id: '03', title: 'Solstice', img: '/Work/3.jpg', align: 'self-start ', size: 'w-[70vw] md:w-[24vw] aspect-[4/5]' },
  { id: '04', title: 'Nocturne', img: '/Work/4.jpg', align: 'self-end', size: 'w-[80vw] md:w-[32vw] aspect-[3/2]' },
  { id: '05', title: 'Nest', img: '/Work/5.jpg', align: 'self-start mt-10 md:mt-24', size: 'w-[60vw] md:w-[22vw] aspect-square' },
  { id: '06', title: 'Forma', img: '/Work/6.jpg', align: 'self-end mb-10 md:mb-20', size: 'w-[75vw] md:w-[30vw] aspect-video' },
  { id: '07', title: 'Orbit', img: '/Work/7.jpg', align: 'self-start', size: 'w-[65vw] md:w-[26vw] aspect-square' },
  { id: '08', title: 'Silva', img: '/Work/8.jpg', align: 'self-end', size: 'w-[60vw] md:w-[24vw] aspect-[4/5]' },
  { id: '09', title: 'Loop', img: '/Work/9.jpg', align: 'self-start mt-8 md:mt-16', size: 'w-[55vw] md:w-[20vw] aspect-square' },
  { id: '010', title: 'Hollow', img: '/Work/10.jpg', align: 'self-center', size: 'w-[60vw] md:w-[24vw] aspect-square' },
  { id: '011', title: 'Zephyr', img: '/Work/11.jpg', align: 'self-center', size: 'w-[65vw] md:w-[26vw] aspect-square' },
];

export default function WorkGallery() {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const xDesktop = useTransform(scrollYProgress, [0, 1], ["0vw", "-320vw"]);
  // THE FIX: Increased to -880vw because mobile cards are much wider relative to the screen!
  const xMobile = useTransform(scrollYProgress, [0, 1], ["0vw", "-900vw"]); 

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-[#F0F1F1] z-20">
      {/* THE FIX: Changed h-screen to h-[100dvh] and added pb-12 for safe mobile bottom spacing */}
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col justify-between pt-6 pb-12 md:pb-10 overflow-hidden">
        
        {/* --- 1. HORIZONTAL SCROLL GALLERY TRACK --- */}
        {/* Increased mobile height to 70dvh so cards have room to scatter nicely */}
        <div className="relative w-full h-[80dvh] md:h-[65vh] flex items-center overflow-visible">
          <motion.div 
            style={{ x: typeof window !== 'undefined' && window.innerWidth < 768 ? xMobile : xDesktop }} 
            className="flex gap-8 md:gap-6 px-6 md:px-10 h-full w-max items-center"
          >
            {projects.map((project, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`flex flex-col shrink-0 ${project.size} ${project.align}`}
              >
                <div className="flex items-center bg-[#333333] text-[#E5E6E4] px-1.5 py-0.5 z-10 w-fit mb-3">
                  <div className="flex gap-[2px] h-3 mr-2 items-end opacity-70">
                    <div className="w-[3px] h-full bg-current"></div>
                    <div className="w-[3px] h-full bg-current"></div>
                    <div className="w-[3px] h-full bg-current"></div>
                  </div>
                  <span className="text-xs font-bold tracking-widest leading-none">{project.id}</span>
                </div>
                
                <div className="relative w-full h-full overflow-hidden mb-3 bg-gray-300 rounded-sm shadow-xl">
                  <Image src={project.img} alt={project.title} fill className="object-cover object-center" />
                </div>
                
                <span className="text-lg font-bold tracking-wide text-[#2A2A2A]">{project.title}</span>
              </motion.div>
            ))}
            
            <div className="w-[50vw] shrink-0"></div>
          </motion.div>
        </div>

        {/* --- 2. BOTTOM FIXED INTERFACE --- */}
        <div className="w-full flex justify-between items-end px-6 md:px-10 z-20">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[14vw] leading-[0.7] tracking-tighter text-[#2A2A2A] font-bold m-0 p-0"
          >
            WORK
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="hidden md:flex gap-[3px] items-center opacity-20 mb-6"
          >
            {[16, 24, 32, 48, 64, 48, 32, 24, 16, 24, 32, 48, 32, 24, 16, 8].map((h, i) => (
              <div key={i} className="w-[2px] bg-[#1D1D1D]" style={{ height: `${h}px` }}></div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-right font-bold text-[#4A4A4A] text-sm md:text-[1.35rem] leading-snug tracking-tight mb-1 md:mb-4"
          >
            Web Design<br />
            Branding Identity<br />
            Motion Animation
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}