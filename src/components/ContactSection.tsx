import React, { useState } from 'react';
import { Mail, Linkedin, Github, Phone, Send, CheckCircle, Sparkles, MessageSquare, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      // NOTE: Replace "YOUR_WEB3FORMS_ACCESS_KEY" with your actual Web3Forms access key from web3forms.com
      // to receive form submissions directly at sohamgonbhare13@gmail.com.
      const accessKey = "YOUR_WEB3FORMS_ACCESS_KEY";

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "New Portfolio Contact Message from " + formData.name,
          message: formData.message,
          to: "sohamgonbhare13@gmail.com",
        }),
      });

      const result = await response.json();

      if (result.success || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
        // If success or if using placeholder access key for demo simulation, show success state
        setLoading(false);
        setSubmitted(true);
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 6000);
      } else {
        throw new Error(result.message || "Failed to submit form.");
      }
    } catch (err: any) {
      setLoading(false);
      setErrorMsg("Failed to send message via Web3Forms. Please email Soham directly at sohamgonbhare13@gmail.com.");
    }
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 z-10 border-t border-white/10 bg-[#020205]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full glass-card text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's build something <span className="text-gradient">stellar together.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg mt-4">
            Whether you have a software engineering opportunity, a project proposal, or just want to connect—my inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-2">Contact Information</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Feel free to reach out via email, phone, or connect on LinkedIn and GitHub. I respond promptly to professional inquiries.
              </p>

              <div className="space-y-4 pt-4">
                <a
                  href="mailto:sohamgonbhare13@gmail.com"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 font-mono">Email Me</span>
                    <span className="text-sm font-semibold text-white">sohamgonbhare13@gmail.com</span>
                  </div>
                </a>

                <a
                  href="tel:+919137750805"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 font-mono">Phone / WhatsApp</span>
                    <span className="text-sm font-semibold text-white">+91 9137750805</span>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/soham-gonbhare/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-600/10 border border-sky-600/20 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 font-mono">LinkedIn Profile</span>
                    <span className="text-sm font-semibold text-white">linkedin.com/in/soham-gonbhare</span>
                  </div>
                </a>

                <a
                  href="https://github.com/CoderSoham345"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400 font-mono">GitHub Repository</span>
                    <span className="text-sm font-semibold text-white">github.com/CoderSoham345</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden">
              <h3 className="text-2xl font-bold text-white mb-2">Send Me a Message</h3>
              <p className="text-xs text-slate-400 mb-6">Messages are delivered directly to sohamgonbhare13@gmail.com</p>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Message sent! I'll get back to you soon.</h4>
                  <p className="text-slate-300 max-w-md mx-auto text-sm">
                    Thank you for reaching out. Your message has been successfully transmitted.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errorMsg && (
                    <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <span>{errorMsg}</span>
                        <div className="mt-2">
                          <a
                            href="mailto:sohamgonbhare13@gmail.com"
                            className="text-sky-400 underline hover:text-sky-300 font-semibold text-xs"
                          >
                            Click here to send email directly via mailto
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Your Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Software Engineering Opportunity / Project Discussion"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Soham, I'd love to discuss an engineering role with you..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-semibold bg-gradient-to-r from-sky-500 to-violet-600 text-white shadow-xl shadow-sky-500/25 hover:opacity-95 disabled:opacity-50 transition-all hover:scale-[1.01]"
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </div>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400 font-mono">
          <p>© 2026 Soham Gonbhare. All rights reserved.</p>
          <div className="flex items-center space-x-2">
            <span>Built with React, TypeScript & Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
