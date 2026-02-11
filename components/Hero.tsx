
import React from 'react';

interface HeroProps {
  onChatOpen: () => void;
}

const Hero: React.FC<HeroProps> = ({ onChatOpen }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between py-20 gap-12">
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-medium text-sm">
          Project Manager @ Gammasoft
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Hi, I'm <span className="gradient-text">Ujjawal Kumar Thakur</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
          Project Manager at <span className="text-white font-semibold">Gammasoft</span> with a strong foundation in Technical Support from <span className="text-white font-semibold">Dynamic Technosoft</span>. I lead teams to build high-quality software solutions.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
          <a href="#projects" className="px-8 py-3 bg-white text-slate-950 font-bold rounded-lg hover:bg-slate-200 transition-all hover:scale-105 shadow-lg shadow-white/10">
            View Projects
          </a>
          <button 
            onClick={onChatOpen}
            className="px-8 py-3 border border-slate-700 font-bold rounded-lg hover:bg-slate-800 transition-all flex items-center gap-2"
          >
            Chat with my AI
            <span className="flex h-2 w-2 rounded-full bg-indigo-400 animate-ping"></span>
          </button>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 w-64 h-64 md:w-80 md:h-80 shadow-2xl">
          <img 
            src="/ujjawal.jpg" 
            alt="Ujjawal Kumar Thakur" 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
