import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, Loader2, Code, ShieldCheck } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AiAssistantSection: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi there! I'm Soham's AI Assistant. Ask me anything about Soham's experience, his 4 internships, his SIH Top 45 projects (Surakshit Dhara & UttarPURV), or his education at Rizvi College of Engineering!",
    },
  ]);

  const quickPrompts = [
    "Tell me about Soham's top projects",
    "What are his internship experiences?",
    "What is his CGPA and education?",
    "How can I contact Soham?",
  ];

  // Local Knowledge Base Fallback for Zero-Fail Reliability on Vercel Static Hosting
  const getLocalKnowledgeAnswer = (query: string): string => {
    const lower = query.toLowerCase();

    if (lower.includes('project') || lower.includes('surakshit') || lower.includes('uttarpurv') || lower.includes('pravesh')) {
      return "Soham's standout projects include:\n\n1. Surakshit Dhara (SIH Internal Top 45) - An AI/GIS multi-hazard risk analysis platform built with React, TypeScript, Gemini AI, and MapTiler.\n2. UttarPURV - Northeast India road and disaster intelligence platform featuring AI Road Risk and safe routing workflows.\n3. AI Portfolio Assistant - FastAPI backend service exposing modular LLM REST endpoints.\n4. PraveshKavach - Full-stack security and entry-management system with robust relational database architecture.";
    } 
    else if (lower.includes('intern') || lower.includes('experience') || lower.includes('flyrank') || lower.includes('labdox') || lower.includes('codveda') || lower.includes('zetheta')) {
      return "Soham has completed 4 successful internships:\n\n• FlyRank AI (General AI Fluency Intern, Jun–Sep 2026): Selected from 11,000+ global candidates with a Global Standing of #162 (Top 1.5%), evaluating 15+ GenAI and OCR workflows.\n• LABDOX (Web Dev Intern, Dec 2025–Mar 2026): Earned a 9.45/10 performance rating building 10+ modular React interfaces.\n• Zetheta Algorithms (Project Intern, Jan–Mar 2026): Built full-stack JavaScript features and debugging suites.\n• Codveda Technologies (Web Dev Intern, Jun 2026): Completed practical web engineering and API integration assignments.";
    } 
    else if (lower.includes('education') || lower.includes('college') || lower.includes('cgpa') || lower.includes('rizvi') || lower.includes('degree')) {
      return "Soham is pursuing a B.E. in Electronics & Computer Science at Rizvi College of Engineering, Mumbai (Sep 2024 – May 2028), maintaining an 8.74/10 CGPA through Semester 4. He also scored 97% in ICSE Class X at Pawar Public School.";
    } 
    else if (lower.includes('contact') || lower.includes('email') || lower.includes('phone') || lower.includes('hire') || lower.includes('reach')) {
      return "You can contact Soham directly through:\n\n• Email: sohamgonbhare13@gmail.com\n• Phone / WhatsApp: +91 9137750805\n• LinkedIn: linkedin.com/in/soham-gonbhare\n• GitHub: github.com/CoderSoham345";
    } 
    else if (lower.includes('skill') || lower.includes('stack') || lower.includes('python') || lower.includes('react') || lower.includes('fastapi')) {
      return "Soham's technical stack spans:\n\n• Languages: Python, JavaScript, TypeScript, SQL, C, Kotlin\n• Frontend: React.js, Tailwind CSS, HTML5, Responsive UI\n• Backend & DB: Node.js, Express.js, FastAPI, PostgreSQL, Supabase, Drizzle ORM\n• AI / ML: Generative AI, LLMs, Prompt Engineering, OCR, MapTiler";
    }

    return "Soham Gonbhare is a Software Engineer, Full-Stack Developer, and AI/ML Enthusiast studying Electronics & Computer Science at Rizvi College of Engineering (8.74 CGPA). Feel free to ask about his 4 internships, projects like Surakshit Dhara, or contact him at sohamgonbhare13@gmail.com!";
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      // First try fetching from backend /api/chat (or Vercel serverless function)
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }

      const data = await res.json();
      if (data && data.reply) {
        setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
      } else {
        throw new Error('Invalid response structure');
      }
    } catch (err: any) {
      console.warn("API chat endpoint unavailable or failed. Falling back to local knowledge base:", err);
      // Fallback to robust client-side knowledge base (zero-fail)
      const localReply = getLocalKnowledgeAnswer(query);
      setMessages([...newMessages, { role: 'assistant', content: localReply }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-assistant" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-[#030307]/50">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <Bot className="w-3.5 h-3.5" />
            <span>Interactive Portfolio AI</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Chat with <span className="text-gradient">Soham's AI Assistant</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-base sm:text-lg mt-3">
            Have questions about Soham's tech stack, internships, or projects? Ask the assistant instantly!
          </p>
        </div>

        {/* Chat Window */}
        <div className="glass-card rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex flex-col h-[500px]">
          {/* Header Bar */}
          <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">Soham's Portfolio Intelligence</h4>
                <span className="text-xs text-emerald-400 font-mono flex items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1.5" />
                  Online & Ready
                </span>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400 hidden sm:inline">Powered by Gemini AI & Local Knowledge Base</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 whitespace-pre-line">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                      : 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                  }`}
                >
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-[80%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-md shadow-sky-500/20 rounded-tr-none'
                      : 'glass-card text-slate-200 border border-white/10 rounded-tl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="glass-card rounded-2xl px-5 py-3.5 text-sm text-slate-400 border border-white/10 flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-6 py-2 bg-white/5 border-t border-white/10 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-[#05050A]/80 border-t border-white/10 flex items-center space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about Soham's skills, projects, or experience..."
              className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="p-3 rounded-2xl bg-gradient-to-r from-sky-500 to-violet-600 text-white hover:opacity-95 disabled:opacity-50 shadow-lg shadow-sky-500/25 transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
