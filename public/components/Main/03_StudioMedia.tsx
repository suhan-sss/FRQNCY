'use client';

import React, { useState, useRef } from 'react'; 
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion'; 

// Smooth easing curve
const easeCurve = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeCurve } }
};

export default function StudioMedia() {
  const [isHovered, setIsHovered] = useState(false);

  // 1. Create a reference to track when this section is on the screen (Added <HTMLElement> for TypeScript)
  const sectionRef = useRef<HTMLElement>(null);

  // 2. Track the scroll progress (0 = entering screen, 1 = leaving screen)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // 3. Map the scroll progress to pixel values (Parallax Effect)
  // Image 1 starts 80px down, and moves to 80px up
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -180]);
  
  // Image 2 starts 80px up, and moves to 80px down (opposite direction)
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -180]);

  return (
    // FIXED: Added ref={sectionRef} right here!
    <section ref={sectionRef} className="w-full bg-[rgb(240,241,241)] px-6 md:px-10 py-24 flex flex-col gap-24 md:gap-32 overflow-hidden text-[#333333]">
      
      {/* --- 1. MEDIA SECTION (50/50 SPLIT) --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.2 }}
        // On mobile it stacks (flex-col), on desktop it sits side-by-side (flex-row)
        className="flex flex-col md:flex-row w-full gap-6 md:gap-5"
      >
        
        {/* --- LEFT HALF: TWO IMAGES (50% Width) --- */}
       {/* --- LEFT HALF: TWO IMAGES (50% Width) --- */}
        <div className="w-full md:w-1/2 flex gap-5">
          
          {/* Image 1: Creative Process */}
          <motion.div variants={fadeUp} className="w-1/2 flex flex-col gap-4">
            
            {/* 1. STABLE OUTER CONTAINER */}
            <div className="relative w-full h-[300px] overflow-hidden ">
              {/* 2. MOVING INNER CONTAINER */}
              <motion.div style={{ y: y1 }} className="absolute -top-[100px] -bottom-[100px] left-0 right-0">
                <Image 
                  src="/Main/2.jpg" 
                  alt="Creative Process" 
                  fill 
                  // ADDED: scale-[1.2] zooms the image in by 20% for a closer look!
                  className="object-cover scale-[1.2]" 
                />
              </motion.div>
            </div>
            
            <p className="text-sm font-semibold tracking-wide">Creative Process</p>
          </motion.div>

          {/* Image 2: Studio Culture */}
          <motion.div variants={fadeUp} className="w-1/2 flex flex-col gap-4">
            
            {/* 1. STABLE OUTER CONTAINER */}
            <div className="relative w-full h-[300px] overflow-hidden ">
              {/* 2. MOVING INNER CONTAINER */}
              <motion.div style={{ y: y2 }} className="absolute -top-[100px] -bottom-[100px] left-0 right-0">
                <Image 
                  src="/Main/3.jpg" 
                  alt="Studio Culture" 
                  fill 
                  // ADDED: scale-[1.2] zooms the image in by 20% for a closer look!
                  className="object-cover scale-[1.2]" 
                />
              </motion.div>
            </div>
            
            <p className="text-sm font-semibold tracking-wide">Studio Culture</p>
          </motion.div>

        </div>
        {/* --- RIGHT HALF: ONE VIDEO (50% Width) --- */}
        <motion.div variants={fadeUp} className="w-full md:w-1/2 flex flex-col gap-4">
          {/* HEIGHT IS SET HERE: h-[500px] */}
          <div className="relative w-full h-[500px]   overflow-hidden flex items-center justify-center">
            {/* Auto-playing, looping, muted video tag */}
            <video 
              autoPlay loop muted playsInline 
              className="absolute inset-0 w-full h-full object-cover mix-blend-multiply"
            >
              <source src="/Main/main_video.mp4" type="video/mp4" />
            </video>
            
          </div>
        </motion.div>

      </motion.div>

      {/* --- 2. TEXT & ANIMATED BUTTON --- */}
     {/* --- 2. TEXT & ANIMATED BUTTON --- */}
      <motion.div 
        initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}
        transition={{ staggerChildren: 0.15 }}
        // CHANGED: Replaced Grid with Flexbox and added justify-between
        className="flex flex-col md:flex-row justify-between gap-8 md:gap-12 w-full items-start"
      >
        
        {/* Left: Small Title */}
        {/* Made this side take up roughly 1/3 of the space on desktop */}
        <motion.div variants={fadeUp} className="w-full md:w-1/3">
          <p className="text-sm md:text-base font-bold tracking-wide text-[#5C5F5F]">
            Strategy beyond trends
          </p>
        </motion.div>

        {/* Right: Text + Button */}
        {/* Made this side take up roughly half the space, pushed to the right */}
        <motion.div variants={fadeUp} className="w-full md:w-1/2 lg:w-[55%] flex flex-col gap-8 md:gap-8 items-start">
          <h3 className="text-2xl md:text-4xl lg:text-3xl font-semibold leading-[1.15] tracking-tight max-w-2xl text-[#454747]">
            Every decision we make is intentional crafted for enduring impact, not fleeting noise, ensuring our work stands the test of time.
          </h3>
          <p className="text-base md:text-lg font-bold leading-relaxed text-[#5C5F5F] max-w-xl">
            Independent creative studio shaping brands, motion systems, and visual identities. We move across mediums from screen to space translating cultural frequencies into immersive design experiences
          </p>

          {/* --- THE CUSTOM ANIMATED BUTTON --- */}
          <motion.button 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative flex items-center justify-between gap-4 bg-[#2A2A2A] text-white px-3 py-2 rounded-md overflow-hidden min-w-[240px]"
          >
            <div className="relative h-6 w-full overflow-hidden flex items-center">
              <motion.span 
                animate={{ y: isHovered ? '-120%' : '0%', rotate: isHovered ? -20 : 0, opacity: isHovered ? 0 : 1 }}
                transition={{ duration: 0.5, ease: easeCurve }}
                className="absolute inset-0 flex items-center font-bold tracking-widest text-sm origin-left"
              >
                GET TO KNOW MORE
              </motion.span>

              <motion.span 
                animate={{ y: isHovered ? '0%' : '120%', rotate: isHovered ? 0 : 30, opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.5, ease: easeCurve }}
                className="absolute inset-0 flex items-center font-bold tracking-widest text-sm text-gray-300 origin-left"
              >
                GET TO KNOW MORE
              </motion.span>
            </div>

            <div className="relative w-6 h-4 flex items-center justify-end shrink-0">
              <motion.div 
                animate={{ scaleX: isHovered ? 3 : 1, opacity: isHovered ? 0 : 1 }}
                transition={{ duration: 0.3 }}
                className="w-3 h-3 rounded-full bg-gray-400 absolute right-0"
              />
              <motion.div 
                animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
                transition={{ duration: 0.3, delay: isHovered ? 0.1 : 0 }}
                className="flex gap-[2px] absolute right-0"
              >
                <div className="w-1 h-3.5 bg-gray-300 rounded-sm"></div>
                <div className="w-1 h-3.5 bg-gray-300 rounded-sm"></div>
                <div className="w-1 h-3.5 bg-gray-300 rounded-sm"></div>
                <div className="w-1 h-3.5 bg-gray-300 rounded-sm"></div>
              </motion.div>
            </div>
          </motion.button>
          
        </motion.div>
      </motion.div>
    </section>
  );
}