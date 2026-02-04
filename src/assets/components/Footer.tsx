import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 bg-zorux-black pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div>
            <a href="#" className="text-2xl font-tech font-bold text-white mb-4 block">
              ZORUX<span className="text-zorux-purple">.AI</span>
            </a>
            <p className="text-gray-500 max-w-sm text-sm">
              Building the operating systems of tomorrow's service businesses. 
              Full-stack development meets autonomous AI agents.
            </p>
          </div>
          
          <div className="flex gap-16">
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">AI Agents</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Web Systems</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Automations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Zorux AI. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <span>Designed for the Future</span>
          </div>
        </div>
      </div>
    </footer>
  );
};