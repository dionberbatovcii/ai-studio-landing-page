import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { GlowButton } from './ui/GlowButton';

export const Hero: React.FC = () => {
  return (
    <Section className="min-h-screen flex items-center pt-32 pb-20">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-zorux-purple/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[0%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[100px] rounded-full" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zorux-purple/30 bg-zorux-purple/10">
            <span className="w-2 h-2 rounded-full bg-zorux-purple animate-pulse" />
            <span className="text-xs font-mono text-zorux-purple tracking-widest uppercase">System Operational</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            AI-Built <br />
            Business <span className="text-transparent bg-clip-text bg-gradient-to-r from-zorux-purple to-white">Systems</span> <br />
            That Run Your Growth
          </h1>
          
          <p className="text-lg text-gray-400 max-w-xl leading-relaxed font-light">
            We design full-stack websites powered by AI agents that capture leads, manage bookings, automate conversations, and continuously improve business operations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <GlowButton icon onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Book a Demo
            </GlowButton>
            <GlowButton variant="outline" onClick={() => document.getElementById('system')?.scrollIntoView({ behavior: 'smooth' })}>
              See How It Works
            </GlowButton>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Abstract System Visual */}
          <div className="relative w-full aspect-square max-w-md mx-auto">
            <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-8 border border-dashed border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-0 bg-gradient-to-br from-zorux-purple/20 to-transparent rounded-full blur-3xl" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl relative z-10 w-64 backdrop-blur-xl">
                <div className="flex items-center gap-4 mb-4 border-b border-white/5 pb-4">
                  <div className="w-10 h-10 rounded-full bg-zorux-purple/20 flex items-center justify-center text-zorux-purple">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20" /></svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Status</div>
                    <div className="text-sm font-mono text-green-400">● Active</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-2 bg-white/10 rounded w-3/4" />
                  <div className="h-2 bg-white/10 rounded w-1/2" />
                  <div className="h-2 bg-white/5 rounded w-full" />
                </div>
                <div className="mt-6 flex justify-between items-center text-xs text-gray-500 font-mono">
                  <span>Leads: +124%</span>
                  <span>Auto-Booked: 48</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-0 glass-panel p-4 rounded-xl border-white/10"
            >
              <span className="text-sm font-display">New Lead Captured</span>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-0 glass-panel p-4 rounded-xl border-white/10"
            >
              <span className="text-sm font-display">Meeting Scheduled</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};