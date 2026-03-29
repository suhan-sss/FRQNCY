import React from 'react';
import ContactHero from '@/components/Contact/01_ContactHero';
import ContactForm from '@/components/Contact/02_ContactForm';
import Footer from "@/components/Lab/17_Footer";

export default function ContactPage() {
  return (
    // Clean and simple again! The layout.tsx handles the scrolling now.
    <main className="w-full min-h-screen font-sans bg-[#F0F1F1] selection:bg-black selection:text-white">
      <ContactHero />
      <ContactForm />
      <Footer /> 
    </main>
  );
}