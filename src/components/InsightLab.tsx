import { motion } from 'motion/react';
import { Play, Terminal, Users, ExternalLink } from 'lucide-react';

export default function InsightLab() {
  return (
    <section 
      id="insight-lab" 
      className="py-32 px-6 relative border-t border-white/5 bg-[#050505] overflow-hidden"
    >
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      {/* Vertical fade masking */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#050505] to-transparent pointer-events-none z-0"></div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
             <span className="h-px w-10 bg-primary"></span>
             <span className="text-primary font-mono text-sm tracking-wider uppercase">Social Proof & Education</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Inside the Lab: <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">PAP Insight</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          
          {/* Card 1: Hero Video (Bento Main View) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 30, delay: 0.1 }}
            className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-[2.5rem] border border-white/5 hover:border-primary/40 transition-colors duration-500 shadow-2xl glass"
          >
            {/* Dark Matrix Overlay */}
            <div className="absolute inset-0 bg-[#050505]/40 mix-blend-overlay z-10 pointer-events-none transition-all duration-500 group-hover:bg-transparent"></div>
            
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none filter grayscale group-hover:grayscale-0"
              src="https://cdn.pixabay.com/video/2021/08/04/83866-584742411_large.mp4" 
            />
            
            {/* Internal HUD Elements */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-20 pointer-events-none"></div>

            <div className="absolute top-8 left-8 z-30 px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 flex items-center gap-2 backdrop-blur-md shadow-[0_0_20px_rgba(0,212,255,0.2)]">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(0,212,255,1)]"></div>
              <span className="text-[10px] font-mono text-primary font-bold tracking-widest uppercase">Live on YouTube</span>
            </div>

            <div className="absolute bottom-8 left-8 right-8 z-30">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 max-w-lg leading-tight">
                Decoding AI-Assisted Development & Motion Workflows
              </h3>
              <p className="text-foreground/60 font-light max-w-md line-clamp-2 mix-blend-screen text-sm md:text-base">
                An exclusive look into the trenches. We tear down modern architectural constraints and show the community how to build faster.
              </p>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-16 h-16 rounded-full glass border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]">
               <Play className="w-6 h-6 text-primary ml-1" />
            </div>
          </motion.div>

          {/* Card 2: Narrative Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 30, delay: 0.2 }}
            className="glass rounded-[2.5rem] p-8 flex flex-col relative overflow-hidden group hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 border-white/5 hover:border-white/20"
          >
            <div className="absolute top-0 right-0 p-6 opacity-30 group-hover:opacity-100 transition-opacity duration-500">
              <Terminal className="w-8 h-8 text-white/50" />
            </div>
            <div className="mt-auto">
              <p className="text-sm leading-relaxed text-foreground/70 font-light italic">
                "Through PAP Insight, I do not just build products, but push the boundaries of bleeding-edge AI computing and shatter standard development timelines. Sharing these architectures globally is absolute proof of my commitment to continuous learning."
              </p>
            </div>
          </motion.div>

          {/* Card 3: Social Proof / CTA Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 30, delay: 0.3 }}
            className="glass rounded-[2.5rem] p-8 flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 border-primary/20 bg-primary/5 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,212,255,0.15)]"
          >
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
               </div>
               <div>
                 <div className="text-2xl font-mono font-bold text-foreground">1,000+</div>
                 <div className="text-[10px] uppercase tracking-widest text-primary/80 font-mono">Tech Enthusiasts</div>
               </div>
            </div>

            <button className="w-full mt-auto relative overflow-hidden group/btn bg-white/5 hover:bg-primary border border-white/10 hover:border-primary rounded-xl py-4 flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 shadow-[0_0_0_rgba(0,212,255,0)] hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]">
              {/* Button text swap mechanic */}
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-white group-hover/btn:text-black absolute transition-all duration-300 translate-y-0 group-hover/btn:-translate-y-full opacity-100 group-hover/btn:opacity-0">
                Enter the Lab
              </span>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-black absolute transition-all duration-300 translate-y-full group-hover/btn:translate-y-0 opacity-0 group-hover/btn:opacity-100 flex items-center gap-2">
                Subscribe <ExternalLink className="w-3 h-3" />
              </span>
              <span className="opacity-0">Enter the Lab</span> {/* For layout spacing logic only */}
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
