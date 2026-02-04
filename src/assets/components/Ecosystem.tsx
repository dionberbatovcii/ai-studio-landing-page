import React from 'react';
import { Section } from './ui/Section';
import { Network, Database, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export const Ecosystem: React.FC = () => {
  return (
    <Section id="system" className="relative">
       <div className="absolute top-1/2 left-0 w-full h-[500px] bg-zorux-purple/5 blur-[120px] -translate-y-1/2 pointer-events-none" />
       
       <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              Website + AI + Automation. <br/>
              <span className="text-zorux-purple">One Growth Engine.</span>
            </h2>
            <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
              <p>
                We don’t build traditional websites. We build intelligent business systems.
              </p>
              <p>
                Most websites are static digital brochures. Ours are dynamic operational cores. 
                Your website becomes the central hub handling conversations, bookings, client intake, and follow-ups automatically.
              </p>
              <p>
                Integrated seamlessly with your CRM and calendar, the system works while you sleep.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 gap-6">
               <motion.div 
                 whileHover={{ x: 10 }}
                 className="glass-panel p-6 rounded-xl flex items-center gap-6 border-l-4 border-l-zorux-purple"
               >
                 <Globe className="w-10 h-10 text-white/80" />
                 <div>
                   <h4 className="text-xl font-display font-bold">The Interface</h4>
                   <p className="text-sm text-gray-400">High-performance React frontend</p>
                 </div>
               </motion.div>

               <motion.div 
                 whileHover={{ x: 10 }}
                 className="glass-panel p-6 rounded-xl flex items-center gap-6 border-l-4 border-l-blue-500 ml-8"
               >
                 <Network className="w-10 h-10 text-white/80" />
                 <div>
                   <h4 className="text-xl font-display font-bold">The Intelligence</h4>
                   <p className="text-sm text-gray-400">Multi-agent AI orchestration</p>
                 </div>
               </motion.div>

               <motion.div 
                 whileHover={{ x: 10 }}
                 className="glass-panel p-6 rounded-xl flex items-center gap-6 border-l-4 border-l-green-500"
               >
                 <Database className="w-10 h-10 text-white/80" />
                 <div>
                   <h4 className="text-xl font-display font-bold">The Infrastructure</h4>
                   <p className="text-sm text-gray-400">CRM, Database, & Automation API</p>
                 </div>
               </motion.div>
            </div>
            
            {/* Connecting lines illustration */}
            <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent -ml-8 hidden lg:block" />
          </div>
       </div>
    </Section>
  );
};