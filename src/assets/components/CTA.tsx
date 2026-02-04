import React from 'react';
import { Section } from './ui/Section';
import { GlowButton } from './ui/GlowButton';

export const CTA: React.FC = () => {
  return (
    <Section id="contact" className="py-32">
      <div className="glass-panel p-12 md:p-20 rounded-3xl border border-white/10 text-center relative overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-zorux-purple/20 blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 blur-[100px] translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight">
            Turn Your Website Into An <br/>
            <span className="text-zorux-purple">Intelligent Business System</span>
          </h2>
          
          <p className="text-xl text-gray-400 font-light">
            Stop losing leads to slow response times and manual follow-ups.
          </p>

          <div className="flex flex-col items-center gap-6 pt-8">
            <GlowButton className="w-full sm:w-auto text-lg px-12 py-5" icon>
              Book a Demo
            </GlowButton>
            
            <p className="text-sm text-gray-500">
              DM us "AI" or schedule a call to see how your system could work.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};