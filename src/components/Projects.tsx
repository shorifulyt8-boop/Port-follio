import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code,
  ExternalLink,
  Github,
  Plus,
  Edit,
  Trash,
  X,
  Sparkles,
  Layers,
  Smartphone,
  Terminal,
  Grid
} from 'lucide-react';
import { Project, ProjectCategory } from '../types';

interface ProjectsProps {
  projects: Project[];
  isAdmin: boolean;
  onAddProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  projectFormTrigger?: {
    type: 'add' | 'edit';
    project?: Project | null;
    timestamp: number;
  } | null;
}

const PRESET_IMAGES = [
  { label: 'Web Analytics (Unsplash)', value: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80' },
  { label: 'Terminal CLI (Unsplash)', value: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=800&q=80' },
  { label: 'Workout Companion (Unsplash)', value: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80' },
  { label: 'Secure Messenger (Unsplash)', value: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80' },
  { label: 'Generic Coding (Unsplash)', value: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80' }
];

export default function Projects({
  projects,
  isAdmin,
  onAddProject,
  onEditProject,
  onDeleteProject,
  projectFormTrigger
}: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<ProjectCategory | 'all'>('all');
  const [activeDetailsProject, setActiveDetailsProject] = React.useState<Project | null>(null);
  
  // Form states (Used for both add & edit)
  const [showFormModal, setShowFormModal] = React.useState(false);
  const [editingProject, setEditingProject] = React.useState<Project | null>(null);
  const [formError, setFormError] = React.useState('');

  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [extendedDescription, setExtendedDescription] = React.useState('');
  const [category, setCategory] = React.useState<ProjectCategory>('web');
  const [techStackInput, setTechStackInput] = React.useState('');
  const [imageUrl, setImageUrl] = React.useState('');
  const [demoUrl, setDemoUrl] = React.useState('');
  const [githubUrl, setGithubUrl] = React.useState('');
  const [featured, setFeatured] = React.useState(false);

  // Filter projects
  const filteredProjects = projects.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  // Handle open Form (Add Mode)
  const openAddMode = () => {
    setEditingProject(null);
    setTitle('');
    setDescription('');
    setExtendedDescription('');
    setCategory('web');
    setTechStackInput('React, TypeScript, Tailwind');
    setImageUrl(PRESET_IMAGES[4].value);
    setDemoUrl('https://example.com');
    setGithubUrl('https://github.com/shoriful-dev');
    setFeatured(false);
    setFormError('');
    setShowFormModal(true);
  };

  // Direct edit mode helper (works without click/mouse event)
  const openEditModeDirect = (p: Project) => {
    setEditingProject(p);
    setTitle(p.title);
    setDescription(p.description);
    setExtendedDescription(p.extendedDescription || '');
    setCategory(p.category);
    setTechStackInput(p.techStack.join(', '));
    setImageUrl(p.imageUrl);
    setDemoUrl(p.demoUrl || '');
    setGithubUrl(p.githubUrl || '');
    setFeatured(p.featured);
    setFormError('');
    setShowFormModal(true);
  };

  // Handle open Form (Edit Mode)
  const openEditMode = (p: Project, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering details modal
    openEditModeDirect(p);
  };

  // Listen to outer triggers from control desk
  React.useEffect(() => {
    if (projectFormTrigger) {
      if (projectFormTrigger.type === 'add') {
        openAddMode();
      } else if (projectFormTrigger.type === 'edit' && projectFormTrigger.project) {
        openEditModeDirect(projectFormTrigger.project);
      }
    }
  }, [projectFormTrigger]);

  // Form submit handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setFormError('Title and Short Description are required fields.');
      return;
    }

    const techStack = techStackInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    if (editingProject) {
      // Edit mode
      onEditProject({
        ...editingProject,
        title,
        description,
        extendedDescription: extendedDescription.trim() || undefined,
        category,
        techStack,
        imageUrl: imageUrl || 'https://picsum.photos/seed/default/800/600',
        demoUrl: demoUrl.trim() || undefined,
        githubUrl: githubUrl.trim() || undefined,
        featured
      });
    } else {
      // Add mode
      onAddProject({
        title,
        description,
        extendedDescription: extendedDescription.trim() || undefined,
        category,
        techStack,
        imageUrl: imageUrl || 'https://picsum.photos/seed/default/800/600',
        demoUrl: demoUrl.trim() || undefined,
        githubUrl: githubUrl.trim() || undefined,
        featured
      });
    }

    setShowFormModal(false);
  };

  const getCategoryIcon = (cat: ProjectCategory) => {
    switch (cat) {
      case 'web':
        return <Code size={14} />;
      case 'mobile':
        return <Smartphone size={14} />;
      case 'software':
        return <Terminal size={14} />;
      default:
        return <Layers size={14} />;
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#0a0f1d] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-center md:text-left">
            <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold bg-cyan-500/5 px-3 py-1 rounded-full border border-cyan-500/10">
              Developer Portfolio
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-4 tracking-tight">
              Featured Creations
            </h2>
            <p className="mt-4 font-sans text-slate-400 text-sm sm:text-base leading-relaxed">
              A curated catalog of software projects, bespoke websites, and low-level CLI utilities. Click on any card to view detailed specifications.
            </p>
          </div>

          {/* Admin "Add Project" Trigger Button */}
          {isAdmin && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={openAddMode}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#070b19] font-sans font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all cursor-pointer self-center md:self-end"
            >
              <Plus size={18} className="stroke-[2.5]" />
              Add Custom Project
            </motion.button>
          )}
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-10 border-b border-[#1e293b] pb-5">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-semibold transition-all duration-300 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-400'
                : 'bg-[#111827] border border-[#334155]/35 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Grid size={13} />
            All Works ({projects.length})
          </button>
          <button
            onClick={() => setSelectedCategory('web')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-semibold transition-all duration-300 cursor-pointer ${
              selectedCategory === 'web'
                ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-400'
                : 'bg-[#111827] border border-[#334155]/35 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code size={13} />
            Web Apps ({projects.filter((p) => p.category === 'web').length})
          </button>
          <button
            onClick={() => setSelectedCategory('mobile')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-semibold transition-all duration-300 cursor-pointer ${
              selectedCategory === 'mobile'
                ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-400'
                : 'bg-[#111827] border border-[#334155]/35 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone size={13} />
            Mobile Apps ({projects.filter((p) => p.category === 'mobile').length})
          </button>
          <button
            onClick={() => setSelectedCategory('software')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-semibold transition-all duration-300 cursor-pointer ${
              selectedCategory === 'software'
                ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 text-cyan-400'
                : 'bg-[#111827] border border-[#334155]/35 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal size={13} />
            Software/CLI ({projects.filter((p) => p.category === 'software').length})
          </button>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="bg-[#111827]/40 border border-[#1e293b]/70 rounded-3xl p-12 text-center max-w-lg mx-auto">
            <span className="text-4xl">📁</span>
            <h3 className="font-display font-bold text-lg text-white mt-4">No Projects Found</h3>
            <p className="font-sans text-slate-400 text-sm mt-1.5 leading-relaxed">
              There are currently no projects matching this category filters.
            </p>
            {isAdmin && (
              <button
                onClick={openAddMode}
                className="mt-5 px-4.5 py-2.5 rounded-xl bg-[#1e293b] border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium hover:bg-cyan-500/5 transition-all"
              >
                Create One Now
              </button>
            )}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((p) => (
            <motion.div
              layout
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10, scale: 1.015 }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
                layout: { duration: 0.4 }
              }}
              onClick={() => setActiveDetailsProject(p)}
              className="group bg-[#0f172a]/70 border border-[#1e293b]/80 rounded-2xl overflow-hidden backdrop-blur-md hover:border-[#334155]/80 hover:shadow-2xl hover:shadow-cyan-500/10 transition-shadow duration-300 flex flex-col h-full relative cursor-pointer"
            >
              {/* Image Banner */}
              <div className="h-48 w-full overflow-hidden relative">
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                />
                
                {/* Visual Category Label */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/50 text-xs text-cyan-400 font-mono font-semibold backdrop-blur-sm">
                  {getCategoryIcon(p.category)}
                  <span className="capitalize">{p.category}</span>
                </div>

                {/* Featured Badge */}
                {p.featured && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-cyan-400 text-slate-900 text-[10px] font-mono font-extrabold tracking-wider uppercase">
                    <Sparkles size={10} className="fill-slate-900" />
                    Featured
                  </div>
                )}

                {/* Admin Quick Action Hover Bar */}
                {isAdmin && (
                  <div className="absolute inset-0 bg-[#070b19]/80 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <button
                      onClick={(e) => openEditMode(p, e)}
                      className="p-3 bg-cyan-500 text-slate-900 rounded-xl hover:scale-110 transition-transform"
                      title="Edit Project Details"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Are you sure you want to delete "${p.title}"?`)) {
                          onDeleteProject(p.id);
                        }
                      }}
                      className="p-3 bg-rose-500 text-white rounded-xl hover:scale-110 transition-transform"
                      title="Delete Project"
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-display font-extrabold text-lg text-white group-hover:text-cyan-400 transition-colors duration-200">
                  {p.title}
                </h3>
                
                <p className="mt-3 text-sm text-slate-400 font-sans leading-relaxed line-clamp-3 flex-grow">
                  {p.description}
                </p>

                {/* Stack Badges Limit to 4 for card clean layout */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-[#1e293b]/50 border border-[#334155]/30 font-mono text-[10px] text-slate-300 uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                  {p.techStack.length > 4 && (
                    <span className="px-2 py-1 rounded-lg bg-indigo-500/10 font-mono text-[10px] text-indigo-400 font-bold uppercase">
                      +{p.techStack.length - 4} More
                    </span>
                  )}
                </div>

                {/* Card Action Link Footers */}
                <div className="mt-6 pt-4 border-t border-[#1e293b]/50 flex items-center justify-between text-xs font-sans font-bold text-cyan-400">
                  <span className="group-hover:translate-x-1.5 transition-transform duration-300 flex items-center gap-1">
                    View Details & Specs
                    <span>→</span>
                  </span>
                  
                  <div className="flex gap-3 text-slate-400">
                    {p.githubUrl && <Github size={14} className="hover:text-white transition-colors" />}
                    {p.demoUrl && <ExternalLink size={14} className="hover:text-white transition-colors" />}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- DETAILED VIEW MODAL --- */}
        <AnimatePresence>
          {activeDetailsProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backing Blur Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveDetailsProject(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              />

              {/* Modal Body Card */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="bg-[#0f172a] border border-[#1e293b] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative z-10 max-h-[90vh] flex flex-col"
              >
                {/* Floating Close Button */}
                <button
                  onClick={() => setActiveDetailsProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900/95 text-slate-400 hover:text-white hover:scale-105 border border-[#334155]/40 transition-all z-20"
                >
                  <X size={16} />
                </button>

                {/* Header Banner Image */}
                <div className="h-56 sm:h-64 w-full relative">
                  <img
                    src={activeDetailsProject.imageUrl}
                    alt={activeDetailsProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute bottom-4 left-6 flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-[#334155]/40 text-xs text-cyan-400 font-mono font-semibold">
                    {getCategoryIcon(activeDetailsProject.category)}
                    <span className="capitalize">{activeDetailsProject.category}</span>
                  </div>
                </div>

                {/* Modal Info Details */}
                <div className="p-6 sm:p-8 overflow-y-auto flex-grow">
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    {activeDetailsProject.title}
                  </h3>
                  
                  <div className="mt-4 font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
                    {activeDetailsProject.extendedDescription || activeDetailsProject.description}
                  </div>

                  {/* Core Specifications / Tech Tags */}
                  <div className="mt-8">
                    <h4 className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-3">
                      Technology Matrix / Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeDetailsProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-xl bg-[#1e293b] border border-[#334155]/50 font-mono text-xs text-cyan-400 uppercase font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* External Links buttons */}
                  <div className="mt-8 pt-6 border-t border-[#1e293b] flex flex-wrap gap-4">
                    {activeDetailsProject.demoUrl && (
                      <a
                        href={activeDetailsProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-sans font-semibold text-sm hover:from-cyan-400 hover:to-indigo-500 transition-all duration-300"
                      >
                        <ExternalLink size={16} />
                        Launch Live Sandbox
                      </a>
                    )}
                    {activeDetailsProject.githubUrl && (
                      <a
                        href={activeDetailsProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1e293b] border border-[#334155] text-slate-200 hover:text-white hover:bg-[#334155]/50 transition-all text-sm font-sans font-semibold"
                      >
                        <Github size={16} />
                        Review Source Repository
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* --- ADD / EDIT FORM MODAL --- */}
        <AnimatePresence>
          {showFormModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowFormModal(false)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="bg-[#0f172a] border border-[#1e293b] w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl relative z-10 max-h-[92vh] flex flex-col"
              >
                {/* Form Header */}
                <div className="p-6 border-b border-[#1e293b] flex items-center justify-between">
                  <h3 className="font-display font-extrabold text-xl text-white flex items-center gap-2">
                    <Sparkles size={18} className="text-cyan-400 animate-spin-slow" />
                    {editingProject ? 'Edit Project Specifications' : 'Scaffold New Project'}
                  </h3>
                  <button
                    onClick={() => setShowFormModal(false)}
                    className="p-1.5 rounded-xl bg-slate-900 border border-[#334155]/50 text-slate-400 hover:text-white"
                  >
                    <X size={15} />
                  </button>
                </div>

                {/* Form Scrollable Body */}
                <form onSubmit={handleFormSubmit} className="p-6 overflow-y-auto flex-grow space-y-4 text-slate-300 text-sm">
                  {formError && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono">
                      ⚠️ {formError}
                    </div>
                  )}

                  {/* Title & Category Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                        Project Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Nexus Dashboard"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b] border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans"
                      >
                        <option value="web">Web Application</option>
                        <option value="mobile">Mobile Application</option>
                        <option value="software">Software / CLI Utility</option>
                        <option value="other">Bespoke / Custom Tech</option>
                      </select>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                      Short Description (Card Summary) *
                    </label>
                    <input
                      type="text"
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Brief one-liner summarizing the project value..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans"
                    />
                  </div>

                  {/* Extended Description */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                      Detailed Case Study / Specifications (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={extendedDescription}
                      onChange={(e) => setExtendedDescription(e.target.value)}
                      placeholder="Explain architecture, problem statement, key results, and engineering achievements..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans resize-none"
                    />
                  </div>

                  {/* Tech Stack Input */}
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                      Technologies used (comma separated)
                    </label>
                    <input
                      type="text"
                      value={techStackInput}
                      onChange={(e) => setTechStackInput(e.target.value)}
                      placeholder="React, TypeScript, Tailwind, D3, Express"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans"
                    />
                  </div>

                  {/* Image Selector & Text Input */}
                  <div className="space-y-2">
                    <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold">
                      Cover Image Banner
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <div className="sm:col-span-5">
                        <select
                          onChange={(e) => setImageUrl(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-[#1e293b] border border-[#334155]/50 focus:outline-none text-white text-xs font-sans"
                        >
                          <option value="">-- Custom URL --</option>
                          {PRESET_IMAGES.map((preset) => (
                            <option key={preset.label} value={preset.value}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-7">
                        <input
                          type="text"
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          placeholder="Or paste custom image HTTP URL..."
                          className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Demo URL & Github URL Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                        Live Demo URL
                      </label>
                      <input
                        type="url"
                        value={demoUrl}
                        onChange={(e) => setDemoUrl(e.target.value)}
                        placeholder="https://nexus-dashboard.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase text-slate-400 tracking-wider font-semibold mb-1.5">
                        GitHub Repo URL
                      </label>
                      <input
                        type="url"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        placeholder="https://github.com/shoriful-dev"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b]/40 border border-[#334155]/50 focus:border-cyan-400 focus:outline-none text-white text-xs font-sans"
                      />
                    </div>
                  </div>

                  {/* Featured Checklist */}
                  <div className="flex items-center gap-2.5 pt-2">
                    <input
                      type="checkbox"
                      id="featured-checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="w-4 h-4 accent-cyan-500 rounded border-slate-700 bg-slate-900"
                    />
                    <label htmlFor="featured-checkbox" className="font-sans text-xs text-slate-300 font-medium select-none cursor-pointer">
                      Feature this project in landing highlights
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 border-t border-[#1e293b] flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowFormModal(false)}
                      className="px-4 py-2 rounded-xl border border-[#334155]/50 text-slate-400 hover:text-white hover:bg-[#1e293b] text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-sans font-bold text-xs shadow-md shadow-cyan-500/10 cursor-pointer"
                    >
                      {editingProject ? 'Save Specifications' : 'Build & Deploy'}
                    </button>
                  </div>

                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
