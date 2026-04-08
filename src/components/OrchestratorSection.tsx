import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Network, Terminal, Zap, ChevronRight, Code } from 'lucide-react';

export default function OrchestratorSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "orchestration",
      title: "Orchestration",
      icon: <Network className="w-5 h-5" />,
      description: "Defining the high-level architecture. Connecting systems, data-flow, and selecting the optimal technology stack for the requested specifications.",
      codeSnippet: "// architecture.ts\nimport { Microservices } from '@orchestrator/core';\n\nconst init = new Microservices({\n  mode: 'distributed',\n  scaling: 'auto',\n  integrations: ['Gemini API', 'Next.js']\n});\n\ninit.start();\n// System architecture loaded and locked."
    },
    {
      id: "prompting",
      title: "Prompting",
      icon: <Terminal className="w-5 h-5" />,
      description: "Directing foundational AI models via intricate context injections to write optimal, highly-tested logic chunks in a fraction of human time.",
      codeSnippet: "> AI AGENT INITIATED\n> Fetching workspace context...\n> Parsing user constraints...\n> Compiling optimal code paths...\n\n[SUCCESS] Component logic generated.\n[SUCCESS] Edge cases accounted for.\n[SUCCESS] Unit tests coverage 100%.\n\n> Awaiting human execution command..."
    },
    {
      id: "execution",
      title: "Execution",
      icon: <Zap className="w-5 h-5" />,
      description: "Assembling generated chunks, ironing out edge cases, and manually tuning interactions and rendering performance to absolute perfection.",
      codeSnippet: "npm run build && npm run deploy\n\nvite v6.4.2 building for production...\n✓ 2080 modules transformed.\ndist/assets/index.css   63.12 kB\ndist/assets/index.js    352.08 kB\n✓ built in 1.02s\n\n[INFO] Time to interactive: 0.8s\n[INFO] Paint frames aligned to 120hz\n\n🚀 Deploy successful."
    }
  ];

  return (
    <section id="how-i-work" className="py-32 px-6 relative border-t border-white/5 bg-[#030303]">
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="flex flex-col md:items-center text-center mb-20 max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-6 justify-center">
            <span className="h-px w-10 bg-primary"></span>
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Workflow</span>
            <span className="h-px w-10 bg-primary"></span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/50">AI-Assisted</span> Process
          </h2>
          <p className="text-foreground/50 text-lg font-light">
            My development cycle fuses human strategic oversight with the raw, instantaneous coding power of generative AI. This is how we move 10x faster.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar / Steps */}
          <div className="md:col-span-5 flex flex-col gap-4">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-6 rounded-[2rem] transition-all duration-300 relative overflow-hidden group border ${isActive ? 'bg-[#111116] border-primary/40 shadow-[0_0_30px_rgba(0,212,255,0.06)]' : 'bg-[#0a0a0f] border-white/5 hover:border-white/20'}`}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary shadow-[0_0_15px_rgba(0,212,255,0.8)]"></div>}
                  <div className="flex items-center justify-between mb-2 relative z-10">
                    <div className={`flex items-center gap-4 transition-colors duration-300 ${isActive ? 'text-primary' : 'text-foreground/50 group-hover:text-foreground/80'}`}>
                      <div className={`p-3 rounded-2xl transition-colors duration-300 ${isActive ? 'bg-primary/10' : 'bg-white/5'}`}>
                        {step.icon}
                      </div>
                      <h3 className="text-2xl font-bold font-mono tracking-tight">0{idx + 1}. {step.title}</h3>
                    </div>
                    <ChevronRight className={`w-6 h-6 transition-all duration-300 ${isActive ? 'text-primary translate-x-1 opacity-100' : 'text-foreground/20 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'}`} />
                  </div>
                  
                  <div className={`grid transition-all duration-500 ease-in-out ${isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <p className="text-foreground/60 leading-relaxed text-sm pt-4 font-light">
                         {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* App Window / Terminal Pane */}
          <div className="md:col-span-7 h-[500px]">
             <div className="glass h-full rounded-[2.5rem] border border-white/5 flex flex-col overflow-hidden relative shadow-2xl group">
              
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50"></div>

              {/* Fake App header */}
              <div className="bg-[#050505]/90 backdrop-blur-md px-6 py-4 flex items-center justify-between relative z-20 border-b border-white/5">
                <div className="flex gap-2.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/50 group-hover:bg-red-500 transition-colors"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/50 group-hover:bg-yellow-500 transition-colors"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500/50 group-hover:bg-green-500 transition-colors"></div>
                </div>
                <div className="text-xs font-mono text-foreground/40 bg-white/5 px-4 py-1.5 rounded-full flex items-center gap-2">
                  <Code className="w-3.5 h-3.5" />
                  term_{steps[activeStep].id}.exe
                </div>
                <div className="w-16"></div> {/* Spacer for symmetry */}
              </div>
              
              {/* App Content */}
              <div className="flex-1 p-8 relative bg-[#0a0a0f] overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,212,255,0.05),transparent_50%)]"></div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="relative z-10 font-mono text-sm md:text-base leading-8 text-primary/80 whitespace-pre-wrap selection:bg-primary/30"
                  >
                    {steps[activeStep].codeSnippet}
                  </motion.div>
                </AnimatePresence>
                
                {/* Blinking Cursor for active Terminal feel */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="absolute bottom-8 left-8 w-3 h-5 bg-primary/70 inline-block"
                />
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
