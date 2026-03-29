'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';

// --- THE CRUMPLED PAPER UNFOLD ---
const CrumpledImage = ({ src }: { src: string }) => {
  const crumpledStart = "polygon(50% 48%, 52% 49%, 54% 49%, 53% 50%, 55% 52%, 52% 53%, 50% 54%, 47% 52%, 45% 51%, 46% 50%, 45% 48%, 48% 47%)";
  const crumpledMid1  = "polygon(50% 35%, 60% 45%, 75% 40%, 65% 50%, 80% 65%, 55% 70%, 50% 80%, 35% 65%, 20% 60%, 35% 50%, 25% 40%, 40% 35%)";
  const crumpledMid2  = "polygon(50% 10%, 70% 30%, 90% 20%, 80% 50%, 100% 80%, 60% 90%, 50% 100%, 20% 85%, -10% 70%, 20% 50%, 0% 20%, 30% 10%)";
  const crumpledEnd   = "polygon(50% -50%, 150% -20%, 200% -30%, 180% 50%, 210% 120%, 150% 140%, 50% 150%, -50% 130%, -80% 110%, -10% 50%, -40% -10%, -10% -30%)";

  return (
    <AnimatePresence>
      <motion.div
        key={src} 
        initial={{ clipPath: crumpledStart, filter: "brightness(1.5)", zIndex: 10 }}
        animate={{ 
          clipPath: [crumpledStart, crumpledMid1, crumpledMid2, crumpledEnd],
          filter: ["brightness(1.5)", "brightness(1.2)", "brightness(1)", "brightness(1)"],
          zIndex: 10 
        }}
        exit={{ zIndex: 0 }} 
        transition={{ duration: 1.2, ease: [0.25, 1, 0.3, 1], times: [0, 0.4, 0.7, 1] }}
        className="absolute inset-0 w-full h-full"
      >
        <Image 
          src={src}
          alt="Pricing Tier Background"
          fill
          className="object-cover"
          priority
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default function Pricing() {
  const [billing, setBilling] = useState<'project' | 'monthly'>('project');
  const [seoActive, setSeoActive] = useState(false);

  const [isContactHovered, setIsContactHovered] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const premiumEase = [0.76, 0, 0.24, 1];

  let currentPrice = 0;
  let seoPrice = 0;
  let currentImage = "";

  if (billing === 'project') {
    currentPrice = seoActive ? 6000 : 4000;
    seoPrice = 2000;
    currentImage = seoActive ? "/Main/24.jpg" : "/Main/22.jpg";
  } else {
    currentPrice = seoActive ? 3000 : 2000;
    seoPrice = 1000;
    currentImage = seoActive ? "/Main/24.jpg" : "/Main/23.jpg";
  }

  const animatedPrice = useMotionValue(currentPrice);
  const displayPrice = useTransform(animatedPrice, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(animatedPrice, currentPrice, {
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1], 
    });
    return controls.stop;
  }, [currentPrice, animatedPrice]);

  const fadeUpConfig = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const audiences = [
    { count: 1, text: "Creative agencies" },
    { count: 2, text: "Portfolio sites" },
    { count: 3, text: "Campaign microsites" },
    { count: 4, text: "Early-stage startups" }
  ];

  return (
    <section className="w-full bg-[#F0F1F1] text-[#2A2A2A] py-20 md:py-32 overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* HEADER SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <motion.div {...fadeUpConfig} className="md:col-span-7">
            <h2 className="text-[18vw] md:text-[9vw] font-bold leading-[0.85] tracking-tighter uppercase">
              FLEXIBLE <br /> PRICE
            </h2>
          </motion.div>
          
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.1, duration: 0.8 }}
            className="md:col-span-5 flex justify-between items-end pb-2 md:pb-4"
          >
            <p className="font-semibold text-[#5C5F5F] text-lg md:text-xl max-w-[280px] leading-snug">
              Flexible pricing crafted <br /> for every stage of growth.
            </p>
            <p className="font-semibold text-[#5C5F5F] text-sm md:text-base">(Pricing)</p>
          </motion.div>
        </div>

        {/* 3-COLUMN CONTENT GRID 
            CHANGED: Increased min-h from [650px] to [670px] for approx +3% height
        */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-stretch min-h-[670px]">
          
          {/* LEFT: INTERACTIVE IMAGE & FROSTED CARD 
              CHANGED 1: md:col-span-5 -> md:col-span-6 (Wider by ~10% relative to total)
              CHANGED 2: h-[600px] -> h-[620px] (Taller on mobile by ~3%)
          */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.2, duration: 0.8 }}
            className="md:col-span-6 relative w-full h-[620px] md:h-full bg-[#E5E6E4] rounded-[4px] overflow-hidden"
          >
            <CrumpledImage src={currentImage} />

            <div className="absolute top-[20px] bottom-[20px] left-[20px] right-[20px] md:left-[60px] md:right-[60px] z-20 bg-white/60 backdrop-blur-2xl border border-white/40 p-6 md:p-8 flex flex-col justify-between shadow-2xl rounded-[4px]">
              <div>
                <div className="w-full h-[4px] mb-8 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(to right, #2A2A2A 0, #2A2A2A 1px, transparent 1px, transparent 8px)" }} />
                <ul className="space-y-4 font-semibold text-[#2A2A2A] text-sm md:text-base">
                  {['WebGL / Creative dev', 'Full animation system', '3D / experimental builds', 'Multi-page site', '2–4 week timeline'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10A10 10 0 0 1 2 12 10 10 0 0 1 12 2z" opacity="0.5"/></svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <div className="w-full h-[4px] mb-6 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(to right, #2A2A2A 0, #2A2A2A 1px, transparent 1px, transparent 8px)" }} />
                <div className="flex items-end justify-between mb-6">
                  <h3 className="text-5xl md:text-6xl font-bold tracking-tighter flex">
                    $<motion.span>{displayPrice}</motion.span>
                  </h3>
                  <span className="font-semibold text-[#5C5F5F] pb-2">/{billing === 'project' ? 'Project' : 'Monthly'}</span>
                </div>

                <motion.button 
                  onMouseEnter={() => setIsBtnHovered(true)}
                  onMouseLeave={() => setIsBtnHovered(false)}
                  className="w-full relative flex items-center justify-center cursor-pointer bg-[#2A2A2A] text-white py-4 rounded-[4px] overflow-hidden"
                >
                  <div className="relative h-6 w-full overflow-hidden flex items-center justify-center">
                    <motion.span 
                      animate={{ y: isBtnHovered ? '-120%' : '0%', opacity: isBtnHovered ? 0 : 1 }}
                      transition={{ duration: 0.4, ease: premiumEase }}
                      className="absolute inset-0 flex items-center justify-center font-bold text-sm tracking-wide"
                    >
                      Get Started
                    </motion.span>
                    <motion.span 
                      animate={{ y: isBtnHovered ? '0%' : '120%', opacity: isBtnHovered ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: premiumEase }}
                      className="absolute inset-0 flex items-center justify-center font-bold text-sm tracking-wide text-gray-300"
                    >
                      Get Started
                    </motion.span>
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* MIDDLE: THE DOT LIST 
              CHANGED: md:col-span-3 -> md:col-span-2 (Reduced width to compensate for larger image)
          */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.3, duration: 0.8 }}
            className="md:col-span-2 flex flex-col justify-end h-full"
          >
            <div className="w-full flex flex-col">
              {audiences.map((item, index) => (
                <div key={index} className={`flex justify-between items-end py-3 border-b border-[#C5C7C7]`}>
                  <div className="flex gap-1 pb-[2px]">
                    {[...Array(item.count)].map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#838584]" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#2A2A2A] text-sm tracking-tight">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: THE CONTROL PANEL BOX (Unchanged span: 4) */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.4, duration: 0.8 }}
            className="md:col-span-4 flex flex-col justify-between h-full bg-[#E1E3E3] p-6 md:p-8 rounded-[4px]"
          >
            
            <div className="mb-12">
              <p className="font-semibold text-[#2A2A2A] mb-3">Need Customize Scope?</p>
              <motion.a 
                href="#" 
                onMouseEnter={() => setIsContactHovered(true)}
                onMouseLeave={() => setIsContactHovered(false)}
                className="relative inline-flex flex-col overflow-hidden font-bold text-[#2A2A2A] pb-[2px] cursor-pointer text-lg"
              >
                <div className="relative overflow-hidden">
                  <motion.span animate={{ y: isContactHovered ? '-100%' : '0%' }} transition={{ duration: 0.4, ease: premiumEase }} className="inline-block">Contact Us</motion.span>
                  <motion.span animate={{ y: isContactHovered ? '0%' : '100%' }} transition={{ duration: 0.4, ease: premiumEase }} className="absolute left-0 top-0 inline-block">Contact Us</motion.span>
                </div>
                <motion.div animate={{ x: isContactHovered ? '101%' : '0%' }} transition={{ duration: 0.4, ease: premiumEase, delay: isContactHovered ? 0 : 0.2 }} className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#2A2A2A]" />
                <motion.div initial={{ x: '-101%' }} animate={{ x: isContactHovered ? '0%' : '-101%' }} transition={{ duration: 0.4, ease: premiumEase, delay: isContactHovered ? 0.2 : 0 }} className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#2A2A2A]" />
              </motion.a>
            </div>

            <div className="flex flex-col">
              <div className="w-full bg-[#D5D7D7] p-1.5 flex cursor-pointer rounded-[4px] mb-4">
                <button 
                  onClick={() => {
                    setBilling('project');
                    setSeoActive(false); 
                  }}
                  className={`flex-1 py-3 text-sm font-bold transition-all cursor-pointer duration-300 rounded-[2px] ${billing === 'project' ? 'bg-[#F0F1F1] shadow-sm text-[#2A2A2A]' : 'text-[#838584] hover:text-[#2A2A2A]'}`}
                >
                  Project
                </button>
                <button 
                  onClick={() => {
                    setBilling('monthly');
                    setSeoActive(false); 
                  }}
                  className={`flex-1 py-3 text-sm font-bold transition-all cursor-pointer duration-300 rounded-[2px] ${billing === 'monthly' ? 'bg-[#F0F1F1] shadow-sm text-[#2A2A2A]' : 'text-[#838584] hover:text-[#2A2A2A]'}`}
                >
                  Monthly
                </button>
              </div>

              <div 
                onClick={() => setSeoActive(!seoActive)}
                className={`w-full p-6 cursor-pointer transition-all duration-300 rounded-[4px] border ${seoActive ? 'bg-[#F0F1F1] border-[#2A2A2A] shadow-md' : 'bg-transparent border-[#C5C7C7] hover:border-[#838584]'}`}
              >
                <h4 className="font-bold text-[#2A2A2A] mb-2">SEO & Launch Strategy</h4>
                <p className="font-semibold text-[#5C5F5F] text-sm leading-relaxed mb-8 max-w-[95%]">
                  Set up for discoverability — includes on-page SEO, metadata, analytics, and indexing support.
                </p>
                <div className="w-full flex justify-end">
                  <span className="text-3xl font-bold text-[#2A2A2A] tracking-tight">
                    +${seoPrice}
                  </span>
                </div>
              </div>
            </div>

          </motion.div>
          
        </div>
      </div>
    </section>
  );
}