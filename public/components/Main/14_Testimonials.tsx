'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

// --- TESTIMONIAL DATA ---
const testimonials = [
  {
    id: 0,
    image: "/Main/25.jpg",
    quote: "Working with Frequency Studio felt like a true collaboration. They didn’t just deliver what we asked—they elevated our vision into something more thoughtful, refined, and bold.",
    name: "ALEXANDRA PIERCE",
    title: "Brand Manager at Nova Co."
  },
  {
    id: 1,
    image: "/Main/26.jpg",
    quote: "FRQNCY blends strategy with bold creativity. They turned our ideas into a cohesive, compelling digital presence.",
    name: "MARCUS LEE",
    title: "Founder, Echo Labs"
  },
  {
    id: 2,
    image: "/Main/27.jpg",
    quote: "Their insight and dedication made a huge impact—we felt heard, supported, and inspired every step of the way.",
    name: "SARAH HAYDEN",
    title: "Creative Director"
  },
  {
    id: 3,
    image: "/Main/28.jpg",
    quote: "Working with FRQNCY was transformative—their clarity and creativity elevated our brand beyond expectations.",
    name: "JULIAN REYES",
    title: "Head of Product, Shift Digital"
  }
];

// A static, natural-looking audio wave pattern so it doesn't jitter wildly when re-rendering
const wavePattern = [20, 35, 50, 80, 100, 70, 40, 20, 30, 60, 90, 60, 30, 20, 40, 70, 50, 30, 20, 35, 65, 85, 100, 75, 45, 25, 30, 50, 80, 55, 35, 20, 40, 70, 90, 60, 40, 20, 30, 50];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const fadeUpConfig = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="w-full bg-[#F0F1F1] text-[#2A2A2A] py-20 md:py-32 overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8">
        
        {/* HEADER SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 md:mb-24 items-end">
          <motion.div {...fadeUpConfig} className="md:col-span-7">
            <h2 className="text-[18vw] md:text-[9vw] font-bold leading-[0.85] tracking-tighter uppercase">
              HUMAN <br /> SIGNAL
            </h2>
          </motion.div>
          
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.1, duration: 0.8 }}
            className="md:col-span-5 flex justify-end items-end pb-2 md:pb-4"
          >
            <p className="font-semibold text-[#5C5F5F] text-sm md:text-lg">(What Our Client Say)</p>
          </motion.div>
        </div>

        {/* TESTIMONIAL CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
          
          {/* LEFT: CLIENT IMAGES GRID */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.2, duration: 0.8 }}
            className="md:col-span-5"
          >
            <div className="grid grid-cols-2 gap-4 p-4 bg-[#E5E6E4] rounded-[4px]">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id} 
                  // Active image is clear, inactive ones are faded and grayscale!
                  className={`relative aspect-square overflow-hidden rounded-[2px] transition-all duration-500 ${
                    currentIndex === index ? 'opacity-100 grayscale-0' : 'opacity-40 grayscale'
                  }`}
                >
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: QUOTE & CONTROLS */}
          <motion.div 
            {...fadeUpConfig} transition={{ delay: 0.3, duration: 0.8 }}
            // FIX: This container now has a fixed minimum height and is explicitly set to `relative`
            className="md:col-span-7 relative flex flex-col min-h-[420px] md:min-h-[400px] mt-8 md:mt-0"
          >
            
            <div className="text-[#E5E6E4] text-[120px] leading-none absolute -top-8 -left-8 select-none z-0">
              “
            </div>
            
            {/* CROSSFADING CONTENT (Quote + Wave + Name) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                // FIX: `absolute inset-0` stretches this invisible box to fill the parent.
                // `flex-col` pushes the Name/Title to the absolute bottom using `mt-auto`.
                className="absolute inset-0 flex flex-col z-10"
              >
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight pt-4">
                  {currentTestimonial.quote}
                </h3>
                
                {/* mt-auto forces the waveform and name down to the floor */}
                <div className="mt-auto">
                  {/* Static Waveform Graphic */}
                  <div className="flex items-end gap-[3px] h-8 mb-8 opacity-20">
                    {wavePattern.map((height, i) => (
                      <div
                        key={i}
                        className="w-[2px] bg-[#2A2A2A] rounded-t-sm"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>

                  {/* Name & Title */}
                  {/* pr-[160px] prevents long names from overlapping the buttons */}
                  <div className="pb-2 md:pb-4 pr-[150px] md:pr-[180px]">
                    <h4 className="text-base md:text-lg font-bold uppercase tracking-wide text-[#2A2A2A]">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-[#5C5F5F] text-sm md:text-base font-semibold">
                      {currentTestimonial.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* THE STATIC BUTTONS */}
            {/* FIX: Because they are absolutely positioned to the bottom-right, they sit perfectly 
                on the same line as the Name/Title, and NEVER move or fade! */}
            <div className="absolute bottom-2 md:bottom-4 right-0 flex gap-2 md:gap-4 z-20">
              <button 
                onClick={handlePrev}
                className="w-14 h-14 md:w-16 md:h-16 bg-[#E5E6E4] hover:bg-[#D8D9D8] flex items-center justify-center transition-colors rounded-[2px]"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button 
                onClick={handleNext}
                className="w-14 h-14 md:w-16 md:h-16 bg-[#E5E6E4] hover:bg-[#D8D9D8] flex items-center justify-center transition-colors rounded-[2px]"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#2A2A2A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

          </motion.div>
          
        </div>
      </div>
    </section>
  );
}