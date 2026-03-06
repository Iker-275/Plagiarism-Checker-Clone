import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { MobileNav } from '../components/MobileNav';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { HowItWorks } from '../components/HowItWorks';
import { Testimonials } from '../components/Testimonials';
import { Cta } from '../components/Cta';
import { CheckoutProvider } from '../context/CheckoutContext';

// const Home: React.FC = () => {
const Home = () => {

  return (
    <div className="flex flex-col lg:flex-row min-h-screen overflow-x-hidden">
      <Sidebar />
      <MobileNav />
      <div className="hidden lg:block flex-shrink-0 w-20"></div>
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <main className="bg-white dark:bg-slate-900 transition-colors duration-300">
          <CheckoutProvider>
            <Hero />
          </CheckoutProvider>
          <Features />
          <HowItWorks />
          <Testimonials />
          <Cta />
        </main>
      </div>
    </div>
  );
};

export default Home;