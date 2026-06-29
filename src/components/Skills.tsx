import { motion } from 'motion/react';
import { Code, Server, Laptop, Settings, ChevronRight, Check } from 'lucide-react';
import { SkillCategory } from '../types';

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Architecture',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 98 },
      { name: 'State Management (Redux/Context)', level: 85 },
      { name: 'Responsive UI/UX Design', level: 92 }
    ]
  },
  {
    title: 'Backend & Systems',
    skills: [
      { name: 'Node.js & Express', level: 90 },
      { name: 'REST & GraphQL APIs', level: 88 },
      { name: 'Relational SQL (PostgreSQL)', level: 82 },
      { name: 'NoSQL Databases (MongoDB)', level: 85 },
      { name: 'Firebase (Auth/Firestore)', level: 88 }
    ]
  },
  {
    title: 'Languages & Core Logic',
    skills: [
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'Go (Golang)', level: 75 },
      { name: 'Object-Oriented Programming', level: 88 },
      { name: 'Data Structures & Algorithms', level: 80 }
    ]
  },
  {
    title: 'Tools & Workflows',
    skills: [
      { name: 'Git / GitHub', level: 92 },
      { name: 'Docker / Containers', level: 78 },
      { name: 'Vite / Webpack Build Tools', level: 90 },
      { name: 'Linux / Shell Scripting', level: 84 },
      { name: 'CI/CD Pipelines', level: 76 }
    ]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4 }
    }
  };

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Laptop className="text-cyan-400" size={20} />;
      case 1:
        return <Server className="text-indigo-400" size={20} />;
      case 2:
        return <Code className="text-cyan-400" size={20} />;
      default:
        return <Settings className="text-indigo-400" size={20} />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#080d1a] relative overflow-hidden">
      {/* Decorative Blur Bubble */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold bg-cyan-500/5 px-3 py-1 rounded-full border border-cyan-500/10">
            Professional Stack
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-4 tracking-tight">
            Technical Expertise & Skills
          </h2>
          <p className="mt-4 font-sans text-slate-400 text-sm sm:text-base leading-relaxed">
            I specialize in crafting high-efficiency software solutions. Here is a granular breakdown of my engineering capabilities and level of mastery.
          </p>
        </div>

        {/* Skills Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-[#0f172a]/60 border border-[#1e293b]/60 rounded-2xl p-6 sm:p-8 backdrop-blur-md hover:border-[#334155] transition-all duration-300 shadow-xl"
            >
              {/* Category Title Header */}
              <div className="flex items-center gap-3.5 border-b border-[#1e293b] pb-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center border border-[#334155]/40 shadow-inner">
                  {getCategoryIcon(catIdx)}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Progress Lines */}
              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5 text-xs sm:text-sm font-sans font-medium">
                      <span className="text-slate-300 flex items-center gap-1.5">
                        <ChevronRight size={14} className="text-cyan-400" />
                        {skill.name}
                      </span>
                      <span className="text-cyan-400 font-mono text-xs">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="h-2 w-full bg-[#1e293b] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Small Trust Footnote */}
        <div className="mt-12 flex flex-wrap gap-4 items-center justify-center bg-[#0f172a]/40 border border-[#1e293b]/50 rounded-2xl p-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-1 text-slate-400 text-xs font-sans">
            <Check size={14} className="text-cyan-400 stroke-[3]" />
            Clean Code Standards
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center gap-1 text-slate-400 text-xs font-sans">
            <Check size={14} className="text-cyan-400 stroke-[3]" />
            Mobile-First Fluidity
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center gap-1 text-slate-400 text-xs font-sans">
            <Check size={14} className="text-cyan-400 stroke-[3]" />
            SEO & PageSpeed Optimized
          </div>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <div className="flex items-center gap-1 text-slate-400 text-xs font-sans">
            <Check size={14} className="text-cyan-400 stroke-[3]" />
            Accessible (WCAG) Contrast
          </div>
        </div>

      </div>
    </section>
  );
}
