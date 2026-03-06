// components/testimonials/TestimonialsSection.tsx

import { TestimonialsScroller } from "./TestimonialScroller"

export const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-[#1e1b4b] via-slate-900 to-[#1e1b4b] text-white relative overflow-hidden">

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-violet-500 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl animate-float-delayed"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-violet-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Trusted by Thousands
          </h2>

          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Join students and professionals who trust our service
          </p>

        </div>

        <TestimonialsScroller />

      </div>

    </section>
  );
};