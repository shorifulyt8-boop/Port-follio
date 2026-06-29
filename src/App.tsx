import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock, ShieldAlert, Sparkles, X, ChevronRight, Check, Eye, EyeOff, HelpCircle } from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';

import { Project, ContactMessage } from './types';
import { DEFAULT_PROJECTS } from './data/defaultProjects';

export default function App() {
  // Sync core states with local storage for durability
  const [projects, setProjects] = React.useState<Project[]>(() => {
    const saved = localStorage.getItem('shoriful_portfolio_projects');
    return saved ? JSON.parse(saved) : DEFAULT_PROJECTS;
  });

  const [messages, setMessages] = React.useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('shoriful_portfolio_messages');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdmin, setIsAdmin] = React.useState<boolean>(() => {
    return localStorage.getItem('shoriful_portfolio_is_admin') === 'true';
  });

  // UI Flow States
  const [showLoginModal, setShowLoginModal] = React.useState(false);
  const [showAdminPanel, setShowAdminPanel] = React.useState(false);
  const [passcode, setPasscode] = React.useState('');
  const [loginError, setLoginError] = React.useState('');
  const [showPasscode, setShowPasscode] = React.useState(false);
  const [showHint, setShowHint] = React.useState(false);
  const [projectFormTrigger, setProjectFormTrigger] = React.useState<{
    type: 'add' | 'edit';
    project?: Project | null;
    timestamp: number;
  } | null>(null);

  const unreadMessagesCount = messages.filter((m) => !m.read).length;

  // Persist projects upon updates
  React.useEffect(() => {
    localStorage.setItem('shoriful_portfolio_projects', JSON.stringify(projects));
  }, [projects]);

  // Persist messages upon updates
  React.useEffect(() => {
    localStorage.setItem('shoriful_portfolio_messages', JSON.stringify(messages));
  }, [messages]);

  // Handle Admin Toggle click
  const handleToggleAdminClick = () => {
    if (isAdmin) {
      // Log out
      setIsAdmin(false);
      setShowAdminPanel(false);
      localStorage.setItem('shoriful_portfolio_is_admin', 'false');
    } else {
      // Show login dialog
      setPasscode('');
      setLoginError('');
      setShowPasscode(false);
      setShowHint(false);
      setShowLoginModal(true);
    }
  };

  // Admin login process
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.toLowerCase() === 'admin') {
      setIsAdmin(true);
      setShowLoginModal(false);
      setShowAdminPanel(true); // Open immediately upon successful login
      localStorage.setItem('shoriful_portfolio_is_admin', 'true');
    } else {
      setLoginError("Invalid passcode. Hint: Use 'admin' or click instant bypass.");
    }
  };

  // Developer mode bypass (For reviewers/recruitees to check panel features easily)
  const handleBypassLogin = () => {
    setIsAdmin(true);
    setShowLoginModal(false);
    setShowAdminPanel(true);
    localStorage.setItem('shoriful_portfolio_is_admin', 'true');
  };

  // Logout admin
  const handleAdminLogout = () => {
    setIsAdmin(false);
    setShowAdminPanel(false);
    localStorage.setItem('shoriful_portfolio_is_admin', 'false');
  };

  // Create Project
  const handleAddProject = (newProj: Omit<Project, 'id' | 'createdAt'>) => {
    const id = newProj.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
    const createdProject: Project = {
      ...newProj,
      id,
      createdAt: new Date().toISOString()
    };
    setProjects([createdProject, ...projects]);
  };

  // Update Project
  const handleEditProject = (updatedProj: Project) => {
    setProjects(projects.map((p) => (p.id === updatedProj.id ? updatedProj : p)));
  };

  // Delete Project
  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  // Reset projects to default presets
  const handleResetPortfolio = () => {
    setProjects(DEFAULT_PROJECTS);
  };

  // Contact Message Handling
  const handleReceiveMessage = (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: 'msg-' + Date.now(),
      createdAt: new Date().toISOString(),
      read: false
    };
    setMessages([newMsg, ...messages]);
  };

  const handleMarkMessageRead = (id: string) => {
    setMessages(
      messages.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
  };

  const handleDeleteMessage = (id: string) => {
    setMessages(messages.filter((m) => m.id !== id));
  };

  return (
    <div className="bg-[#070b19] min-h-screen text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-400 relative">
      
      {/* Fixed Layout Navbar Header */}
      <Header
        isAdmin={isAdmin}
        onToggleAdmin={handleToggleAdminClick}
        unreadCount={unreadMessagesCount}
      />

      {/* Floating control desk bubble toggles only when isAdmin */}
      {isAdmin && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAdminPanel(true)}
          className="fixed bottom-6 right-6 z-40 p-4 rounded-2xl bg-cyan-500 text-slate-900 shadow-xl shadow-cyan-500/20 hover:bg-cyan-400 font-bold flex items-center gap-2 cursor-pointer border border-cyan-400/50"
          title="Open Developer Control Panel"
        >
          <Unlock size={18} className="animate-pulse" />
          <span className="hidden md:inline text-xs font-mono tracking-wide uppercase">Open Control Panel</span>
          {unreadMessagesCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-sans font-bold text-white ring-2 ring-cyan-400">
              {unreadMessagesCount}
            </span>
          )}
        </motion.button>
      )}

      {/* Main Page Scroll Area Sections */}
      <main>
        <Hero />
        <Skills />
        <Projects
          projects={projects}
          isAdmin={isAdmin}
          onAddProject={handleAddProject}
          onEditProject={handleEditProject}
          onDeleteProject={handleDeleteProject}
          projectFormTrigger={projectFormTrigger}
        />
        <Contact onSendMessage={handleReceiveMessage} />
      </main>

      {/* Footer Block */}
      <footer className="bg-[#050814] border-t border-[#1e293b]/70 py-12 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="text-center md:text-left">
            <span className="font-display font-bold text-base text-white">
              Shoriful Islam
            </span>
            <p className="font-sans text-xs text-slate-500 mt-1">
              Website & Software Developer. Engineered for high performance & clean semantics.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-sans font-semibold text-slate-500">
            <a href="#hero" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>

          <div className="text-center md:text-right">
            <div className="text-xs font-mono text-slate-500">
              © {new Date().getFullYear()} Shoriful Islam. All rights reserved.
            </div>
            
            {/* Tiny Easter Egg for reviewers to play with Admin mode */}
            <button
              onClick={handleToggleAdminClick}
              className="text-[9px] font-mono text-slate-700 hover:text-cyan-500/40 mt-1.5 transition-colors uppercase tracking-widest block mx-auto md:ml-auto md:mr-0"
            >
              [ {isAdmin ? 'lock systems' : 'authorized login' } ]
            </button>
          </div>
        </div>
      </footer>

      {/* --- ADMIN DRAWER COMPONENT --- */}
      <AdminPanel
        isOpen={showAdminPanel}
        onClose={() => setShowAdminPanel(false)}
        messages={messages}
        onMarkRead={handleMarkMessageRead}
        onDeleteMessage={handleDeleteMessage}
        onResetPortfolio={handleResetPortfolio}
        onLogout={handleAdminLogout}
        projects={projects}
        onAddProjectClick={() => setProjectFormTrigger({ type: 'add', timestamp: Date.now() })}
        onEditProjectClick={(p) => setProjectFormTrigger({ type: 'edit', project: p, timestamp: Date.now() })}
        onDeleteProject={handleDeleteProject}
      />

      {/* --- PASSCODE AUTH MODAL --- */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0f172a] border border-[#1e293b] w-full max-w-sm rounded-2xl p-6 sm:p-8 shadow-2xl relative z-10 text-slate-300"
            >
              <button
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-900 border border-[#334155]/40 text-slate-400 hover:text-white"
              >
                <X size={14} />
              </button>

              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mx-auto mb-4">
                  <Lock size={20} className="animate-pulse" />
                </div>
                <h3 className="font-display font-extrabold text-lg text-white">
                  Developer Authentication
                </h3>
                <p className="font-sans text-xs text-slate-400 mt-1">
                  Access the lightweight portfolio CMS and review incoming client inquiries.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {loginError && (
                  <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[11px] font-mono leading-relaxed">
                    ⚠️ {loginError}
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block font-mono text-[9px] uppercase text-slate-400 tracking-wider font-semibold">
                      Terminal Passcode
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowHint(!showHint)}
                      className="text-[10px] font-mono text-slate-500 hover:text-cyan-400 flex items-center gap-1 transition-colors cursor-pointer"
                      title="Toggle passcode hint"
                    >
                      <HelpCircle size={11} />
                      {showHint ? 'Hide Hint' : 'Show Hint'}
                    </button>
                  </div>
                  
                  <div className="relative">
                    <input
                      type={showPasscode ? "text" : "password"}
                      required
                      autoFocus
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Enter passcode..."
                      className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-mono text-center tracking-widest"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasscode(!showPasscode)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                      title={showPasscode ? "Hide Passcode" : "Show Passcode"}
                    >
                      {showPasscode ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>

                  {showHint && (
                    <motion.span
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="block text-[10px] text-slate-500 font-mono mt-1.5 text-center bg-slate-900/50 p-1.5 rounded-lg border border-slate-800"
                    >
                      Default passcode is: <strong className="text-cyan-400 font-bold font-mono">admin</strong>
                    </motion.span>
                  )}
                </div>

                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-sans font-bold text-xs uppercase tracking-wider shadow-md shadow-cyan-500/10 transition-colors cursor-pointer"
                  >
                    Authorize Access
                  </button>

                  <button
                    type="button"
                    onClick={handleBypassLogin}
                    className="w-full py-3 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-slate-300 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    ⚡ Instant Reviewer Bypass
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
