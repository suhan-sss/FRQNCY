import Hero from "@/components/Main/01_Hero";
import Manifesto from "@/components/Main/02_Manifesto";
import StudioMedia from "@/components/Main/03_StudioMedia";
import FeaturedWork from "@/components/Main/04_FeaturedWork";
import Projects from "@/components/Main/05_Projects";
import CreativeOutput from "@/components/Main/06_CreativeOutput";
import ServicesList from "@/components/Main/07_ServicesList"; 
import ServicesMenu from "@/components/Main/08_ServicesMenu"; 
import OurProcess from "@/components/Main/09_OurProcess"; 
import TrustedClient from "@/components/Main/10_TrustedClient";
import Partners from "@/components/Main/11_Partners";
import FAQ from "@/components/Main/12_FAQ";
import Pricing from "@/components/Main/13_Pricing";
import Testimonials from "@/components/Main/14_Testimonials";
import NextMove from "@/components/Main/15_NextMove";
import Studio from "@/components/Main/16_Studio";
import Footer from "@/components/Main/17_Footer";




export default function Home() {
  return (
    <main className="w-full flex flex-col items-center justify-center  overflow-x-clip">
      <Hero />
      <Manifesto />
      <StudioMedia />
      <FeaturedWork />
      <Projects />
      <CreativeOutput />
      <ServicesList /> 
      <ServicesMenu /> 
      <OurProcess /> 
      <TrustedClient />
      <Partners />
      <FAQ />
      <Pricing />
      <Testimonials />
      <NextMove />
      <Studio />
      <Footer/> 
      
      
      
    </main>
  );
}