import React, { useState } from 'react';
import { Code2, Server, Globe, Cpu, Wrench, CheckCircle2 } from 'lucide-react';
import { SkillCategory } from '../types';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      name: 'Languages',
      icon: 'Code2',
      skills: [
        { name: 'Python', level: 95, description: 'Core language for AI, backend scripting, FastAPI, and data processing.' },
        { name: 'JavaScript (ES6+)', level: 92, description: 'Modern asynchronous JS for dynamic web applications and DOM manipulation.' },
        { name: 'TypeScript', level: 90, description: 'Type-safe scalable application development across frontend and backend.' },
        { name: 'SQL', level: 88, description: 'Complex queries, schema design, and database indexing.' },
        { name: 'C / C++', level: 82, description: 'System-level programming, data structures, and algorithms fundamentals.' },
        { name: 'Kotlin', level: 78, description: 'Android development and modern mobile app paradigms.' },
      ],
    },
    {
      name: 'Frontend',
      icon: 'Globe',
      skills: [
        { name: 'React.js', level: 94, description: 'Functional components, hooks, context API, and modular architecture.' },
        { name: 'Tailwind CSS', level: 95, description: 'Utility-first responsive design, custom animations, and glassmorphic UI.' },
        { name: 'HTML5 & CSS3', level: 96, description: 'Semantic markup, flexbox, grid, and CSS custom properties.' },
        { name: 'Responsive UI/UX', level: 92, description: 'Mobile-first design principles and cross-browser optimization.' },
        { name: 'Vite / Bundlers', level: 88, description: 'Lightning-fast development server builds and optimized production assets.' },
      ],
    },
    {
      name: 'Backend & DB',
      icon: 'Server',
      skills: [
        { name: 'Node.js & Express.js', level: 90, description: 'RESTful API servers, middleware architecture, and backend services.' },
        { name: 'FastAPI', level: 92, description: 'High-performance asynchronous Python REST APIs with automatic OpenAPI docs.' },
        { name: 'PostgreSQL & Supabase', level: 89, description: 'Relational database administration, authentication, and secure row-level security.' },
        { name: 'Drizzle ORM', level: 86, description: 'Type-safe SQL query builder and schema migration management.' },
        { name: 'RESTful APIs', level: 94, description: 'Standardized endpoint design, authentication, error handling, and JSON payloads.' },
      ],
    },
    {
      name: 'AI & Machine Learning',
      icon: 'Cpu',
      skills: [
        { name: 'Generative AI & LLMs', level: 92, description: 'Prompt engineering, structured output generation, and AI agent workflows.' },
        { name: 'AI APIs & SDKs', level: 94, description: 'Integrating Gemini AI and custom LLM inference pipelines.' },
        { name: 'OCR & Computer Vision', level: 88, description: 'Document processing, text extraction, and image analysis pipelines.' },
        { name: 'Prompt Engineering', level: 95, description: 'Few-shot prompting, chain-of-thought reasoning, and system instructions.' },
      ],
    },
    {
      name: 'Tools & Core CS',
      icon: 'Wrench',
      skills: [
        { name: 'Git & GitHub', level: 92, description: 'Version control, branching strategies, PR workflows, and collaboration.' },
        { name: 'Postman', level: 90, description: 'API testing, collection automation, and environment mocking.' },
        { name: 'Vercel & Netlify', level: 90, description: 'Continuous deployment, serverless hosting, and preview environments.' },
        { name: 'MapTiler & Leaflet', level: 88, description: 'Geospatial mapping, custom tile layers, and GIS data visualization.' },
        { name: 'Core CS (DSA, OOP, DBMS, OS, CN)', level: 90, description: 'Strong academic foundation in computer science fundamentals.' },
      ],
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      default: return <Wrench className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#030307]/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-card text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-violet-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills <span className="text-gradient">Constellation</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg mt-4">
            A comprehensive overview of my technical toolkit across full-stack development, database architecture, and artificial intelligence.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === idx
                  ? 'bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-lg shadow-sky-500/25 scale-105'
                  : 'glass-card text-slate-300 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {getIcon(cat.icon)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Active Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories[activeCategory].skills.map((skill) => (
            <div
              key={skill.name}
              className="glass-card rounded-2xl p-6 border border-white/10 glass-card-hover group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-sky-500/10 to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform" />

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white">{skill.name}</h4>
                </div>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/25">
                  {skill.level}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-white/5 rounded-full h-2 mb-4 overflow-hidden p-0.5 border border-white/5">
                <div
                  className="bg-gradient-to-r from-sky-400 to-violet-500 h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p className="text-sm text-slate-400 leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
