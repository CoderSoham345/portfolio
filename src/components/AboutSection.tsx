import React from 'react';
import { GraduationCap, BookOpen, Award, Code, Cpu, ShieldCheck } from 'lucide-react';
import { Education } from '../types';

export const AboutSection: React.FC = () => {
  const educations: Education[] = [
    {
      id: '1',
      institution: 'Rizvi College of Engineering, Mumbai',
      degree: 'B.E. in Electronics & Computer Science',
      period: 'Sep 2024 – May 2028',
      score: 'CGPA: 8.74 / 10',
      details: 'Focusing on advanced Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks.',
    },
    {
      id: '2',
      institution: 'Pace Junior Science College, Mumbai',
      degree: 'HSC (Mathematics & Computer Science)',
      period: 'Jun 2022 – Mar 2024',
      score: '72%',
      details: 'Built strong foundations in advanced mathematics, analytical reasoning, and computer programming principles.',
    },
    {
      id: '3',
      institution: 'Pawar Public School, Bhandup, Mumbai',
      degree: 'ICSE Class X',
      period: 'Mar 2022',
      score: '97%',
      details: 'Achieved top academic honors with distinction across all core sciences and mathematics.',
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <BookOpen className="w-3.5 h-3.5" />
            <span>About Me & Education</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering Code with <span className="text-gradient">Precision & Purpose</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Portrait Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-sky-500 to-violet-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-pulse-glow" />
              <div className="relative glass-card rounded-3xl p-3 border border-white/25 overflow-hidden shadow-2xl max-w-sm">
                <img
                  src="/public/assets/aistudio/Gemini_Generated_Image_bd01f1268383ea90_3c3728d0.png"
                  alt="Soham Gonbhare Portrait"
                  className="rounded-2xl w-full h-[380px] object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#05050A]/80 backdrop-blur-md border border-white/10 text-center">
                  <span className="block font-bold text-white text-base">Soham Gonbhare</span>
                  <span className="text-xs text-sky-400 font-mono">Software Engineer & Full-Stack Developer</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Card */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden group glass-card-hover">
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-sky-500/20 transition-all" />
            
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-6 text-sky-400">
              <Cpu className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">Background & Passion</h3>
            
            <p className="text-slate-300 leading-relaxed mb-6 text-base">
              I am a dedicated undergraduate engineering student at Rizvi College of Engineering with a deep-seated passion for full-stack architecture, high-performance web applications, and cutting-edge Generative AI systems.
            </p>

            <p className="text-slate-300 leading-relaxed mb-6 text-base">
              My technical expertise spans <strong className="text-sky-400">Python, TypeScript, React.js, FastAPI, PostgreSQL, and Supabase</strong>. Across multiple industry internships and competitive hackathons like Smart India Hackathon (SIH), I have designed and deployed intelligent real-time applications, GIS risk-assessment dashboards, and optimized RESTful APIs.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <span className="block text-2xl font-bold text-white">8.74/10</span>
                <span className="text-xs text-slate-400 font-mono">B.E. CGPA (Sem 4)</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">4+</span>
                <span className="text-xs text-slate-400 font-mono">Internships Completed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-white">Educational Journey</h3>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-gradient-to-b before:from-sky-500 before:via-violet-500 before:to-transparent">
            {educations.map((edu, idx) => (
              <div key={edu.id} className="relative pl-12 group">
                {/* Timeline Node */}
                <div className="absolute left-3.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#05050A] border-2 border-sky-400 group-hover:scale-125 transition-transform shadow-lg shadow-sky-500/50" />

                <div className="glass-card rounded-2xl p-6 border border-white/10 glass-card-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      {edu.period}
                    </span>
                    <span className="text-sm font-bold text-violet-400 font-mono">{edu.score}</span>
                  </div>

                  <h4 className="text-lg font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                    {edu.degree}
                  </h4>

                  <p className="text-sm font-medium text-slate-400 mb-3">{edu.institution}</p>

                  <p className="text-sm text-slate-300 leading-relaxed">{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
