import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, CheckCircle2, Phone, Github, Linkedin, RefreshCw, MessageSquare } from 'lucide-react';
import { ContactMessage } from '../types';

interface ContactProps {
  onSendMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => void;
}

export default function Contact({ onSendMessage }: ContactProps) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [subject, setSubject] = React.useState('');
  const [message, setMessage] = React.useState('');
  
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [formError, setFormError] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFormError('Please complete all form fields.');
      return;
    }

    // Simple email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFormError('Please provide a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // Simulate small latency network delay to make the UX feel fully real
    await new Promise((resolve) => setTimeout(resolve, 1200));

    try {
      onSendMessage({
        name,
        email,
        subject,
        message
      });

      setIsSuccess(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setFormError('Failed to send inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#080d1a] relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold bg-cyan-500/5 px-3 py-1 rounded-full border border-cyan-500/10">
            Let's Collaborate
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-4 tracking-tight">
            Start A Conversation
          </h2>
          <p className="mt-4 font-sans text-slate-400 text-sm sm:text-base leading-relaxed">
            Interested in scaling your product, engineering a custom app, or discussing consulting contracts? Reach out below and I'll respond within 24 business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Contact Information Deck */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              
              {/* Direct Info Card */}
              <div className="bg-[#0f172a]/60 border border-[#1e293b]/70 rounded-2xl p-6 sm:p-8 backdrop-blur-md">
                <h3 className="font-display font-bold text-lg text-white mb-6">
                  Direct Correspondence
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0 border border-cyan-500/10">
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">Email Client</div>
                      <a href="mailto:shorifulyt8@gmail.com" className="text-sm font-sans text-slate-200 hover:text-cyan-400 transition-colors font-medium">
                        shorifulyt8@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 border border-indigo-500/10">
                      <Phone size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">Primary Contact</div>
                      <a href="tel:01938041064" className="text-sm font-sans text-slate-200 hover:text-cyan-400 transition-colors font-medium">
                        01938041064
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0 border border-cyan-500/10">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">Location Zone</div>
                      <div className="text-sm font-sans text-slate-200 font-medium">
                        Arapara, Savar, Dhaka, Bangladesh
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Developer Pledge Card */}
              <div className="bg-gradient-to-br from-[#1e1b4b]/40 to-[#0c4a6e]/10 border border-indigo-500/20 rounded-2xl p-6 sm:p-8 backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
                <h4 className="font-display font-bold text-sm text-cyan-400 uppercase tracking-wider mb-2">
                  My Engineering Guarantee
                </h4>
                <p className="font-sans text-xs sm:text-sm text-indigo-200/80 leading-relaxed">
                  Every product I deliver is backed by a custom service commitment. I ensure clean type safety, 
                  modular component separation, zero unnecessary console logs, and lightweight modern bundling.
                </p>
              </div>

            </div>

            {/* Social Network Grid */}
            <div className="bg-[#0f172a]/40 border border-[#1e293b]/50 rounded-2xl p-6 flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                Network Links
              </span>
              <div className="flex gap-4">
                <a
                  href="https://github.com/shoriful-dev"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-[#334155]/50 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 hover:scale-105 transition-all"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://linkedin.com/in/shoriful"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-slate-900 border border-[#334155]/50 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 hover:scale-105 transition-all"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

          </div>

          {/* Right Side: Interactive Client Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0f172a]/70 border border-[#1e293b] rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {formError && (
                      <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono">
                        ⚠️ {formError}
                      </div>
                    )}

                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Shoriful Islam"
                          className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans transition-colors"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                        Subject Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Inquiry regarding bespoke dashboard development..."
                        className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans transition-colors"
                      />
                    </div>

                    {/* Message Box */}
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                        Message Specifications *
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Detail your timeline, project specifications, and functional budget scope..."
                        className="w-full px-4 py-3 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans resize-none transition-colors"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-sans font-bold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer ${
                          isSubmitting
                            ? 'bg-[#1e293b] text-slate-400 border border-[#334155]/50'
                            : 'bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-cyan-500/15'
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <RefreshCw size={14} className="animate-spin text-cyan-400" />
                            Establishing Secure Encryption Link...
                          </>
                        ) : (
                          <>
                            <Send size={14} />
                            Transmit Project Inquiry
                          </>
                        )}
                      </motion.button>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
                      <CheckCircle2 size={36} className="stroke-[2.5]" />
                    </div>
                    
                    <h3 className="font-display font-extrabold text-2xl text-white">
                      Transmission Success!
                    </h3>
                    
                    <p className="mt-3 text-slate-400 text-sm font-sans leading-relaxed max-w-sm">
                      Thank you for reaching out! Your project inquiry has been securely stored.
                      You can test viewing this message by unlocking **Admin Mode** in the header navbar.
                    </p>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="mt-8 px-5 py-2.5 rounded-xl bg-[#1e293b] border border-[#334155] hover:bg-[#334155] text-slate-200 hover:text-white transition-all text-xs font-sans font-bold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
