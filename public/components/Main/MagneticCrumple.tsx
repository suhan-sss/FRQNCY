'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

// --- GRID CONFIGURATION ---
const COLS = 8;
const ROWS = 7;
const PIECE_W = 100; // Width of each individual slice
const PIECE_H = 100; // Height of each individual slice
const TOTAL_W = COLS * PIECE_W; // 400px total width
const TOTAL_H = ROWS * PIECE_H; // 300px total height

// IMPORTANT: This is the exact path to your shape image in the public folder
const IMAGE_SRC = "/Main/100.jpg"; 

// --- THE PHYSICS & SLICE COMPONENT ---
const MagneticPiece = ({ 
  col, 
  row, 
  mouseX, 
  mouseY 
}: { 
  col: number, 
  row: number, 
  mouseX: any, 
  mouseY: any 
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Calculate the base static position for this slice in the grid
  const baseX = col * PIECE_W;
  const baseY = row * PIECE_H;

  // Calculate distance from the mouse to the exact center of this specific slice
  const distance = useTransform([mouseX, mouseY], ([mx, my]) => {
    if (mx === -100) return 1000; 
    const centerX = baseX + (PIECE_W / 2); 
    const centerY = baseY + (PIECE_H / 2); 
    const dx = mx - centerX;
    const dy = my - centerY;
    return Math.sqrt(dx * dx + dy * dy);
  });

  // MAGNETIC REPULSION MATH: Push pieces away if the mouse gets within 250px
  const magneticForce = useTransform(distance, [0, 250], [1.5, 0]);

  // Calculate how far to push the piece on the X axis
  const pushX = useTransform([mouseX, distance, magneticForce], ([mx, dist, force]) => {
    if (dist === 0 || mx === -1000) return 0;
    const centerX = baseX + (PIECE_W / 2);
    const dx = centerX - mx; // Direction away from mouse
    return (dx / dist) * (force * 100); // 100 is the maximum push distance outward
  });

  // Calculate how far to push the piece on the Y axis
  const pushY = useTransform([mouseY, distance, magneticForce], ([my, dist, force]) => {
    if (dist === 0 || my === -1000) return 0;
    const centerY = baseY + (PIECE_H / 2);
    const dy = centerY - my; // Direction away from mouse
    return (dy / dist) * (force * 100); 
  });

  // Apply fluid spring physics to the pushing motion
  const smoothX = useSpring(pushX, { stiffness: 120, damping: 14, mass: 0.6 });
  const smoothY = useSpring(pushY, { stiffness: 120, damping: 14, mass: 0.6 });
  
  // Add a natural rotation to the pieces as they fly away
  const smoothRotate = useSpring(
    useTransform(pushX, [-100, 100], [-25, 25]), 
    { stiffness: 120, damping: 14 }
  );

  return (
    <motion.div
      ref={ref}
      style={{
        position: 'absolute',
        left: baseX,
        top: baseY,
        x: smoothX,
        y: smoothY,
        rotate: smoothRotate,
        width: PIECE_W,
        height: PIECE_H,
      }}
      // This is the magic part: it hides the rest of the large image, keeping only the 100x100 slice
      className="overflow-hidden"
    >
      {/* THE IMAGE CROpper: 
          We render the full 400x300 image inside this 100x100 box.
          Then we use absolute positioning with negative values to shift it, 
          so only the correct section shows through the mask! 
      */}
      <div 
        className="absolute pointer-events-none" 
        style={{
          width: TOTAL_W,
          height: TOTAL_H,
          left: -baseX,
          top: -baseY,
        }}
      >
        <Image 
          src={IMAGE_SRC} 
          alt={`shape-slice-${col}-${row}`} 
          fill 
          className="object-contain" 
          priority
        />
      </div>
    </motion.div>
  );
};

// --- THE MAIN CONTAINER COMPONENT ---
export default function MagneticCrumple() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Global mouse coordinates
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Update mouse coordinates relative to the bounding container
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Reset pieces when the mouse leaves the area
  const handleMouseLeave = () => {
    mouseX.set(-1000);
    mouseY.set(-1000);
  };

  // Generate the 4x3 grid array
  const pieces = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      pieces.push({ id: `${col}-${row}`, col, row });
    }
  }

  return (
    <section className="w-full bg-[#F0F1F1] py-32 flex flex-col items-center justify-center min-h-[30vh] overflow-hidden">
      
     

      {/* The Interaction Zone */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-[500px] h-[400px] flex items-center justify-center cursor-default"
      >
        {/* The precise bounding box holding the base 400x300 image grid */}
        <div 
          className="relative" 
          style={{ width: TOTAL_W, height: TOTAL_H }}
        >
          {pieces.map((piece) => (
            <MagneticPiece 
              key={piece.id} 
              col={piece.col} 
              row={piece.row} 
              mouseX={mouseX} 
              mouseY={mouseY} 
            />
          ))}
        </div>
      </div>
      
    </section>
  );
}