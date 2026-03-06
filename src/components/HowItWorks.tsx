import React from 'react';
import { UploadCloud, CircleDollarSign, FileText } from 'lucide-react';
import { CardWorks } from './features/WorkingCard';
import { StartNowBtn } from './hero/HeroUpload';

interface StepData {
  num: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: string;
}

const steps: StepData[] = [
  {
    num: 1,
    title: 'Upload Your Document',
    description: 'Simply drag & drop or click to upload your document. We support PDF, DOC, DOCX, and TXT files.',
    icon: <UploadCloud size={32} className="text-white" />,
    delay: '0ms'
  },
  {
    num: 2,
    title: 'Pay Per Check',
    description: 'Only pay for what you use. Purchase check credits and use them anytime. No subscriptions required.',
    icon: <CircleDollarSign size={32} className="text-white" />,
    delay: '200ms'
  },
  {
    num: 3,
    title: 'Get Your Report',
    description: 'Receive a comprehensive AI + Similarity report with detailed analysis and actionable insights.',
    icon: <FileText size={32} className="text-white" />,
    delay: '400ms'
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50/30 dark:from-slate-900 dark:via-violet-950/30 dark:to-indigo-950/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 dark:opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-200 dark:bg-violet-800 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-200 dark:bg-indigo-800 rounded-full filter blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-600 dark:from-violet-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Get your plagiarism & AI check in three simple steps
          </p>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 lg:gap-12">
          {steps.map((step) => (

             <CardWorks key={step.num} style={{ animationDelay: step.delay }} icon={step.icon} title={step.title} description={step.description} num={step.num}/>
           
          ))}
        </div>
        <StartNowBtn title="Start Your Check Now"/>
       
      </div>
    </section>
  );
};