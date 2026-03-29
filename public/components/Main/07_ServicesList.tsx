'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';

export default function ServiceList() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  /* -------------------------
     IMAGE OPEN / CLOSE
  -------------------------- */

 // Horizontal: opens first
const horizontalInset = useTransform(
  scrollYProgress,
  [0.05, 0.3, 0.75, 0.95],
  ["50%", "0%", "0%", "50%"]
);

// Vertical: stays fixed at 300px until horizontal fully opens
// then expands upward and downward
const verticalInset = useTransform(
  scrollYProgress,
  [0.05, 0.3, 0.55, 0.75, 0.95],
  [
    "calc(50% - 150px)", // 300px slit
    "calc(50% - 150px)", // wait for horizontal
    "0%",                // fully open vertically
    "0%",                // stay open
    "50%"                // collapse
  ]
);


  const clipPath = useMotionTemplate`
    inset(${verticalInset} ${horizontalInset} ${verticalInset} ${horizontalInset})
  `;

  /* -------------------------
     TEXT PREMIUM ANIMATION
  -------------------------- */

 /* -------------------------
   TEXT (STRICTLY AFTER IMAGE FULLY OPEN)
-------------------------- */

/* -------------------------
   TEXT PERFECTLY SYNCED WITH IMAGE
-------------------------- */

// Image fully open between 0.35 and 0.75
const serviceOpacity = useTransform(
  scrollYProgress,
  [0.34, 0.36, 0.74, 0.76],
  [0, 0, 0, 0]
);

// Slight zoom while visible
const serviceScale = useTransform(
  scrollYProgress,
  [0.36, 0.74],
  [1, 1]
);

// Slide up when collapsing
const serviceY = useTransform(
  scrollYProgress,
  [0.34, 0.9],
  [0, 0]
);



  return (
    <section
      ref={containerRef}
      className="relative w-full h-[500vh] bg-[rgb(240,241,241)]"
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#F0F1F1]">

        {/* IMAGE LAYER */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 w-full h-full z-10 will-change-transform"
        >
          <Image
            src="/Main/10.jpg"
            alt="Service Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>

        {/* TEXT LAYER */}
        <div className="absolute inset-0 z-[200] flex items-center justify-center pointer-events-none px-4">

          <motion.h2
            style={{
              opacity: serviceOpacity,
              scale: serviceScale,
              y: serviceY
            }}
            className="text-[8vw] md:text-[6vw] font-bold tracking-tight uppercase text-center text-white mix-blend-difference will-change-transform"
          >
            Service
          </motion.h2>

        </div>

      </div>
    </section>
  );
}
