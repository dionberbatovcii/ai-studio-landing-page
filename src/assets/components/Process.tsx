import React from 'react';
import { Section } from './ui/Section';
import { PROCESS_STEPS } from '../../../constants';

export const Process: React.FC = () => {
  return (
    <Section id="process" className="bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 text-center">How It Works</h2>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -ml-[0.5px]" />

          <div className="space-y-12">
            {PROCESS_STEPS.map((step, index) => (
              <div key={step.number} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-black border-2 border-zorux-purple rounded-full -translate-x-1/2 mt-1.5 z-10" />

                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 px-0 md:px-8">
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-start' : 'md:items-end'}`}>
                    <span className="text-6xl font-tech font-bold text-white/5 mb-4">{step.number}</span>
                    <h3 className="text-2xl font-display font-bold mb-2">{step.title}</h3>
                    <p className={`text-gray-400 leading-relaxed ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Empty Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};