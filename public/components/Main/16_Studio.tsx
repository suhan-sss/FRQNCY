'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link'; // <-- ADDED THIS IMPORT
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Studio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // We use a ref to track mouse position to completely avoid React re-renders, 
  // keeping the animation running at a perfect 60fps.
  const mouseRef = useRef({ x: -1000, y: -1000 });

  // --- SCROLL ANIMATION ---
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"] 
  });

  // Scales fully from 0 (invisible in the dead center) to 1 (full size) 
  // so it looks like it's coming straight out at the user.
  const scale = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);

  // --- MOUSE TRACKING ---
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current = { 
      x: e.clientX - rect.left, 
      y: e.clientY - rect.top 
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -1000, y: -1000 }; 
  };

  // --- DOT GRID CANVAS ENGINE ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#2A2A2A';

      const spacing = 35; 
      const radius = 150; 
      const { x: mx, y: my } = mouseRef.current;

      const startX = Math.max(0, Math.floor((mx - radius) / spacing) * spacing);
      const endX = Math.min(canvas.width, Math.ceil((mx + radius) / spacing) * spacing);
      const startY = Math.max(0, Math.floor((my - radius) / spacing) * spacing);
      const endY = Math.min(canvas.height, Math.ceil((my + radius) / spacing) * spacing);

      for (let x = startX; x <= endX; x += spacing) {
        for (let y = startY; y <= endY; y += spacing) {
          
          const dx = mx - x;
          const dy = my - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < radius) {
            const size = 4 * (1 - dist / radius);
            
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-[200vh] bg-[#F0F1F1]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Removed cursor-crosshair here so it stays normal! */}
      <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden cursor-default">
        
        {/* THE CANVAS DOT GRID */}
        <canvas 
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        />

        {/* THE TEXT REVEAL */}
        <motion.div 
          style={{ scale }}
          // CHANGED: Removed 'pointer-events-none' so the hover states trigger properly
          className="flex items-center gap-4 md:gap-8 z-10"
        >
          <div className="w-8 md:w-16 h-[3px] bg-[#2A2A2A]"></div>
          
          {/* CHANGED: Wrapped in Link to /Studio, added group-hover opacity & cursor-pointer */}
          <Link href="/Studio" className="cursor-pointer group outline-none">
            <h2 className="text-[13vw] md:text-[10vw] font-bold tracking-tighter text-[#2A2A2A] uppercase m-0 leading-none group-hover:opacity-60 transition-opacity duration-300">
              STUDIO
            </h2>
          </Link>

          <div className="w-8 md:w-16 h-[3px] bg-[#2A2A2A]"></div>
        </motion.div>

      </div>
    </section>
  );
}