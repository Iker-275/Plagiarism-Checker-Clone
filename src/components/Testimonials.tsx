import React from 'react';
import { Star } from 'lucide-react';

interface Testimonial {
  letter: string;
  name: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  { letter: 'S', name: 'Sarah Khan', quote: '"The pay-per-check model is perfect for students. Only pay when I need it!"' },
  { letter: 'A', name: 'Ali Raza', quote: '"The AI + Similarity combo report is exactly what I needed. Worth every penny!"' },
  { letter: 'E', name: 'Emily Watson', quote: '"Fast and accurate results. The detailed reports helped me improve my writing."' },
  { letter: 'J', name: 'John Doe', quote: '"Great value for money. The flexible pricing works perfectly for occasional use."' },
  { letter: 'A', name: 'Aisha Ahmed', quote: '"Finally a service that combines AI detection with plagiarism check. Game changer!"' },
  { letter: 'O', name: 'Omar Malik', quote: '"Super convenient! Buy credits and use them whenever I need to check my work."' },
  { letter: 'Z', name: 'Zainab Farooq', quote: '"Best investment for my thesis. The detailed reports helped me improve my writing."' },
  { letter: 'D', name: 'David Smith', quote: '"Professional service at affordable prices. Highly recommend!"' },
  { letter: 'S', name: 'Sarah Khan', quote: '"The pay-per-check model is perfect for students. Only pay when I need it!"' },
  { letter: 'A', name: 'Ali Raza', quote: '"The AI + Similarity combo report is exactly what I needed. Worth every penny!"' },
  { letter: 'E', name: 'Emily Watson', quote: '"Fast and accurate results. The detailed reports helped me improve my writing."' },
  { letter: 'J', name: 'John Doe', quote: '"Great value for money. The flexible pricing works perfectly for occasional use."' },
  { letter: 'A', name: 'Aisha Ahmed', quote: '"Finally a service that combines AI detection with plagiarism check. Game changer!"' },
  { letter: 'O', name: 'Omar Malik', quote: '"Super convenient! Buy credits and use them whenever I need to check my work."' },
  { letter: 'Z', name: 'Zainab Farooq', quote: '"Best investment for my thesis. The detailed reports helped me improve my writing."' },
  { letter: 'D', name: 'David Smith', quote: '"Professional service at affordable prices. Highly recommend!"' }
];

export const Testimonials: React.FC = () => {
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
        <div className="overflow-hidden mask-gradient">
          <div className="flex animate-scroll-infinite gap-6 hover:pause-animation">
            {testimonials.map((test, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-md text-white px-8 py-6 rounded-2xl shadow-xl min-w-[350px] border border-slate-700/50 hover:border-violet-500/50 hover:bg-slate-800/70 transition-all duration-300 group">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-indigo-500 rounded-full flex items-center justify-center text-lg font-bold mr-4 group-hover:scale-110 transition-transform">
                    {test.letter}
                  </div>
                  <div>
                    <p className="font-bold text-lg">{test.name}</p>
                    <div className="flex justify-center text-amber-400 mt-2">
                      <Star size={16} className="fill-current" />
                      <Star size={16} className="fill-current" />
                      <Star size={16} className="fill-current" />
                      <Star size={16} className="fill-current" />
                      <Star size={16} className="fill-current" />
                    </div>
                  </div>
                </div>
                <p className="text-slate-300 italic leading-relaxed">{test.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};