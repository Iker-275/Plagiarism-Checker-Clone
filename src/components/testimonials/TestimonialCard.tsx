// components/testimonials/TestimonialCard.tsx

import { Star } from "lucide-react";
import { Testimonial } from "./TestimonialData";

interface Props {
  testimonial: Testimonial;
}

export const TestimonialCard: React.FC<Props> = ({ testimonial }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md text-white px-8 py-6 rounded-2xl shadow-xl min-w-[350px] border border-slate-700/50 hover:border-violet-500/50 hover:bg-slate-800/70 transition-all duration-300 group">

      <div className="flex items-center mb-4">

        <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-indigo-500 rounded-full flex items-center justify-center text-lg font-bold mr-4 group-hover:scale-110 transition-transform">
          {testimonial.letter}
        </div>

        <div>
          <p className="font-bold text-lg">{testimonial.name}</p>

          <div className="flex text-amber-400 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="fill-current" />
            ))}
          </div>
        </div>

      </div>

      <p className="text-slate-300 italic leading-relaxed">
        {testimonial.quote}
      </p>

    </div>
  );
};