'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function ContactHero() {
  return (
    // min-h-[110vh] gives it that extra tall, premium scroll feel
    // items-end pushes the content to the bottom of this tall section
    <section className="relative w-full min-h-[120vh] flex flex-col justify-end px-6 md:px-10 pb-10 md:pb-16 bg-[#F0F1F1]">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
        
        {/* --- LEFT: MASSIVE HEADING & PARAGRAPH --- */}
        <div className="md:col-span-8 flex flex-col">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[20vw] md:text-[11vw] font-semibold leading-[0.85]  text-[#2A2A2A] uppercase mb-8"
          >
            CONTACT
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-3xl font-medium leading-snug text-[#5A5A5A] max-w-3xl"
          >
            Whether you have a fully formed idea or<br/> just a spark of inspiration, we're here to help<br/> you shape it into something exceptional.
          </motion.p>
        </div>

        {/* --- RIGHT: HERO IMAGE --- */}
        {/* Added justify-start md:justify-end so the box aligns perfectly */}
        <div className="md:col-span-4 w-full h-full flex items-end justify-start md:justify-end mt-10 md:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            // THE FIX: Exact width and height! Change these numbers to whatever you like.
            // Example: w-[400px] h-[300px], or w-[100%] h-[250px]
            className="relative w-[260px] h-[320px] bg-[#E5E6E4] rounded-[4px] overflow-hidden"
          >
            <Image 
              src="/Contact/hero.jpg" 
              alt="Contact visual" 
              fill 
              className="object-cover" 
              priority
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}