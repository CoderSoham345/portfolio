import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Github, Sparkles, CheckCircle2, ShieldAlert, Cpu, Map, X } from 'lucide-react';
import { Project } from '../types';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'surakshit-dhara',
      title: 'Surakshit Dhara',
      subtitle: 'SIH Internal — Top 45 Teams',
      description: 'AI/GIS platform for multi-hazard risk analysis, Red Zone assessment, relocation prioritization, and carrying-capacity analysis.',
      longDescription: 'Surakshit Dhara is an advanced AI and GIS-powered disaster management intelligence platform built for Smart India Hackathon. It features automated Red Zone risk assessment, relocation prioritization algorithms, carrying-capacity modeling, and an interactive BEFORE → RELOCATION → AFTER simulation dashboard.',
      tags: ['React.js', 'TypeScript', 'Vite', 'Gemini AI', 'MapTiler', 'Supabase'],
      metrics: 'SIH Internal Top 45 • Live GIS Analytics',
      link: 'https://ps26-ten.vercel.app',
      github: 'https://github.com/CoderSoham345',
      image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Multi-hazard risk analysis engine combining real-time weather and topological GIS data.',
        'Intelligent Before → Relocation → After disaster recovery simulation module.',
        'Powered by Gemini AI for automated risk summaries and safety recommendations.',
      ],
      featured: true,
    },
    {
      id: 'uttarpurv',
      title: 'UttarPURV',
      subtitle: 'Northeast India Road & Disaster Intelligence',
      description: 'Map-based road, weather, landslide, and flood intelligence platform combining AI Road Risk and Safe Routes workflows.',
      longDescription: 'UttarPURV is engineered specifically for challenging terrains in Northeast India. It integrates Leaflet maps, real-time meteorological data, landslide prediction models, and Gemini AI safe routing algorithms to ensure reliable transit and disaster response.',
      tags: ['React.js', 'TypeScript', 'Leaflet', 'Gemini AI', 'PostgreSQL', 'Drizzle ORM'],
      metrics: 'SIH Internal Top 45 • Terrain Intelligence',
      link: 'https://github.com/CoderSoham345',
      github: 'https://github.com/CoderSoham345',
      image: 'https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Interactive Leaflet map visualization for landslide and flood-prone corridors.',
        'AI Road Risk scoring engine analyzing weather and historical topology.',
        'Secure PostgreSQL backend with Drizzle ORM for robust data management.',
      ],
      featured: true,
    },
    {
      id: 'ai-portfolio-assistant',
      title: 'AI Portfolio Assistant',
      subtitle: 'FastAPI & LLM Backend',
      description: 'FastAPI-powered intelligent assistant exposing modular RESTful endpoints and automated LLM workflows for portfolio interaction.',
      longDescription: 'A robust Python backend service built with FastAPI that provides automated LLM interaction endpoints, structured prompt templating, and high-performance asynchronous request handling.',
      tags: ['Python', 'FastAPI', 'LLMs', 'REST APIs', 'Uvicorn'],
      metrics: 'High-throughput async endpoints',
      link: 'https://github.com/CoderSoham345',
      github: 'https://github.com/CoderSoham345',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Modular RESTful architecture with automatic Swagger/OpenAPI documentation.',
        'Optimized async request throughput for seamless LLM prompt inference.',
        'Secure environment variable management and CORS policies.',
      ],
      featured: false,
    },
    {
      id: 'praveshkavach',
      title: 'PraveshKavach',
      subtitle: 'Security & Entry-Management System',
      description: 'Full-stack security and entry-management web application featuring structured database schemas and role-based access control.',
      longDescription: 'PraveshKavach is a comprehensive visitor entry tracking and security management system designed for institutional and enterprise environments. It features automated check-ins, visitor logs, and secure database persistence.',
      tags: ['Full-Stack', 'REST APIs', 'DBMS', 'Node.js', 'PostgreSQL'],
      metrics: 'Secure Access Control',
      link: 'https://github.com/CoderSoham345',
      github: 'https://github.com/CoderSoham345',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      highlights: [
        'Role-based access control (RBAC) for security personnel and administrators.',
        'Optimized relational database schema for high-speed query logging.',
        'Responsive user interface for rapid check-in and exit verification.',
      ],
      featured: false,
    },
  ];

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#030307]/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Works</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg mt-4">
            Production-grade web applications, AI/GIS disaster platforms, and scalable backend APIs.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 glass-card-hover flex flex-col group relative"
            >
              {/* Project Image Banner */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-transparent to-transparent z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 backdrop-blur-md">
                    {project.subtitle}
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-3 py-1 rounded-xl bg-white/5 text-slate-300 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-sm font-semibold text-sky-400 hover:text-sky-300 flex items-center space-x-1 transition-colors"
                    >
                      <span>View Details</span>
                      <Sparkles className="w-4 h-4 ml-1" />
                    </button>

                    <div className="flex items-center space-x-3">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-all"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4 text-sky-400" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-all"
                          title="GitHub Source"
                        >
                          <Github className="w-4 h-4 text-violet-400" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-card rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-white/20 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-mono px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 inline-block mb-3">
              {selectedProject.subtitle}
            </span>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              {selectedProject.title}
            </h3>

            <p className="text-sm font-semibold text-violet-400 mb-6 font-mono">
              {selectedProject.metrics}
            </p>

            <p className="text-slate-300 text-base leading-relaxed mb-6">
              {selectedProject.longDescription}
            </p>

            <h4 className="text-lg font-bold text-white mb-3">Key Highlights & Architecture</h4>
            <ul className="space-y-3 mb-8">
              {selectedProject.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-2 mb-8">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/5 text-sky-300 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-lg shadow-sky-500/25 hover:scale-105 transition-transform"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Demo</span>
                </a>
              )}
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold glass-card text-slate-200 hover:text-white border border-white/10"
                >
                  <Github className="w-4 h-4 text-violet-400" />
                  <span>View Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
