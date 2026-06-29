import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Inbox,
  ShieldAlert,
  Trash2,
  Mail,
  Calendar,
  CheckCircle,
  HelpCircle,
  RefreshCw,
  LogOut,
  Sparkles,
  Plus,
  Edit,
  Briefcase,
  Code,
  Smartphone,
  Terminal,
  Layers
} from 'lucide-react';
import { ContactMessage, Project } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ContactMessage[];
  onMarkRead: (id: string) => void;
  onDeleteMessage: (id: string) => void;
  onResetPortfolio: () => void;
  onLogout: () => void;
  // Project Management Props
  projects: Project[];
  onAddProjectClick: () => void;
  onEditProjectClick: (project: Project) => void;
  onDeleteProject: (id: string) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  messages,
  onMarkRead,
  onDeleteMessage,
  onResetPortfolio,
  onLogout,
  projects,
  onAddProjectClick,
  onEditProjectClick,
  onDeleteProject
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = React.useState<'inbox' | 'projects' | 'settings'>('inbox');
  const [selectedMessage, setSelectedMessage] = React.useState<ContactMessage | null>(null);

  const unreadCount = messages.filter((m) => !m.read).length;

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Recent';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web':
        return <Code size={12} className="text-cyan-400" />;
      case 'mobile':
        return <Smartphone size={12} className="text-indigo-400" />;
      case 'software':
        return <Terminal size={12} className="text-emerald-400" />;
      default:
        return <Layers size={12} className="text-amber-400" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backing Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          {/* Drawer Body Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 190 }}
            className="w-full max-w-lg bg-[#0d1425] border-l border-[#1e293b] h-full shadow-2xl relative z-10 flex flex-col"
          >
            {/* Header Block */}
            <div className="p-6 border-b border-[#1e293b] flex items-center justify-between bg-[#0f172a]/90 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-inner">
                  <ShieldAlert size={18} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-white text-base">
                    Developer Control Desk
                  </h3>
                  <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                    Authorized Terminal Mode
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onLogout}
                  className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors duration-200"
                  title="Logout Admin"
                >
                  <LogOut size={14} />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-slate-900 border border-[#334155]/40 text-slate-400 hover:text-white hover:scale-105 transition-all"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Sub-tabs Navigation */}
            <div className="flex flex-wrap border-b border-[#1e293b]/50 bg-[#0b0f19] px-4 py-2 gap-1">
              <button
                onClick={() => {
                  setActiveTab('inbox');
                  setSelectedMessage(null);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-sans font-bold tracking-wide transition-all cursor-pointer ${
                  activeTab === 'inbox'
                    ? 'bg-[#1e293b] text-cyan-400 border border-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Inbox size={14} />
                Client Inbox
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-[9px] font-sans font-bold text-white leading-none">
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setActiveTab('projects');
                  setSelectedMessage(null);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-sans font-bold tracking-wide transition-all cursor-pointer ${
                  activeTab === 'projects'
                    ? 'bg-[#1e293b] text-cyan-400 border border-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Briefcase size={14} />
                Manage Projects
              </button>

              <button
                onClick={() => {
                  setActiveTab('settings');
                  setSelectedMessage(null);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-sans font-bold tracking-wide transition-all cursor-pointer ${
                  activeTab === 'settings'
                    ? 'bg-[#1e293b] text-cyan-400 border border-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <RefreshCw size={14} />
                System Controls
              </button>
            </div>

            {/* Scrollable Dashboard Body */}
            <div className="flex-grow overflow-y-auto p-6 bg-[#0a0f1d] text-slate-300 text-sm">
              <AnimatePresence mode="wait">
                
                {/* 1. CLIENT INBOX TAB */}
                {activeTab === 'inbox' && (
                  <motion.div
                    key="inbox-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="h-full flex flex-col"
                  >
                    {selectedMessage ? (
                      /* MESSAGE EXPANDED VIEW */
                      <div className="space-y-5 flex flex-col h-full bg-[#0f172a]/40 border border-[#1e293b]/70 rounded-2xl p-5">
                        <button
                          onClick={() => setSelectedMessage(null)}
                          className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1 self-start"
                        >
                          ← Back to Message Log
                        </button>

                        <div className="border-b border-[#1e293b]/50 pb-4">
                          <span className="px-2.5 py-0.5 text-[9px] font-mono text-cyan-400 bg-cyan-500/10 rounded-lg border border-cyan-500/20 uppercase">
                            Client Details
                          </span>
                          <h4 className="font-display font-extrabold text-lg text-white mt-2">
                            {selectedMessage.subject}
                          </h4>
                          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-slate-400">
                            <div>From: <strong className="text-slate-200">{selectedMessage.name}</strong></div>
                            <div>Email: <a href={`mailto:${selectedMessage.email}`} className="text-cyan-400 hover:underline">{selectedMessage.email}</a></div>
                            <div className="flex items-center gap-1">
                              <Calendar size={12} />
                              {formatDate(selectedMessage.createdAt)}
                            </div>
                          </div>
                        </div>

                        <div className="flex-grow font-sans text-slate-300 text-sm leading-relaxed whitespace-pre-wrap py-4 overflow-y-auto border-b border-[#1e293b]/50">
                          {selectedMessage.message}
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          {!selectedMessage.read ? (
                            <button
                              onClick={() => {
                                onMarkRead(selectedMessage.id);
                                setSelectedMessage({ ...selectedMessage, read: true });
                              }}
                              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#070b19] font-sans font-bold text-xs shadow-md transition-colors"
                            >
                              <CheckCircle size={14} />
                              Mark As Read
                            </button>
                          ) : (
                            <span className="flex items-center gap-1 text-slate-400 text-xs font-mono">
                              <CheckCircle size={14} className="text-cyan-400" />
                              Read Confirmed
                            </span>
                          )}

                          <button
                            onClick={() => {
                              onDeleteMessage(selectedMessage.id);
                              setSelectedMessage(null);
                            }}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-all text-xs font-sans font-bold"
                          >
                            <Trash2 size={14} />
                            Purge Message
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* MESSAGES LIST */
                      <div className="space-y-3.5 flex-grow">
                        {messages.length === 0 ? (
                          <div className="py-20 text-center flex flex-col items-center border border-dashed border-[#1e293b] rounded-3xl p-6">
                            <Mail size={32} className="text-slate-500 mb-4 animate-bounce" />
                            <h4 className="font-display font-bold text-white text-sm">Inbox is Pristine</h4>
                            <p className="font-sans text-xs text-slate-400 mt-1">
                              No client messages have been recorded in this session yet. Try sending one through the contact form!
                            </p>
                          </div>
                        ) : (
                          messages.map((m) => (
                            <div
                              key={m.id}
                              onClick={() => {
                                if (!m.read) onMarkRead(m.id);
                                setSelectedMessage(m);
                              }}
                              className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative overflow-hidden ${
                                m.read
                                  ? 'bg-[#0f172a]/40 border-[#1e293b]/50 hover:bg-[#111827]/80'
                                  : 'bg-cyan-500/5 border-cyan-500/30 hover:bg-cyan-500/10 shadow-md shadow-cyan-500/5'
                              }`}
                            >
                              {/* New indicator dot */}
                              {!m.read && (
                                <span className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500" />
                              )}

                              <div className="space-y-1 max-w-sm">
                                <div className="flex items-center gap-2">
                                  <span className="font-display font-bold text-sm text-white">
                                    {m.name}
                                  </span>
                                  {!m.read && (
                                    <span className="px-1.5 py-0.5 text-[8px] font-mono text-cyan-400 bg-cyan-500/10 rounded border border-cyan-500/20 tracking-wider font-bold uppercase">
                                      NEW
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-slate-300 font-sans font-semibold line-clamp-1">
                                  {m.subject}
                                </div>
                                <div className="text-[10px] text-slate-400 font-sans line-clamp-1">
                                  {m.message}
                                </div>
                              </div>

                              <div className="flex sm:flex-col items-end justify-between sm:justify-center shrink-0 gap-2 border-t sm:border-t-0 border-[#1e293b]/50 pt-2 sm:pt-0">
                                <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                                  <Calendar size={10} />
                                  {formatDate(m.createdAt)}
                                </span>
                                
                                <div className="flex gap-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onDeleteMessage(m.id);
                                    }}
                                    className="p-1.5 rounded-lg bg-rose-500/10 border border-rose-500/15 text-rose-400 hover:bg-rose-500 hover:text-white transition-all"
                                    title="Delete Message"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </motion.div>
                )}

                {/* 2. MANAGE PROJECTS TAB (New feature explicitly requested by user) */}
                {activeTab === 'projects' && (
                  <motion.div
                    key="projects-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="space-y-4"
                  >
                    {/* Add Project Quick Trigger Header */}
                    <div className="flex items-center justify-between bg-[#111827]/80 border border-[#1e293b]/80 p-4 rounded-2xl">
                      <div>
                        <h4 className="font-display font-bold text-sm text-white">Project Catalog</h4>
                        <p className="text-[11px] text-slate-400 font-sans mt-0.5">Manage ({projects.length}) active portfolio works</p>
                      </div>
                      <button
                        onClick={onAddProjectClick}
                        className="flex items-center gap-1 px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-sans font-bold text-xs shadow-md transition-colors cursor-pointer"
                      >
                        <Plus size={14} className="stroke-[2.5]" />
                        Add New Work
                      </button>
                    </div>

                    {/* Project Management List */}
                    <div className="space-y-3">
                      {projects.map((p) => (
                        <div
                          key={p.id}
                          className="bg-[#0f172a]/60 border border-[#1e293b]/70 rounded-xl p-3 flex items-center justify-between gap-4 hover:border-[#334155] transition-all"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Project Small thumbnail preview */}
                            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-700/50 bg-slate-900">
                              <img
                                src={p.imageUrl}
                                alt={p.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div className="min-w-0">
                              <div className="font-display font-extrabold text-sm text-slate-200 truncate flex items-center gap-1.5">
                                {p.title}
                                {p.featured && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" title="Featured Work" />
                                )}
                              </div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="flex items-center gap-1 text-[10px] font-mono text-slate-400 capitalize">
                                  {getCategoryIcon(p.category)}
                                  {p.category}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Quick Actions */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => onEditProjectClick(p)}
                              className="p-2 rounded-lg bg-slate-900 border border-[#334155]/60 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all cursor-pointer"
                              title="Edit Specifications"
                            >
                              <Edit size={12} />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${p.title}"?`)) {
                                  onDeleteProject(p.id);
                                }
                              }}
                              className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/15 text-rose-400 hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                              title="Delete Project"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      ))}

                      {projects.length === 0 && (
                        <div className="py-12 text-center border border-dashed border-[#1e293b] rounded-2xl">
                          <Briefcase size={24} className="text-slate-600 mx-auto mb-2" />
                          <p className="text-xs text-slate-400">No active projects inside local database.</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* 3. SYSTEM CONTROLS TAB */}
                {activeTab === 'settings' && (
                  <motion.div
                    key="settings-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="space-y-6"
                  >
                    <div className="bg-[#0f172a]/60 border border-[#1e293b]/80 rounded-2xl p-5">
                      <h4 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                        <Sparkles size={15} className="text-cyan-400" />
                        CMS Data Synchronization
                      </h4>
                      <p className="mt-2 font-sans text-xs text-slate-400 leading-relaxed">
                        Shoriful Islam Portfolio includes a lightweight localStorage CMS. If you added, modified, or deleted 
                        any projects, they will be saved. Use this control below to roll back and reset to defaults.
                      </p>

                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to purge all custom changes and restore default projects?')) {
                            onResetPortfolio();
                          }
                        }}
                        className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 hover:from-cyan-500/20 hover:to-indigo-500/20 border border-cyan-500/30 hover:border-cyan-500 text-cyan-400 font-mono text-xs font-bold transition-all cursor-pointer"
                      >
                        <RefreshCw size={13} className="animate-spin-slow" />
                        Restore Default Project List
                      </button>
                    </div>

                    <div className="bg-gradient-to-br from-[#1e1b4b]/30 to-indigo-950/10 border border-[#334155]/50 rounded-2xl p-5 text-slate-400 space-y-3">
                      <h4 className="font-display font-bold text-xs text-indigo-300 flex items-center gap-1">
                        <HelpCircle size={14} />
                        How does client-side CMS work?
                      </h4>
                      <p className="font-sans text-[11px] leading-relaxed">
                        1. **Adding Projects**: Turn on "Admin Mode" in the header, click the "Add Custom Project" 
                        button in the project section, and fill out details. It will immediately render in the catalog.
                      </p>
                      <p className="font-sans text-[11px] leading-relaxed">
                        2. **Modifying Content**: Under Admin Mode, hover over any project card. Click the edit overlay icon 
                        to open a live specifications editor and alter tags, URLs, or text details.
                      </p>
                      <p className="font-sans text-[11px] leading-relaxed">
                        3. **Client Messages**: When a potential client completes the contact form, it is saved 
                        directly in the "Client Inbox" of this Control desk.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
