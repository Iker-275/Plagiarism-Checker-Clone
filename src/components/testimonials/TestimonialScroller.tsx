// components/testimonials/TestimonialsScroller.tsx

import { TestimonialCard } from "./TestimonialCard";
import { testimonials } from "./TestimonialData";

export const TestimonialsScroller = () => {

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="overflow-hidden mask-gradient">

      <div className="flex gap-6 animate-scroll-infinite hover:[animation-play-state:paused]">

        {duplicatedTestimonials.map((test, idx) => (
          <TestimonialCard key={idx} testimonial={test} />
        ))}

      </div>

    </div>
  );
};