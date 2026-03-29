import React from 'react';

 {/* NOt need header beacuse i have been added to layout.tsx page already.!! */ }
 {/* NOt need header beacuse i have been added to layout.tsx page already.!! */ }
import StudioHero from '@/components/Studio/01_StudioHero';
import StudioContent from '@/components/Studio/02_StudioContent';

 {/* from main page */ }import TrustedClient from "@/components/Main/10_TrustedClient";
 {/* from main page */ }import Partners from "@/components/Main/11_Partners";


import StudioTeam from '@/components/Studio/03_StudioTeam';
import StudioLead from '@/components/Studio/04_StudioLead';


 {/* from main page */ }import NextMove from "@/components/Main/15_NextMove";


import Work from "@/components/Studio/05_Work";



 {/* from main page */ }import Footer from "@/components/Main/17_Footer";

export default function StudioPage() {
  return (
    // 2. The Main Page Content
    <main className="w-full min-h-screen font-sans selection:bg-black selection:text-white">
      
      {/* Section 1:The F-S Sticky Video Hero */}
      <StudioHero />
      <StudioContent/>


        {/* from main page */ }    <TrustedClient />
         {/* from main page */ }    <Partners />


    <StudioTeam />
    <StudioLead/>




        {/* from main page */ }     <NextMove />
        {/* from main page */ }     <Work />
        {/* from main page */ }     <Footer/> 

    </main>
  );
}