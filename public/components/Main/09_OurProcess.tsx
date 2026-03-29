'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

// --- DATA ---
const processSteps = [
  {
    num: "01",
    title: "Discover",
    desc: "We dive deep into your brand, goals, and audience to uncover insights that guide meaningful decisions. Every great solution starts with asking the right questions.",
    img: "/Main/17.jpg" 
  },
  {
    num: "02",
    title: "Define",
    desc: "We distill our findings into a clear, strategic foundation outlining objectives, challenges, and direction. Clarity at this stage ensures purpose throughout.",
    img: "/Main/18.jpg"
  },
  {
    num: "03",
    title: "Design",
    desc: "With a defined vision, we begin crafting visual and interactive concepts that align function with emotion translating strategy into striking design.",
    img: "/Main/19.jpg"
  },
  {
    num: "04",
    title: "Develop",
    desc: "We bring ideas to life through clean, scalable code and refined systems ensuring seamless performance across all devices and platforms.",
    img: "/Main/20.jpg"
  },
  {
    num: "05",
    title: "Deliver",
    desc: "We finalize and launch the product with precision, ensuring quality and consistency. From handoff to support, we ensure everything works beautifully.",
    img: "/Main/21.jpg"
  }
];

export default function OurProcess() {
  const [isHovered, setIsHovered] = useState(false);
  const easeCurve = [0.76, 0, 0.24, 1]; 

  // --- REUSABLE ANIMATION CONFIG ---
  // This makes elements start 40px down and invisible, then float up into place
  const fadeUpConfig = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" }, // Triggers slightly before it hits the center of the screen
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section className="w-full bg-[#F0F1F1] text-[#2A2A2A]">
      
      {/* =========================================
          PAGE 1: OVERVIEW SECTION
      ========================================= */}
     {/* =========================================
          PAGE 1: OVERVIEW SECTION
      ========================================= */}
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8 py-16 md:py-24">
        
        {/* Changed from Grid to Flex with justify-between */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-56 w-full">
          
          {/* LEFT COLUMN (Takes up about 45% of the screen on desktop) */}
          <motion.div {...fadeUpConfig} className="w-full md:w-[45%] flex flex-col">
            
            {/* The 4 Rectangles Icon */}
            <div className="flex gap-[3px] mb-8">
              <div className="w-[7px] h-5 bg-[#2A2A2A]"></div>
              <div className="w-[7px] h-5 bg-[#2A2A2A]"></div>
              <div className="w-[7px] h-5 bg-[#2A2A2A]"></div>
              <div className="w-[7px] h-5 bg-[#2A2A2A]"></div>
            </div>

            <p className="font-bold text-[#5C5F5F] mb-6">(Our Process)</p>
            
            {/* Adjusted image wrapper to your preferred height setup */}
            <div className="relative w-full h-[300px] md:h-[400px]  mb-8 rounded-sm overflow-hidden">
              <Image 
                src="/Main/16.jpg" 
                alt="Our Process Overview"
                fill
                className="object-cover object-top"
              />
            </div>

            {/* List */}
            <ul className="flex flex-col w-full">
              {processSteps.map((step, idx) => (
                <li 
                  key={idx} 
                  className={`flex justify-between items-center py-4 font-bold text-sm md:text-base text-[#2A2A2A] ${
                    idx === 0 ? 'border-t border-b' : 'border-b'
                  } border-[#C5C7C7]`}
                >
                  <span>({step.num})</span>
                  <span className="uppercase">{step.title}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT COLUMN (Takes up about 50% of the screen on desktop) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            // Added md:pt-20 to push the text down slightly so it aligns perfectly with the image like your screenshot
            className="w-full md:w-[50%] flex flex-col md:pt-20"
          >
            <h2 className="text-[10vw] md:text-[5vw] leading-[1.05] font-semibold text-[#2A2A2A] tracking-tight mt-[-30] mb-10">
              We uncover bold ideas and shape them into clear, strategic concepts for impactful digital experiences.
            </h2>
            
            {/* THE ANIMATED BUTTON */}
            <motion.button 
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group relative flex items-center justify-between gap-4 bg-[#2A2A2A] text-white px-4 py-2 rounded-sm overflow-hidden w-fit min-w-[260px]"
            >
              <div className="relative h-6 w-full overflow-hidden flex items-center">
                <motion.span 
                  animate={{ y: isHovered ? '-120%' : '0%', rotate: isHovered ? -20 : 0, opacity: isHovered ? 0 : 1 }}
                  transition={{ duration: 0.5, ease: easeCurve }}
                  className="absolute inset-0 flex items-center font-semibold tracking-widest text-sm origin-left"
                >
                  START YOUR PROJECT
                </motion.span>

                <motion.span 
                  animate={{ y: isHovered ? '0%' : '120%', rotate: isHovered ? 0 : 30, opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: easeCurve }}
                  className="absolute inset-0 flex items-center font-semibold tracking-widest text-sm text-gray-300 origin-left"
                >
                  START YOUR PROJECT
                </motion.span>
              </div>

              <div className="relative w-6 h-4 flex items-center justify-end shrink-0">
                <motion.div 
                  animate={{ scaleX: isHovered ? 3 : 1, opacity: isHovered ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="w-3 h-3 rounded-full bg-white absolute right-0 origin-right"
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
          
        </div>
      </div>
      <hr className="w-full border-t border-[#C5C7C7]" />

      {/* =========================================
          PAGES 2-6: INDIVIDUAL STEPS
      ========================================= */}
      {processSteps.map((step, index) => (
        <React.Fragment key={index}>
          <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-14">
            
            {/* Top Text Grid */}
            <motion.div {...fadeUpConfig} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 mb-8 md:mb-12">
              
              <div className="md:col-span-2">
                <h3 className="text-2xl md:text-3xl text-[#454747] font-bold">{step.num}</h3>
              </div>
              
              <div className="md:col-span-4">
                <h3 className="text-2xl md:text-3xl text-[#454747] font-bold">{step.title}</h3>
              </div>
              
             <div className="md:col-span-6 mt-4 md:mt-0">
                {/* REMOVED: transform-[-100px] (which isn't valid Tailwind anyway) */}
                {/* ADDED: indent-[80px] md:indent-[120px] */}
                <p className="text-2xl md:text-3xl indent-[80px] md:indent-[120px] font-bold text-[#454747]">
                    {step.desc}
                </p>
            </div>

            </motion.div>

            {/* Bottom Image Grid (Staggers slightly after the text) */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8"
            >
              <div className="md:col-start-7 md:col-span-6">
                <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden">
                  <Image 
                    src={step.img}
                    alt={step.title}
                    fill
                    className=" object-cover object-top "
                  />
                </div>
              </div>
            </motion.div>

          </div>

          <hr className="w-full border-t border-[#C5C7C7]" />
        </React.Fragment>
      ))}

    </section>
  );
}