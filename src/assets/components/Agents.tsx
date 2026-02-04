import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { AGENTS } from '../../../constants';

export const Agents: React.FC = () => {
  return (
    <Section id="agents" className="bg-zorux-dark">
      <div className="mb-16 md:text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The AI Agents We Build</h2>
        <p className="text-gray-400 text-lg">
          Not generic chatbots. We deploy specialized agents that work together as one unified intelligent system for your business.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {AGENTS.map((agent, index) => (
          <motion.div
            key={agent.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group glass-panel p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-zorux-purple/30"
          >
            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <agent.icon className="w-7 h-7 text-zorux-purple" />
            </div>
            <h3 className="text-xl font-display font-semibold mb-3">{agent.title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm">{agent.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};