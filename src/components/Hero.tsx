import React, { useState } from 'react';
import { Mail, Linkedin, Github, Phone, ArrowRight, Check, Copy, Sparkles, Terminal, Award, Briefcase, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Hero: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('sohamgonbhare13@gmail.com');
    setCopiedEmail(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
    });
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Status Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-medium mb-8 shadow-lg shadow-sky-500/10 animate-float">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span>Available for Software Engineering Opportunities & Projects</span>
        </div>

        {/* Name & Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6">
          Hi, I'm <span className="text-gradient">Soham Gonbhare</span>
        </h1>

        <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-300 mb-6 font-mono tracking-tight">
          Software Engineer <span className="text-sky-400">•</span> Full-Stack Developer <span className="text-violet-400">•</span> AI/ML Enthusiast
        </p>

        <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-400 leading-relaxed mb-10">
          B.E. Electronics & Computer Science undergraduate at <strong className="text-slate-200">Rizvi College of Engineering, Mumbai</strong> (8.74/10 CGPA). Building full-stack web applications, scalable RESTful APIs, and intelligent AI/GIS platforms.
        </p>

        {/* Highlight Pills */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 mb-10">
          <div className="glass-card px-4 py-2 rounded-xl flex items-center space-x-2 text-sm text-slate-300 border border-white/10">
            <Briefcase className="w-4 h-4 text-sky-400" />
            <span>4 Professional Internships</span>
          </div>
          <div className="glass-card px-4 py-2 rounded-xl flex items-center space-x-2 text-sm text-slate-300 border border-white/10">
            <Award className="w-4 h-4 text-violet-400" />
            <span>Top 1.5% FlyRank AI (Global #162)</span>
          </div>
          <div className="glass-card px-4 py-2 rounded-xl flex items-center space-x-2 text-sm text-slate-300 border border-white/10">
            <Cpu className="w-4 h-4 text-pink-400" />
            <span>SIH Internal Top 45 Teams</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
          <a
            href="#projects"
            className="flex items-center space-x-2 px-8 py-4 rounded-xl text-base font-semibold bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-xl shadow-sky-500/25 hover:scale-105 transition-transform"
          >
            <span>Explore Featured Projects</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="flex items-center space-x-2 px-8 py-4 rounded-xl text-base font-semibold glass-card text-slate-200 hover:text-white hover:bg-white/10 border border-white/10 transition-all hover:border-sky-500/40"
          >
            <Sparkles className="w-5 h-5 text-sky-400" />
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Social Links Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4">
          <button
            onClick={handleCopyEmail}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl glass-card text-sm text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-all group"
            title="Click to Copy Email"
          >
            <Mail className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>sohamgonbhare13@gmail.com</span>
            {copiedEmail ? <Check className="w-4 h-4 text-emerald-400 ml-1" /> : <Copy className="w-4 h-4 text-slate-400 ml-1" />}
          </button>

          <a
            href="https://www.linkedin.com/in/soham-gonbhare/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl glass-card text-sm text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-all group"
          >
            <Linkedin className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/CoderSoham345"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl glass-card text-sm text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-all group"
          >
            <Github className="w-4 h-4 text-violet-400 group-hover:scale-110 transition-transform" />
            <span>GitHub</span>
          </a>

          <a
            href="tel:+919137750805"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl glass-card text-sm text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-all group"
          >
            <Phone className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>+91 9137750805</span>
          </a>
        </div>
      </div>
    </section>
  );
};
