
import React from 'react';
import { Experience } from '../types';

interface ExperienceTimelineProps {
  experiences: Experience[];
}

const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ experiences }) => {
  return (
    <div className="space-y-12">
      <div className="text-center md:text-left space-y-4">
        <h2 className="text-4xl font-bold">Career <span className="text-indigo-500">Journey</span></h2>
        <p className="text-slate-400 max-w-xl">My path through the industry, from startups to enterprise solutions.</p>
      </div>

      <div className="space-y-12 relative before:absolute before:left-[15px] md:before:left-1/2 before:h-full before:w-px before:bg-slate-800 before:-translate-x-1/2">
        {experiences.map((exp, index) => (
          <div key={exp.company} className={`relative flex flex-col md:flex-row items-center group ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            {/* Timeline Dot */}
            <div className="absolute left-[15px] md:left-1/2 w-8 h-8 rounded-full bg-slate-950 border-4 border-indigo-500 z-10 -translate-x-1/2 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
               <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
            </div>

            {/* Content Side */}
            <div className={`w-full md:w-[45%] ml-10 md:ml-0 glass p-8 rounded-xl border border-slate-800/50 hover:border-indigo-500/50 transition-all ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <span className="text-indigo-400 font-mono text-sm bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">{exp.period}</span>
              </div>
              <h4 className="text-lg font-semibold text-slate-300 mb-4">{exp.company}</h4>
              <ul className="space-y-3">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start text-slate-400 text-sm leading-relaxed">
                    <span className="mr-3 text-indigo-500">▹</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Education Mini Section */}
      <div className="pt-12 grid md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-xl flex items-center space-x-6 border border-indigo-500/20">
          <div className="p-4 bg-indigo-600 rounded-lg text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <div>
            <h4 className="text-xl font-bold">Computer Science and Engineering</h4>
            <p className="text-indigo-400">Sri Venkateswara College of Engineering and Technology</p>
            <p className="text-slate-500 text-sm">Graduated 2025 • Chittoor,Andhra Pradesh,India</p>
          </div>
        </div>
        <div className="glass p-8 rounded-xl flex items-center space-x-6 border border-purple-500/20">
          <div className="p-4 bg-purple-600 rounded-lg text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <div>
            <h4 className="text-xl font-bold">Microsoft Azure</h4>
            <p className="text-purple-400">Professional Certification</p>
            <p className="text-slate-500 text-sm">Issued Oct 2024 • Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceTimeline;
