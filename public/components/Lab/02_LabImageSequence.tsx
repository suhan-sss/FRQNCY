'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function LabImageSequence() {
  // Manually defining the exact list of images so Next.js renders them predictably every time
  const images = [
    "/Main/14.jpg",
    "/Lab/2.jpg",
    "/Lab/3.jpg",
    "/Lab/4.jpg",
    "/Lab/5.jpg",
    "/Lab/6.jpg",
    "/Lab/7.jpg",
    "/Lab/8.jpg",
    "/Lab/9.jpg",
    "/Lab/10.jpg",
    "/Lab/11.jpg",
    "/Lab/12.jpg",
    "/Lab/13.jpg",
    "/Lab/14.jpg"
  ];

  return (
    <section className="relative w-full bg-transparent pt-10 pb-16 flex flex-col items-center gap-8 md:gap-12 z-50">
      
      {images.map((src, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          // Positive 100px margin forces the animation to trigger early before it gets stuck!
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[85vw] md:w-[60vw] z-[60] h-[50vh] md:h-[80vh] rounded-lg overflow-hidden bg-[#E5E6E4] "
        >
          <Image
            src={src}
            alt={`Lab Concept ${index + 1}`}
            fill
            className="object-cover object-center"
            // Prioritize loading the first two images immediately for speed
            priority={index < 2}
          />
        </motion.div>
      ))}

    </section>
  );
}