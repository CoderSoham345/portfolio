import React from 'react';
import { Briefcase, Calendar, MapPin, Award, CheckCircle } from 'lucide-react';
import { Experience } from '../types';

export const ExperienceSection: React.FC = () => {
  const experiences: Experience[] = [
    {
      id: '1',
      role: 'General AI Fluency Intern',
      company: 'FlyRank AI',
      period: 'Jun 2026 – Sep 2026',
      location: 'Remote',
      description: [
        'Selected from 11,000+ global candidates, achieving a Global Standing of 162 (Top 1.5%).',
        'Developed, evaluated, and optimized 15+ Generative AI, LLM, OCR, and computer vision workflows.',
        'Engineered structured prompt pipelines and automated testing harnesses for AI output evaluation.',
      ],
      skills: ['Generative AI', 'LLMs', 'Prompt Engineering', 'OCR', 'Computer Vision'],
      highlight: 'Top 1.5% Global Standing (#162 / 11,000+)',
    },
    {
      id: '2',
      role: 'Web Development Intern',
      company: 'Codveda Technologies',
      period: 'Jun 2026',
      location: 'Remote',
      description: [
        'Completed 4+ practical web development assignments covering modern frontend implementation and API integration.',
        'Maintained rigorous version control workflows with Git and GitHub, ensuring clean and maintainable codebases.',
      ],
      skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git'],
    },
    {
      id: '3',
      role: 'Project Intern',
      company: 'Zetheta Algorithms Private Limited',
      period: 'Jan 2026 – Mar 2026',
      location: 'Mumbai / Remote',
      description: [
        'Built and integrated JavaScript-based full-stack features into scalable web architectures.',
        'Supported end-to-end testing, bug fixing, and performance optimization cycles to enhance user experience.',
      ],
      skills: ['JavaScript', 'Full-Stack', 'REST APIs', 'Debugging'],
    },
    {
      id: '4',
      role: 'Web Development Intern',
      company: 'LABDOX',
      period: 'Dec 2025 – Mar 2026',
      location: 'Remote',
      description: [
        'Earned an exceptional 9.45/10 performance rating for outstanding engineering contributions.',
        'Built 10+ modular, responsive React.js, JavaScript, HTML5, and CSS3 user interfaces.',
        'Collaborated with design and backend engineering teams to deliver pixel-perfect web components.',
      ],
      skills: ['React.js', 'Tailwind CSS', 'UI/UX', 'Responsive Design'],
      highlight: '9.45/10 Performance Rating',
    },
  ];

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg mt-4">
            4 internships driving high-impact web engineering, AI workflow design, and top-tier performance ratings.
          </p>
        </div>

        {/* Vertical Glowing Timeline */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:left-6 sm:before:left-1/2 before:w-1 before:-translate-x-1/2 before:bg-gradient-to-b before:from-sky-500 before:via-violet-500 before:to-pink-500">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={exp.id} className="relative flex flex-col sm:flex-row items-center">
                {/* Timeline node icon */}
                <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-2xl bg-[#05050A] border-2 border-sky-400 flex items-center justify-center text-sky-400 z-10 shadow-lg shadow-sky-500/50">
                  <Briefcase className="w-5 h-5" />
                </div>

                {/* Content Box */}
                <div className={`w-full sm:w-1/2 ${isEven ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:ml-auto'} pl-16 sm:pl-0`}>
                  <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 glass-card-hover group relative overflow-hidden text-left">
                    {/* Top Meta */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        {exp.period}
                      </span>
                      <span className="text-xs font-mono text-slate-400 flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-violet-400" />
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 group-hover:text-sky-300 transition-colors">
                      {exp.role}
                    </h3>
                    <h4 className="text-base font-semibold text-violet-400 mb-4">{exp.company}</h4>

                    {exp.highlight && (
                      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-4">
                        <Award className="w-3.5 h-3.5 text-violet-400" />
                        <span>{exp.highlight}</span>
                      </div>
                    )}

                    <ul className="space-y-2 mb-6">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/5 text-slate-300 border border-white/10"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
