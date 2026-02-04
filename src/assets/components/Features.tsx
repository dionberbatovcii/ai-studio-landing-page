import React from 'react';
import { Section } from './ui/Section';
import { FEATURES } from '../../../constants';

export const Features: React.FC = () => {
  return (
    <Section id="why-us" className="bg-zorux-dark border-t border-white/5">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Why Zorux AI</h2>
        <p className="text-gray-400 max-w-2xl text-lg">
          We don't sell templates. We engineer growth infrastructure.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
            <feature.icon className="w-8 h-8 text-zorux-purple mb-4" />
            <h4 className="text-xl font-display font-bold mb-2">{feature.title}</h4>
            <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};