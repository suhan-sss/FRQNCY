'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

// --- ABSTRACT LOGO SVGs ---
const logos = [
  <svg key="1" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M7 8H5a2 2 0 00-2 2v4a2 2 0 002 2h2m10-8h2a2 2 0 012 2v4a2 2 0 01-2 2h-2m-6-4h4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M12 4L14.5 9L20 10L16 14L17.5 19L12 16L6.5 19L8 14L4 10L9.5 9L12 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M12 16L17.5 19L16 14L20 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><circle cx="12" cy="6" r="2.5" fill="currentColor"/><circle cx="6" cy="17" r="2.5" fill="currentColor"/><circle cx="18" cy="17" r="2.5" fill="currentColor"/><path d="M10.5 8L7.5 14.5M13.5 8l3 6.5M8 17h8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M12 4v16M5 8.5l14 7M5 15.5l14-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="5" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M6 14l8-8M10 18l8-8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/></svg>,
  <svg key="6" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M8 8l8 8M16 8l-8 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="7" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M7 9v6M11 6v12M15 10v4M19 11v2M3 11v2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>,
  <svg key="8" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M9 7v10M15 7v10M12 10v4" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>,
  <svg key="9" viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2A2A2A]"><path d="M12 5v14M8 9v6M16 8v8M4 11v2M20 10v4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>,
];

export default function Partners() {
  const [isHovered, setIsHovered] = useState(false);
  const premiumEase = [0.76, 0, 0.24, 1]; 

  const fadeUpConfig = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section className="w-full bg-[#F0F1F1] py-20 md:py-32 overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 min-h-[400px]">
          
          {/* =========================================
              LEFT COLUMN: RULER & TYPOGRAPHY
          ========================================= */}
          <div className="md:col-span-5 flex flex-col justify-between">
            
            <motion.div {...fadeUpConfig}>
              <div 
                className="w-full h-[6px] mb-4 opacity-30" 
                style={{
                  backgroundImage: "repeating-linear-gradient(to right, #2A2A2A 0, #2A2A2A 1px, transparent 1px, transparent 10px)"
                }}
              />
              <p className="font-semibold text-[#5C5F5F] text-lg">
                Be part of what's next.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="mt-20 md:mt-0"
            >
              <h2 className="text-[9vw] md:text-[3vw] leading-[1.05] font-bold text-[#454747] tracking-tight mb-8">
                We bring sharp thinking <br className="hidden md:block"/> to complex ideas.
              </h2>
              
              {/* =========================================
                  THE UPDATED ANIMATED CONTACT US LINK
              ========================================= */}
              <motion.a 
                href="/Contact" 
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative inline-flex flex-col overflow-hidden font-semibold text-[#454747] text-lg pb-[2px] cursor-pointer"
              >
                {/* Text Container */}
                <div className="relative overflow-hidden">
                  <motion.span 
                    animate={{ y: isHovered ? '-100%' : '0%' }}
                    transition={{ duration: 0.4, ease: premiumEase }}
                    className="inline-block"
                  >
                    Contact Us
                  </motion.span>
                  <motion.span 
                    animate={{ y: isHovered ? '0%' : '100%' }}
                    transition={{ duration: 0.4, ease: premiumEase }}
                    className="absolute left-0 top-0 inline-block"
                  >
                    Contact Us
                  </motion.span>
                </div>

                {/* Underline 1: Flies out to the right INSTANTLY when hovered */}
                <motion.div 
                  animate={{ x: isHovered ? '101%' : '0%' }}
                  transition={{ 
                    duration: 0.3, 
                    ease: premiumEase,
                    // If hovered, delay is 0 (leaves immediately). If unhovered, it waits 0.15s before returning.
                    delay: isHovered ? 0 : 0.15 
                  }}
                  className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#454747]"
                />
                
                {/* Underline 2: Flies in from the left WITH A DELAY when hovered */}
                <motion.div 
                  animate={{ x: isHovered ? '0%' : '-101%' }}
                  transition={{ 
                    duration: 0.3, 
                    ease: premiumEase,
                    // If hovered, waits 0.15s before coming in. If unhovered, leaves immediately.
                    delay: isHovered ? 0.15 : 0 
                  }}
                  className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#454747]"
                />
              </motion.a>

            </motion.div>
          </div>

          {/* =========================================
              RIGHT COLUMN: LOGO GRID
          ========================================= */}
          <div className="md:col-start-7 md:col-span-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {logos.map((logo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
                  className="aspect-[4/3] bg-[#E3E4E3] rounded-sm flex items-center justify-center hover:bg-[#D5D7D5] transition-colors duration-300 cursor-pointer text-[#5C5F5F] hover:text-[#2A2A2A]"
                >
                  {logo}
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}