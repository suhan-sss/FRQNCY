'use client';

import React from 'react';
import { motion } from 'framer-motion';
// --- Make sure this path matches your Footer location! ---
import Footer from "@/components/Main/17_Footer"; 

// --- REUSABLE SECTION COMPONENT ---
const TermSection = ({ title, children }: { title: string, children: React.ReactNode }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mb-16 md:mb-24 w-full "
    >
      <h2 className="text-base md:text-xl font-bold text-[#2A2A2A] uppercase tracking-wide mb-6">
        {title}
      </h2>
      <div className="text-m md:text-lg font-medium text-[#5A5A5A] leading-relaxed flex flex-col gap-6">
        {children}
      </div>
    </motion.div>
  );
};

export default function TermsPage() {
  return (
    <main className="w-full min-h-screen bg-[#F0F1F1] selection:bg-black selection:text-white flex flex-col">
      
      {/* =========================================
          HERO SECTION (Locks to bottom of screen)
      ========================================= */}
      <section className="relative w-full min-h-[100vh] flex flex-col justify-end px-6 md:px-10 pb-16 md:pb-20 pt-32 md:pt-48">
        
        {/* Animated "TERMS" Heading */}
        <div className="overflow-hidden mb-6 md:mb-10 w-full">
          <motion.h1
            initial={{ opacity: 0, y: -150, rotate: 20 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="text-[14vw] md:text-[12vw] font-bold leading-[0.8] tracking-tighter text-[#2A2A2A] uppercase"
          >
            TERMS
          </motion.h1>
        </div>

        {/* Hero Description & Date */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 w-full">
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-3xl font-medium leading-tight text-[#5A5A5A] max-w-4xl"
          >
            By accessing or using the Sonance Studio<br/> website and services, you agree to be bound<br/> by the following terms and conditions.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:text-right"
          >
            <span className="font-bold text-[#2A2A2A] text-m md:text-xl uppercase tracking-wide">
              LAST UPDATED
            </span>
            <span className="font-bold text-[#838584] text-m md:text-xl">
              (Jan 5, 2025)
            </span>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          TERMS CONTENT (Scrolls smoothly into view)
      ========================================= */}
      <section className="w-full px-6 md:px-10 py-16 md:py-32 flex flex-col items-start md:items-start">
        
        <TermSection title="USE OF WEBSITE">
          <p>
            All content on this site — including visuals, text, and graphics — is the property of Sonance Studio and may not be reproduced or used without permission.
          </p>
        </TermSection>

        <TermSection title="PROJECT ENGAGEMENT">
          <p>When entering into a collaboration with us:</p>
          {/* THE FIX: Added "text-base md:text-xl" to scale down the uppercase letters */}
          <ul className="list-disc pl-5 md:pl-8 flex flex-col gap-4 text-m md:text-lg">
            <li className="uppercase tracking-wide">PROJECT SCOPES, TIMELINES, AND PRICING WILL BE OUTLINED IN A FORMAL AGREEMENT.</li>
            <li className="uppercase tracking-wide">A DEPOSIT MAY BE REQUIRED BEFORE PRODUCTION BEGINS.</li>
            <li className="uppercase tracking-wide">FINAL DELIVERABLES WILL BE SHARED UPON FULL PAYMENT.</li>
          </ul>
        </TermSection>

        <TermSection title="INTELLECTUAL PROPERTY">
          <p>
            We retain rights to any creative concepts or original work unless otherwise agreed in writing. Clients may use final assets as outlined in the usage terms agreed upon in the project contract.
          </p>
        </TermSection>

        <TermSection title="MODIFICATIONS">
          <p>
            We reserve the right to update these terms at any time. Continued use of our website or services constitutes acceptance of the new terms.
          </p>
        </TermSection>

      </section>

      {/* --- FOOTER --- */}
      <Footer />

    </main>
  );
}