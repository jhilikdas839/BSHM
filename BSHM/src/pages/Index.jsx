import React from 'react'
import Hero from "../components/Hero";
import TopBar from '../components/TopBar';
import EnquiryCard from '../components/EnquiryCard';
import Partners from '../components/Partners';
import Programs from '../components/Programs';
import PlacementCarousel from '../components/PlacementCarousel';
import WhyChoose from '../components/WhyChoose';
import FAQ from '../components/FAQ';

const Index = () => {
  return (
    <div>

      {/* 🔥 TOP BAR */}
     

      {/* HERO */}
      <section id="home" className="scroll-mt-20">
        <Hero />
      </section>

       <TopBar />

      {/* ENQUIRY */}
      <section id="enquiry" className="scroll-mt-20">
        <EnquiryCard />
      </section>

      {/* PARTNERS */}
      <section id="partners" className="scroll-mt-20">
        <Partners />
      </section>

      {/* COURSES */}
      <section id="courses" className="scroll-mt-20">
        <Programs />
      </section>

      {/* PLACEMENT */}
      <section id="placement" className="scroll-mt-20">
        <PlacementCarousel />
      </section>

      {/* ABOUT / WHY CHOOSE */}
      <section id="about" className="scroll-mt-20">
        <WhyChoose />
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20">
        <FAQ />
      </section>

    </div>
  )
}

export default Index