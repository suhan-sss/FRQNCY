'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Footer from "@/components/Lab/17_Footer"; // Adjust if your Footer path is different

// --- REUSABLE SECTION COMPONENT ---
// This keeps your code incredibly clean and handles the scroll animations automatically
const PolicySection = ({ title, children }: { title: string, children: React.ReactNode }) => {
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

export default function PrivacyPage() {
  return (
    <main className="w-full min-h-screen bg-[#F0F1F1] selection:bg-black selection:text-white flex flex-col">
      
      {/* =========================================
          HERO SECTION (Locks to bottom of screen)
      ========================================= */}
      {/* pt-32/pt-48 ensures the header doesn't cover the text! */}
      <section className="relative w-full min-h-[100vh] flex flex-col justify-end px-6 md:px-10 pb-8 md:pb-16 pt-32 md:pt-48">
        
        {/* Animated "PRIVACY" Heading */}
        <div className="overflow-hidden mb-6 md:mb-10 w-full">
          <motion.h1
            // Drops down from above (-y) and rotates perfectly onto the x-axis
            initial={{ opacity: 0, y: -150, rotate: 20 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="text-[14vw] md:text-[12vw] font-bold leading-[0.8] tracking-tighter text-[#2A2A2A] uppercase"
          >
            PRIVACY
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
            In Frequency Studio your privacy is important to us. This<br/> policy outlines how we collect, use, and protect your<br/> personal data when you interact with our website or services.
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
          POLICY CONTENT (Scrolls smoothly into view)
      ========================================= */}
      <section className="w-full  px-6 md:px-10 py-16 md:py-32 flex flex-col items-start md:items-start">
        
        <PolicySection title="Information We Collect">
          <p>
            We collect information in several ways, including when you visit our website, interact with our content, or use our services. The types of information we collect may include:
          </p>
          <ul className="list-disc pl-5 md:pl-8 flex flex-col gap-4">
            <li className="text-[#2A2A2A]">Personal Identification Information: Name, email address, phone number, etc.</li>
            <li className="text-[#2A2A2A]">Non-Personal Information:Browser type, IP address, location data, device information, and usage data.</li>
            <li className="text-[#2A2A2A]">Cookies and Tracking Technologies: We use cookies and other tracking technologies to enhance your user experience.</li>
          </ul>
        </PolicySection>

        <PolicySection title="How We Use Your Information">
          <p>We use the information we collect in the following ways:</p>
          <ul className="list-disc pl-5 md:pl-8 flex flex-col gap-4">
            <li>To provide, maintain, and improve our services.</li>
            <li>To communicate with you, respond to inquiries, and send relevant updates.</li>
            <li>To personalize and optimize your experience on our website.</li>
            <li>To comply with legal obligations and protect our rights.</li>
          </ul>
        </PolicySection>

        <PolicySection title="Data Protection & Security">
          <p>
            Your data is stored securely and is never sold or shared with third parties, except where necessary to provide our services or comply with legal obligations.
          </p>
          <p>
            We take appropriate measures to protect your personal data from unauthorized access, disclosure, alteration, and destruction. While we use commercially reasonable means to protect your information, no method of transmission over the internet or electronic storage is 100% secure.
          </p>
        </PolicySection>

        <PolicySection title="Your Rights">
          <p>Your Rights and Choices</p>
          <ul className="list-disc pl-5 md:pl-8 flex flex-col gap-4">
            <li className="text-[#2A2A2A]">Access: You can request a copy of the information we have about you.</li>
            <li className="text-[#2A2A2A]">Correction: You can correct or update any inaccurate or incomplete information.</li>
            <li className="text-[#2A2A2A]">Deletion:You can request that we delete your personal information, subject to certain limitations.</li>
            <li className="text-[#2A2A2A]">Opt-out of Communications: You can opt out of receiving marketing communications from us at any time.</li>
          </ul>
        </PolicySection>

        <PolicySection title="Changes To This Policy">
          <p>
            We may update this Privacy Policy from time to time. Please check back regularly for the latest version.
          </p>
        </PolicySection>

      </section>

      {/* --- FOOTER --- */}
      <Footer />

    </main>
  );
}