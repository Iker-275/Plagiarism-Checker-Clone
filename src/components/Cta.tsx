import React from 'react';
import { UploadCloud } from 'lucide-react';
import { StartNowCta } from './hero/HeroUpload';

export const Cta: React.FC = () => {


  return (
    <section className="py-24 bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-600 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Check Your Document?</h2>
        <p className="text-xl text-violet-100 mb-10 max-w-2xl mx-auto">
          Upload now and receive your comprehensive AI + Similarity report. Pay only for what you use — no subscriptions required.
        </p>
        <StartNowCta title="Upload & Get Report"/>
        
        <p className="text-violet-200 mt-6 text-sm">
          During high traffic periods, processing may take up to 1 hour
        </p>
      </div>
    </section>
  );
};