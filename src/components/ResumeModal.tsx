import React from 'react';
import { FileText, X, Download, Mail, Linkedin, Github, Phone, Award, Briefcase, GraduationCap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.5 },
    });
    // Trigger simulated download or print view
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card rounded-3xl max-w-4xl w-full p-6 sm:p-10 border border-white/20 relative max-h-[90vh] overflow-y-auto shadow-2xl bg-[#080812]">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
          aria-label="Close resume"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-white">Soham Gonbhare</h2>
            <p className="text-sky-400 font-mono text-sm">Software Engineer | Full-Stack & AI/ML Developer</p>
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center justify-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-lg shadow-sky-500/25 hover:scale-105 transition-transform"
          >
            <Download className="w-4 h-4" />
            <span>Download / Print Resume</span>
          </button>
        </div>

        {/* Resume Content */}
        <div className="space-y-8 text-slate-300 text-sm">
          {/* Contact Bar */}
          <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 bg-white/5 p-4 rounded-2xl border border-white/10">
            <span className="flex items-center space-x-1.5">
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span>sohamgonbhare13@gmail.com</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+91 9137750805</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Linkedin className="w-3.5 h-3.5 text-sky-400" />
              <span>linkedin.com/in/soham-gonbhare</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Github className="w-3.5 h-3.5 text-violet-400" />
              <span>github.com/CoderSoham345</span>
            </span>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-sky-400" />
              <span>Education</span>
            </h3>
            <div className="space-y-4">
              <div className="glass-card p-4 rounded-xl border border-white/10">
                <div className="flex justify-between items-start font-semibold text-white">
                  <span>Rizvi College of Engineering, Mumbai</span>
                  <span className="text-violet-400 font-mono text-xs">CGPA: 8.74/10</span>
                </div>
                <p className="text-slate-400 text-xs mt-1">B.E. in Electronics & Computer Science • Sep 2024 – May 2028</p>
              </div>
              <div className="glass-card p-4 rounded-xl border border-white/10">
                <div className="flex justify-between items-start font-semibold text-white">
                  <span>Pace Junior Science College, Mumbai</span>
                  <span className="text-violet-400 font-mono text-xs">72%</span>
                </div>
                <p className="text-slate-400 text-xs mt-1">HSC (Mathematics & Computer Science) • Jun 2022 – Mar 2024</p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
              <Briefcase className="w-5 h-5 text-violet-400" />
              <span>Professional Internships</span>
            </h3>
            <div className="space-y-4">
              <div className="glass-card p-4 rounded-xl border border-white/10">
                <div className="flex justify-between items-start font-semibold text-white">
                  <span>General AI Fluency Intern — FlyRank AI</span>
                  <span className="text-sky-400 font-mono text-xs">Jun 2026 – Sep 2026</span>
                </div>
                <p className="text-slate-400 text-xs mt-1">Global Standing 162 (Top 1.5% out of 11,000+ candidates). Developed 15+ Generative AI, LLM, OCR, and computer vision pipelines.</p>
              </div>
              <div className="glass-card p-4 rounded-xl border border-white/10">
                <div className="flex justify-between items-start font-semibold text-white">
                  <span>Web Development Intern — LABDOX</span>
                  <span className="text-sky-400 font-mono text-xs">Dec 2025 – Mar 2026</span>
                </div>
                <p className="text-slate-400 text-xs mt-1">Achieved 9.45/10 performance rating. Built 10+ modular, responsive React.js, HTML5, and CSS3 interfaces.</p>
              </div>
            </div>
          </div>

          {/* Technical Skills Summary */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Technical Skills</h3>
            <p className="text-slate-300 leading-relaxed text-xs">
              <strong className="text-sky-400">Languages:</strong> Python, JavaScript, TypeScript, SQL, C, Kotlin • <strong className="text-sky-400">Frontend:</strong> React.js, Tailwind CSS, HTML5, CSS3 • <strong className="text-sky-400">Backend & DB:</strong> Node.js, Express.js, FastAPI, PostgreSQL, Supabase, Drizzle ORM • <strong className="text-sky-400">AI / ML:</strong> Generative AI, LLMs, Prompt Engineering, OCR, Computer Vision.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
