'use client';
import dynamic from "next/dynamic";
import Hero from "@/components/Home/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import React from "react";

const ServiceSection = dynamic(() => import("@/components/Home/Service/ServiceSection"));
const WhyUs = dynamic(() => import("@/components/webdesign/whyus/whyus"));
const WhyChooseUs = dynamic(() => import("@/components/Home/WhyChooseUs/WhyChooseUs"));
const FreeConsultationSection = dynamic(() => import("@/components/Home/Consultation/FreeConsultationSection"));
const MarketingSection = dynamic(() => import("@/components/aboutus/marketing/marketing"));
const ContactUs = dynamic(() => import("@/components/aboutus/contactus/contactus"));
const DigitalAgency = dynamic(() => import("@/components/aboutus/digital/digital"));
const ValuesAndCulture = dynamic(() => import("@/components/aboutus/value/value"));
const Approach = dynamic(() => import("@/components/aboutus/approach/approach"));
const Footer = dynamic(() => import("@/components/Footer/Footer"));

const page = () => {
  return (
    <div className="w-screen h-screen overflow-x-hidden  ">
      <Navbar/>
      <Hero/>
      <ServiceSection/>
      <WhyUs/>
      <WhyChooseUs/>
      <FreeConsultationSection/>
      <MarketingSection/>
      <ContactUs/>
      <DigitalAgency/>
      <ValuesAndCulture/>
      <Approach/>
      <Footer/>
    </div>
  );
};

export default page;
