import { motion } from 'motion/react';
import { Terminal, ArrowRight, Github, Code, ShieldCheck, Zap } from 'lucide-react';
const avatarImg = "https://scontent.fdac207-1.fna.fbcdn.net/v/t39.30808-6/730104427_1513663006973064_2942628049387545121_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEVnJU67EU-7qta01F5rrIER4e_V0q2u3BHh79XSra7cO1-F5wUXv7igCIy7Oj0gBZuDoXxao_03zgbA1lKlyq_&_nc_ohc=ZwLsCyICQNkQ7kNvwHxqrCz&_nc_oc=AdqFHO9LJnLLHdsxJFBKE0ZTfTnaslz0HoChu5c5SyUGwI4OZPSU1cBpIqfrbtzjLeg&_nc_zt=23&_nc_ht=scontent.fdac207-1.fna&_nc_gid=mytNaDuFi1XyJn2PnMWG3A&_nc_ss=7b2a8&oh=00_Af_Uml7B3pNvpbFr5vTwSIrgzlA-ekY_x2Yqt-8Rl3y4pw&oe=6A47E180";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen pt-32 pb-20 flex items-center justify-center relative overflow-hidden bg-[#0a0f1d]"
    >
      {/* Decorative Grid and Blur Backgrounds */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.25]" />
      
      {/* Ambient Blue Glowing Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium mb-6 uppercase tracking-wider"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Available for New Projects
            </motion.div>

            {/* Name and Designation */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight"
            >
              Shoriful Islam
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-1.5 w-20 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full my-4"
            />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-display font-bold text-xl sm:text-2xl lg:text-3xl bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent font-medium"
            >
              Website & Software Developer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl font-sans leading-relaxed text-center lg:text-left"
            >
              I engineer elegant full-stack solutions, high-performance web systems, and developer productivity tools. 
              Focused on modern responsive design, modular architecture, and sub-second page performance.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="group flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-sans font-semibold text-sm hover:from-cyan-400 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-cyan-500/15 group-hover:scale-102 hover:shadow-cyan-400/20"
              >
                Explore My Work
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#111827] border border-[#334155] text-slate-200 hover:text-white hover:bg-[#1e293b] hover:border-slate-500 transition-all duration-300 text-sm font-sans font-semibold"
              >
                <Terminal size={16} className="text-cyan-400" />
                Contact Developer
              </a>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 grid grid-cols-3 gap-6 sm:gap-10 border-t border-[#1e293b] pt-8 w-full max-w-xl"
            >
              <div className="text-center lg:text-left">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">30+</div>
                <div className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">Projects Built</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-cyan-400">10+</div>
                <div className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">Happy Clients</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">5+</div>
                <div className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">Yrs Coding</div>
              </div>
            </motion.div>
          </div>

          {/* Graphic / Avatar */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
            >
              {/* Outer Decorative Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-400 to-indigo-600 opacity-20 blur-xl animate-pulse-slow" />
              
              {/* Frame Container */}
              <div className="absolute inset-0 rounded-3xl bg-[#0f172a] border border-[#1e293b] p-3 shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full rounded-2xl overflow-hidden group">
                  <img
                    src={avatarImg}
                    alt="Shoriful Islam Avatar"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-105 contrast-105 grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  {/* Subtle vignette and dark gradients to elegantly fade/blend the background into the dark slate theme */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1425] via-transparent to-transparent opacity-90 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0d1425]/20 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-radial-vignette pointer-events-none mix-blend-multiply opacity-50" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-cyan-500/20 rounded-2xl pointer-events-none group-hover:ring-cyan-500/40 transition-all duration-500" />
                </div>
              </div>

              {/* Floating Badge 1 */}
              <div className="absolute -top-4 -left-4 bg-[#111827]/90 border border-cyan-500/30 rounded-2xl p-3 flex items-center gap-2.5 backdrop-blur-md shadow-lg">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <Code size={16} />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">Specialist</div>
                  <div className="text-xs font-display font-bold text-white">Full Stack App</div>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute -bottom-4 -right-4 bg-[#111827]/90 border border-indigo-500/30 rounded-2xl p-3 flex items-center gap-2.5 backdrop-blur-md shadow-lg">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <Zap size={16} />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">Speed</div>
                  <div className="text-xs font-display font-bold text-white">Optimized UX</div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
