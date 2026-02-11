
import React from 'react';
import { Skill } from '../types';

interface SkillsProps {
  skills: Skill[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <div className="space-y-12">
      <div className="text-center md:text-left space-y-4">
        <h2 className="text-4xl font-bold">Tech <span className="text-indigo-500">Stack</span></h2>
        <p className="text-slate-400 max-w-xl">Tools and languages I use to bring ideas to life.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((skill) => (
          <div key={skill.category} className="glass p-8 rounded-xl border-l-4 border-indigo-500 space-y-6">
            <h3 className="text-xl font-bold text-indigo-400 uppercase tracking-widest">{skill.category}</h3>
            <div className="flex flex-wrap gap-3">
              {skill.items.map(item => (
                <div key={item} className="flex items-center space-x-2 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                  <span className="text-slate-200 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
