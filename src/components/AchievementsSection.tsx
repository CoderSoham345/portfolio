import React from 'react';
import { Award, ShieldCheck, Trophy, Star, GraduationCap } from 'lucide-react';

export const AchievementsSection: React.FC = () => {
  const achievements = [
    {
      title: 'Smart India Hackathon (SIH) Internal Round',
      organization: 'Rizvi College of Engineering',
      date: '2026',
      description: 'Secured Top 45 Teams recognition for Surakshit Dhara & UttarPURV AI/GIS disaster intelligence platforms.',
      icon: 'Trophy',
    },
    {
      title: 'FlyRank AI Global Standing 162',
      organization: 'FlyRank AI',
      date: '2026',
      description: 'Ranked 162nd among 11,000+ global candidates (Top 1.5%) in General AI Fluency & LLM evaluation.',
      icon: 'Award',
    },
    {
      title: 'LABDOX Performance Rating 9.45/10',
      organization: 'LABDOX',
      date: '2026',
      description: 'Achieved an exceptional 9.45/10 performance rating for building 10+ modular React interfaces.',
      icon: 'Star',
    },
    {
      title: 'Techfest College Ambassador',
      organization: 'IIT Bombay',
      date: 'Jun 2026 – Present',
      description: 'Appointed as official College Ambassador representing technological outreach and leadership for Asia\'s largest science and technology festival.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Code Cell RCOE Member & IIC GECS Trainee',
      organization: 'Rizvi College of Engineering',
      date: '2024 – Present',
      description: 'Active member fostering coding culture, competitive programming, and innovation entrepreneurship.',
      icon: 'GraduationCap',
    },
  ];

  const certifications = [
    {
      name: 'Software Engineer Intern Certification',
      issuer: 'HackerRank',
      date: '2026',
      desc: 'Validated core problem-solving, data structures, and software engineering principles.',
    },
    {
      name: 'General AI Fluency Certification',
      issuer: 'FlyRank AI',
      date: '2026',
      desc: 'Advanced certification in Generative AI, LLM prompting, and computer vision pipelines.',
    },
    {
      name: 'Introduction to Quantum Computing: Quantum Algorithms & Qiskit',
      issuer: 'NPTEL',
      date: '2025',
      desc: 'Rigorous coursework covering quantum gates, quantum circuits, and Qiskit implementation.',
    },
    {
      name: 'Microsoft Excel Certification',
      issuer: 'Microsoft',
      date: '2025',
      desc: 'Advanced data modeling, formulas, pivot tables, and analytical visualization.',
    },
    {
      name: 'C Programming Certification',
      issuer: 'Professional Training',
      date: '2024',
      desc: 'Mastery of procedural programming, memory management, and pointers.',
    },
  ];

  return (
    <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-card text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-violet-500/20">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Certifications</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Achievements & <span className="text-gradient">Leadership</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg mt-4">
            Recognitions, leadership roles, and professional certifications validating technical rigor and leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Achievements & Leadership */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-white">Achievements & Leadership</h3>
            </div>

            <div className="space-y-4">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-white/10 glass-card-hover group relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/25 inline-block mb-2">
                        {item.organization} • {item.date}
                      </span>
                      <h4 className="text-lg font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-bold text-white">Professional Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-white/10 glass-card-hover group relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/25 inline-block mb-2">
                        {cert.issuer} • {cert.date}
                      </span>
                      <h4 className="text-lg font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{cert.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
