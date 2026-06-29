import React from 'react';
import { motion } from 'motion/react';
import { Code, Lock, Unlock, Mail, Briefcase, User, Sparkles, MessageSquare } from 'lucide-react';

interface HeaderProps {
  isAdmin: boolean;
  onToggleAdmin: () => void;
  unreadCount: number;
}

export default function Header({ isAdmin, onToggleAdmin, unreadCount }: HeaderProps) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0b1329]/80 backdrop-blur-md border-b border-[#1e293b]/50 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
      id="site-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/10 group-hover:scale-105 transition-transform duration-300">
            <Code size={20} className="stroke-[2.5]" />
          </div>
          <div>
            <span className="font-display font-bold text-lg text-white group-hover:text-cyan-400 transition-colors duration-300">
              Shoriful Islam
            </span>
            <span className="hidden sm:block text-[10px] font-mono text-cyan-400 tracking-wider uppercase font-semibold">
              Developer Portfolio
            </span>
          </div>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#hero"
            className="font-sans font-medium text-sm text-slate-300 hover:text-cyan-400 transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="#skills"
            className="font-sans font-medium text-sm text-slate-300 hover:text-cyan-400 transition-colors duration-200"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="font-sans font-medium text-sm text-slate-300 hover:text-cyan-400 transition-colors duration-200 animate-pulse-slow"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="font-sans font-medium text-sm text-slate-300 hover:text-cyan-400 transition-colors duration-200"
          >
            Contact
          </a>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3">
          {/* Contact Quick Button */}
          <a
            href="#contact"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1e293b] border border-[#334155]/50 text-slate-200 hover:text-white hover:bg-[#334155]/50 hover:border-cyan-500/40 transition-all duration-300 text-xs font-medium"
          >
            <Mail size={14} className="text-cyan-400" />
            Let's Talk
          </a>

          {/* Admin Toggle Switch */}
          <button
            onClick={onToggleAdmin}
            id="admin-toggle-btn"
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono font-medium transition-all duration-300 relative overflow-visible ${
              isAdmin
                ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-md shadow-cyan-500/10'
                : 'bg-[#0f172a] border-[#334155]/70 text-slate-400 hover:text-slate-200 hover:border-slate-500'
            }`}
          >
            {isAdmin ? (
              <>
                <Unlock size={14} className="animate-bounce" />
                <span>Admin: Active</span>
              </>
            ) : (
              <>
                <Lock size={14} />
                <span>Admin Mode</span>
              </>
            )}

            {/* Notification Badge for Unread Admin Messages */}
            {!isAdmin && unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-sans font-bold text-white ring-2 ring-[#0b1329] animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}
