'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const easeCurve = [0.16, 1, 0.3, 1];

// --- ALL PROJECT DATA ---
// Here is where each ID gets its own separated image and text!
const projects = [
  {
    id: '01',
    title: 'Lumen',
    description: 'A modern, data-driven dashboard for enterprise clients focused on usability, modular design, and clear visual hierarchy to support complex workflows.',
    image: '/Main/4.jpg', 
    // Portrait (Tall)
    aspect: 'aspect-[4/5] md:aspect-[5/6]', 
  },
  {
    id: '02',
    title: 'NineOne',
    description: 'Crafted a sleek, secure mobile and web interface for a digital-first bank, emphasizing user trust and seamless financial interactions.',
    image: '/Main/5.jpg', 
    // Landscape (Wide) - Matches your screenshot!
    aspect: 'aspect-[3/2] md:aspect-[16/9]', 
  },
  {
    id: '03',
    title: 'Solstice',
    description: 'Developed a minimalist visual identity and online portfolio for an interior design studio blending elegance with functional clarity.',
    image: '/Main/6.jpg',
    // Portrait (Tall)
    aspect: 'aspect-[4/5] md:aspect-[3/4]', 
  },
  {
    id: '04',
    title: 'Nocturne',
    description: 'Built a streaming interface for indie and ambient music lovers with dark-themed UI and immersive playback features',
    image: '/Main/7.jpg',
    // Square
    aspect: 'aspect-square', 
  },
  {
    id: '05',
    title: 'Nest',
    description: 'Built a clean, grid-based website to archive and exhibit architectural works, focused on imagery and spatial storytelling.',
    image: '/Main/8.jpg',
    // Square
    aspect: 'aspect-square',
  },
  {
    id: '06',
    title: 'Forma',
    description: 'Created the marketing site for a new-age design platform, emphasizing intuitive UX and compelling motion design.',
    image: '/Main/9.jpg',
    // Portrait (Tall)
    aspect: 'aspect-[4/5] md:aspect-[5/6]', 
  }
];

export default function Projects() {
  return (
    <section className="w-full bg-[rgb(240,241,241)] px-6 md:px-10 pb-150  flex flex-col overflow-hidden text-[#333333]">
      
      {/* We use map() to automatically generate a block for every item in the array above */}
      {projects.map((project) => {
        return (
          <div key={project.id} className="flex flex-col w-full mb-4 md:mb-8">
            
            <div className="flex flex-col md:flex-row w-full gap-10 md:gap-20 relative mb-5 md:mb-8">
              
              {/* --- LEFT SIDE: BADGE & IMAGE --- */}
              <div className="w-full md:w-[45%] flex flex-col gap-4">
                
                {/* Badge: ||| 0X */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: easeCurve }}
                  className="flex items-center bg-[#2A2A2A] text-white text-xs font-bold tracking-widest w-fit px-2 py-1 gap-3"
                >
                  <span className="opacity-50">|||</span>
                  <span>{project.id}</span>
                </motion.div>

                {/* IMAGE */}
                {/* It pulls the exact image path from the 'project.image' variable */}
                {/* IMAGE */}
                <motion.div 
                  initial={{ opacity: 0, y: 60 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1, ease: easeCurve }}
                  // CHANGED: Added ${project.aspect} right here!
                  className={`relative w-full max-w-[600px] overflow-hidden rounded-sm bg-zinc-300 ${project.aspect}`}
                >
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover" 
                  />
                </motion.div>

              </div>

              {/* --- RIGHT SIDE: TEXT --- */}
              {/* Added 'justify-end' so the text sits at the bottom right, next to the image! */}
            {/* --- RIGHT SIDE: TEXT --- */}
              <div className="w-full md:w-[55%] flex flex-col justify-end pb-4 md:pb-12 relative">
                
                {/* Text Block Container: Triggers the animations EVERY time (once: false) */}
                <motion.div 
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, margin: "-50px" }} 
                  className="flex flex-col gap-4 max-w-sm z-10"
                >
                  
                  {/* --- 1. MASKED TITLE REVEAL (Waits for description, then slides UP) --- */}
                  <div className="overflow-hidden py-1">
                    <motion.h4 
                      variants={{
                        hidden: { y: "100%" }, // Hidden securely beneath the invisible line
                        // delay: 0.3 makes it wait for the description to start fading in first!
                        show: { y: "0%", transition: { duration: 0.6, delay: 0.3, ease: easeCurve } }
                      }}
                      className="text-xl font-bold tracking-tight text-[#2A2A2A]"
                    >
                      {project.title}
                    </motion.h4>
                  </div>

                  {/* --- 2. DESCRIPTION (Fades in FIRST) --- */}
                  <motion.p 
                    variants={{
                      hidden: { opacity: 0 },
                      show: { opacity: 1, transition: { duration: 0.8, ease: easeCurve } }
                    }}
                    className="text-sm md:text-base font-medium leading-relaxed text-[#5C5F5F]"
                  >
                    {project.description}
                  </motion.p>
                  
                </motion.div>

              </div>
            </div>

            {/* --- BOTTOM DIVIDER (Always shows underneath the project) --- */}
            <motion.div 
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 0.4 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full md:w-[85%] flex items-center gap-4 text-[#8c8d8c] origin-left"
            >
              <div className="flex-1 h-[1px] bg-[#8c8d8c]" />
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" className="shrink-0">
                <path d="M8 0V5M8 11V16M0 8H5M11 8H16" />
              </svg>
            </motion.div>
                    
          </div>
          
        );
      })}

    </section>
  );
}