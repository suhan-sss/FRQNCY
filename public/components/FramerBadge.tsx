// components/FramerBadge.tsx
import React from 'react';
import Link from 'next/link';

export default function FramerBadge() {
  return (
    <Link 
      href="https://framer.com" 
      target="_blank" 
      rel="noopener noreferrer"
      // THE FIX: Changed "flex" to "hidden md:flex"
      className="fixed bottom-6 right-6 z-[100] bg-white px-4 py-2 rounded-md shadow-md text-xs font-bold tracking-wide hidden md:flex items-center gap-2 text-black hover:scale-105 transition-transform duration-200"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#2A2A2A" stroke="#2A2A2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="feather feather-framer">
        <path d="M5 16V9h14V2H5l14 14h-7m-7 0l7 7v-7m-7 0h7"/>
      </svg>
      Made in Framer
    </Link>
  );
}