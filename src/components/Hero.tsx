import React from 'react';
import { CheckCircle2, UploadCloud, ArrowRight, Shield, CreditCard, Lock } from 'lucide-react';
import { HeroCardAd, HeroCardWhy } from './hero/HeroCardAd';
import { HeroCardUploadBtn } from './hero/HeroUpload';
import { PaymentButton, PaymentOption, PricingButton } from './hero/HeroPayment';
import {CheckoutCard} from './hero/CheckoutCard';






export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-violet-50/50 to-indigo-50/50 dark:from-slate-900 dark:via-violet-950/50 dark:to-indigo-950/50">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-200/50 dark:bg-violet-800/30 rounded-full filter blur-3xl animate-blob"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-indigo-200/50 dark:bg-indigo-800/30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-200/50 dark:bg-purple-800/30 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f01a_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f01a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b40_1px,transparent_1px),linear-gradient(to_bottom,#1e293b40_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6 animate-fade-in">
              <img
                alt="PLAGIARISM CHECKER"
                className="mx-auto lg:mx-0 w-48 lg:w-56 rounded-2xl hover:scale-105 transition-transform duration-500"
                src=""
                // src="https://originalitypro.com/static/media/logo.1131d5ae26e67c0ee07a.png"
              />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 animate-fade-in-up">
              <span className="text-slate-800 dark:text-white">Plagiarism</span>
              <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 dark:from-violet-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent"> & AI Detection</span>
            </h1>

            <div className="flex justify-center lg:justify-start mb-6 animate-fade-in-up delay-200">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-100 to-indigo-100 dark:from-violet-900/50 dark:to-indigo-900/50 border border-violet-300 dark:border-violet-700 text-violet-800 dark:text-violet-300 px-4 py-1.5 rounded-full font-semibold text-sm">
                <CheckCircle2 size={16} />
                $2-$3 per check - Volume discounts available
              </div>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6 animate-fade-in-up delay-400">
              <HeroCardAd title="TEST" />
              <HeroCardAd title="AI + SIMILARITY" />
              <HeroCardAd title="PAY PER CHECK" />
              <HeroCardAd title="INSTANT REPORTS" />
            </div>

            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8 animate-fade-in-up delay-600">
              Upload your document and get a comprehensive <span className="text-violet-600 dark:text-violet-400 font-semibold">AI + Similarity report</span>.
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold"> Pay only for what you use</span> — buy credits and check documents anytime.
            </p>

            <HeroCardUploadBtn title="Upload Your Document" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-in-up delay-1000">
              <HeroCardWhy h1="50K+" h2="Documents Checked" />
              <HeroCardWhy h1="10K+" h2="Happy Users" />
              <HeroCardWhy h1="Fast" h2="Instant Results" />

            </div>
          </div>

          <CheckoutCard/>

          

        </div>
      </div>
    </section>
  );
};