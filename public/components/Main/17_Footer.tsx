'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
// THE FIX: Import usePathname so we know what page we are currently on!
import { usePathname } from 'next/navigation';

// --- ROLLING TEXT LINK COMPONENT ---

// --- FRAMER MOTION ROLLING TEXT LINK ---
// --- FRAMER MOTION ROLLING TEXT LINK ---
const AnimatedLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname(); // Gets the current URL
  const premiumEase = [0.16, 1, 0.3, 1]; 

  // THE FIX: The custom click handler!
  const handleClick = (e: React.MouseEvent) => {
    // If the link matches our current page...
    if (pathname === href) {
      e.preventDefault(); // Stop Next.js from ignoring the click
      window.scrollTo({ top: 0, behavior: 'smooth' }); // Smoothly scroll to the top!
    }
  };

  return (
    <Link 
      href={href} 
      onClick={handleClick} // Attach our new click logic
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden block w-fit"
    >
      <motion.span 
        animate={{ y: isHovered ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: premiumEase }}
        className="inline-block text-[#2A2A2A]"
      >
        {children}
      </motion.span>
      
      <motion.span 
        animate={{ y: isHovered ? '0%' : '100%' }}
        transition={{ duration: 0.4, ease: premiumEase }}
        className="absolute left-0 top-0 inline-block text-[#838584]"
      >
        {children}
      </motion.span>
    </Link>
  );
};

export default function Footer() {
  const fadeUpConfig = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  };

  // 3D Swing Animation Configuration
  const swingConfig = {
    initial: { 
      opacity: 0, 
      rotateX: -80, // Pushes the bottom edge deep into the background (Z-axis)
      y: 40 
    },
    whileInView: { 
      opacity: 1, 
      rotateX: 0, // Swings it completely flat to the screen
      y: 0 
    },
    viewport: { once: true, margin: "-10%" },
    transition: { 
      duration: 1.2, 
      ease: [0.25, 1, 0.3, 1], // Custom curve for a heavy, satisfying swing
      delay: 0.2
    }
  };

  return (
   <section className="relative w-full bg-[#F0F1F1] z-[250] text-[#2A2A2A] pt-20 md:pt-32 overflow-hidden">
    
    <div className="w-full  mx-auto px-4 md:px-10 flex flex-col justify-between h-full">
        
        {/* =========================================
            TOP ROW: LINKS & IMAGE
        ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-12 mb-8 md:mb-16">
          
          {/* Navigation Links - CHANGED TO AnimatedLink */}
          <motion.div 
            {...fadeUpConfig} 
            className="md:col-span-3 flex flex-col gap-2 font-bold text-lg tracking-wide"
          >
            <AnimatedLink href="/">INDEX</AnimatedLink>
            <AnimatedLink href="/Studio">STUDIO</AnimatedLink>
            <AnimatedLink href="/Work">WORK</AnimatedLink>
            <AnimatedLink href="/Lab">LAB</AnimatedLink>
            <AnimatedLink href="/Contact">CONTACT</AnimatedLink>
          </motion.div>

          {/* Secondary Links - CHANGED TO AnimatedLink */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.1, duration: 0.6 }}
            className="md:col-span-3 flex flex-col gap-2 font-bold text-lg tracking-wide"
          >
            <AnimatedLink href="/404">404</AnimatedLink>
            <AnimatedLink href="/Privacy">PRIVACY</AnimatedLink>
            <AnimatedLink href="/Terms">TERMS</AnimatedLink>
            <AnimatedLink href="/Templates">BUY TEMPLATE</AnimatedLink>
          </motion.div>

          {/* Feature Image */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.2, duration: 0.8 }}
            className="md:col-span-6 relative w-full h-[200px] md:h-[300px] bg-[#E5E6E4] rounded-[4px] overflow-hidden"
          >
            {/* Replace this path with your actual image path for the controller */}
            <Image 
              src="/Main/29.jpg" 
              alt="Footer feature visual"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* =========================================
            MIDDLE ROW: CONTACT INFO & SOCIALS
        ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-end mb-16 md:mb-24">
          
          {/* Email Section */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.3, duration: 0.8 }}
            className="md:col-span-6 flex flex-col"
          >
            <span className="font-bold text-[#838584] text-sm uppercase tracking-wide mb-2">GET IN TOUCH</span>
            <a 
              href="mailto:hello@frqncy.studio" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight hover:opacity-70 transition-opacity"
            >
              hello@frqncy.studio
            </a>
          </motion.div>

          {/* Location & Socials */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.4, duration: 0.8 }}
            className="md:col-span-6 flex flex-col justify-end w-full"
          >
            <div className="flex justify-between items-end border-b border-[#C5C7C7] py-3">
              <span className="font-bold text-[#838584] text-sm md:text-base uppercase tracking-wide">BASED IN</span>
              <span className="font-bold text-[#2A2A2A] text-sm md:text-base">New York, Independent Studio</span>
            </div>
            <div className="flex justify-between items-end border-b border-[#C5C7C7] py-3">
              <span className="font-bold text-[#838584] text-sm md:text-base uppercase tracking-wide">SOCIALS</span>
              <div className="font-bold text-[#2A2A2A] text-sm md:text-base flex gap-1.5">
                <Link href="#" className="hover:text-[#838584] transition-colors">INSTAGRAM</Link> / 
                <Link href="#" className="hover:text-[#838584] transition-colors">X</Link> / 
                <Link href="#" className="hover:text-[#838584] transition-colors">LINKEDIN</Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =========================================
            BOTTOM ROW: 3D SWINGING "FRQNCY"
        ========================================= */}
        {/* The 'perspective' class here is the secret to making 3D transforms look realistic! */}
    {/* =========================================
            BOTTOM ROW: 3D SWINGING "FRQNCY"
        ========================================= */}
        {/* THE FIX: Changed 'justify-center' to 'justify-start' to align it to the left edge */}
        <div className="w-full flex items-end justify-start perspective-[1200px] overflow-hidden pb-4 md:pb-4">
          <motion.h1 
            {...swingConfig}
            // THE FIX: Changed to 'top left' so the 3D swing hinges from the left side
            style={{ transformOrigin: 'top left' }}
            // THE FIX: Changed 'text-center' to 'text-left'
            className="text-[15.5vw] md:text-[17vw] xl:text-[340px] font-bold leading-[0.75] tracking-tighter text-[#2A2A2A] uppercase w-full text-left"
          >
            FRQNCY
          </motion.h1>
        </div>

      </div>
    </section>
  );
}