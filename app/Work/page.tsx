import React from 'react';
import WorkGallery from '@/components/Work/01_WorkGallery';
import NextMove from '@/components/Work/02_NextMove';
import Lab from '@/components/Work/03_Lab';


import Footer from "@/components/Main/17_Footer";

export default function WorkPage() {
  return (
    <main className="w-full min-h-screen font-sans selection:bg-black selection:text-white bg-[#F0F1F1]">
      
      {/* NOTE: Since this component acts as a sticky scroll hero, 
        it naturally sits right below your Navigation Header!
      */}
      <WorkGallery />
      <NextMove/>
      <Lab/>


      <Footer/> 

      {/* Whatever content or Footer you place here below will automatically 
          slide up over the gallery when the horizontal scroll finishes! */}
          
    </main>
  );
}