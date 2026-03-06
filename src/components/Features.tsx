import React from 'react';
import { Monitor, CircleDollarSign, Lock } from 'lucide-react';
import { CardFeature } from './features/FeatureCard';

interface FeatureData {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: FeatureData[] = [

  {
    title: 'AI + Similarity',
    description: 'Combined report detects both AI content and plagiarism',
    icon: <Monitor size={32} className="text-violet-600 dark:text-violet-400" />
  },
  {
    title: 'Pay Per Check',
    description: '$2-$3 per check with volume discounts. No subscriptions required.',
    icon: <CircleDollarSign size={32} className="text-violet-600 dark:text-violet-400" />
  },
  {
    title: '100% Secure',
    description: 'Your documents are encrypted and deleted after processing',
    icon: <Lock size={32} className="text-violet-600 dark:text-violet-400" />
  }
];

 export const Features: React.FC = () => {


  return (
    <section className="py-24 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-600 via-indigo-500 to-purple-600 dark:from-violet-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
            Why Choose OriginalityPro?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Get accurate results with flexible pricing and advanced detection technology
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <CardFeature key ={idx}icon={feat.icon}  title={feat.title} description={feat.description}/>
          ))}
        </div>
      </div>
    </section>
  );
};