'use client';
 
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import AboutUs from '@/components/AboutUs';
import WhatWeDo from '@/components/WhatWeDo';
import Blog from '@/components/Blog';
import CTA from '@/components/CTA';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
 
export default function Home() {
  const [isClient, setIsClient] = useState(false);
 
  useEffect(() => {
    setIsClient(true);
   
    // Initialize animations and sliders when component mounts
    if (typeof window !== 'undefined') {
      // Initialize WOW.js for animations
      if (window.WOW) {
        new window.WOW().init();
      }
     
      // Initialize Swiper for sliders
      if (window.Swiper) {
        // Hero slider
        new window.Swiper('.hero-slider', {
          loop: true,
          autoplay: {
            delay: 5000,
            disableOnInteraction: false,
          },
          pagination: {
            el: '.hero-pagination',
            clickable: true,
          },
        });
 
        // Process slider
        new window.Swiper('.home2-process-slider', {
          slidesPerView: 1,
          spaceBetween: 30,
          loop: true,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          breakpoints: {
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 2,
            },
          },
        });
      }
    }
  }, []);
 
 
    return (
      <main className="main">
        <Header />
        <Hero />
        <HowItWorks />
        <AboutUs />
        <WhatWeDo />
        <Blog />
        <CTA />
        <FAQ />
        <Footer />
      </main>
    );
 
 
}
 
 