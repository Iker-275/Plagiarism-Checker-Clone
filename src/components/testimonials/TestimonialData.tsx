// components/testimonials/testimonialsData.ts

export interface Testimonial {
  letter: string;
  name: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  { letter: 'S', name: 'Sarah Khan', quote: '"The pay-per-check model is perfect for students. Only pay when I need it!"' },
  { letter: 'A', name: 'Ali Raza', quote: '"The AI + Similarity combo report is exactly what I needed. Worth every penny!"' },
  { letter: 'E', name: 'Emily Watson', quote: '"Fast and accurate results. The detailed reports helped me improve my writing."' },
  { letter: 'J', name: 'John Doe', quote: '"Great value for money. The flexible pricing works perfectly for occasional use."' },
  { letter: 'A', name: 'Aisha Ahmed', quote: '"Finally a service that combines AI detection with plagiarism check. Game changer!"' },
  { letter: 'O', name: 'Omar Malik', quote: '"Super convenient! Buy credits and use them whenever I need to check my work."' },
  { letter: 'Z', name: 'Zainab Farooq', quote: '"Best investment for my thesis. The detailed reports helped me improve my writing."' },
  { letter: 'D', name: 'David Smith', quote: '"Professional service at affordable prices. Highly recommend!"' }
];