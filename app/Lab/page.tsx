import React from 'react';
import LabHero from '@/components/Lab/01_LabHero';
import LabImageSequence from '@/components/Lab/02_LabImageSequence';
import Footer from "@/components/Lab/17_Footer";

export default function LabPage() {
  return (
    // CHANGED: Added pt-20 md:pt-24 to protect your content from hiding under a fixed global header!
    // Added background color and selection styling back to match your components.
    <main className="w-full min-h-screen font-sans bg-[#F0F1F1] pt-20 md:pt-24 selection:bg-black selection:text-white">
      <LabHero />
      <LabImageSequence />
      <Footer /> 
    </main>
  );
}