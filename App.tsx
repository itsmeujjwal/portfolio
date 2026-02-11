
import React, { useState, useEffect } from 'react';
import { PROJECTS, EXPERIENCE, SKILLS, SOCIAL_LINKS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ExperienceTimeline from './components/ExperienceTimeline';
import Contact from './components/Contact';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [isAIOpen, setIsAIOpen] = useState(false);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background Orbs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] bg-indigo-600 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[5%] w-[40vw] h-[40vw] bg-purple-600 rounded-full blur-[150px] animate-pulse animation-delay-2000"></div>
      </div>

      <Navbar />
      
      <main className="container mx-auto px-4 pt-24 space-y-32 pb-20">
        <section id="home">
          <Hero onChatOpen={() => setIsAIOpen(true)} />
        </section>

        <section id="projects">
          <Projects projects={PROJECTS} />
        </section>

        <section id="skills">
          <Skills skills={SKILLS} />
        </section>

        <section id="resume">
          <ExperienceTimeline experiences={EXPERIENCE} />
        </section>

        <section id="contact">
          <Contact socials={SOCIAL_LINKS} />
        </section>
      </main>

      {/* Persistent Call to Action: AI Assistant Button */}
      <button
        onClick={() => setIsAIOpen(true)}
        className="fixed bottom-8 right-8 z-50 p-4 bg-indigo-600 hover:bg-indigo-500 rounded-full shadow-lg shadow-indigo-500/50 transition-all transform hover:scale-110 group"
        aria-label="Talk to AI assistant"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
        <span className="absolute right-full mr-4 bg-slate-800 text-white px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          Ask Ujjawal's AI
        </span>
      </button>

      <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />

      <footer className="border-t border-slate-800 py-10 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Ujjawal Kumar Thakur. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
