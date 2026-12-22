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

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: 'assistant', content: data.reply || "I couldn't process that request right now." }]);
    } catch (err) {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: "Network error. You can reach Soham directly at sohamgonbhare13@gmail.com!" },
      ]);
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
            <span className="text-xs font-mono text-slate-400 hidden sm:inline">Powered by Gemini AI</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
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
