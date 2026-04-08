import { motion, useInView, animate } from 'motion/react';
import { useRef, useEffect } from 'react';
import { Youtube, Twitter, Github, Mail, Database, Sparkles, Terminal, LayoutTemplate } from 'lucide-react';

function AnimatedCounter({ from = 0, to, duration = 2, delay = 0, suffix = "" }: { from?: number, to: number, duration?: number, delay?: number, suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "0px" });

  useEffect(() => {
    if (inView && nodeRef.current) {
      const controls = animate(from, to, {
        duration: duration,
        delay: delay,
        ease: [0.25, 1, 0.5, 1], // Kinetic ease
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value).toString() + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [from, to, duration, delay, inView, suffix]);

  return <span ref={nodeRef} className="font-mono text-3xl font-black text-foreground">{from}{suffix}</span>;
}

function VisualMatrix() {
  const nodes = [
    { id: 1, x: 15, y: 35 },
    { id: 2, x: 35, y: 20 },
    { id: 3, x: 65, y: 25 },
    { id: 4, x: 85, y: 40 },
    { id: 5, x: 25, y: 65 },
    { id: 6, x: 50, y: 50 },
    { id: 7, x: 75, y: 65 },
    { id: 8, x: 45, y: 80 },
    { id: 9, x: 80, y: 85 },
  ];
  
  const connections = [
    { id: '1-2', start: nodes[0], end: nodes[1] },
    { id: '1-5', start: nodes[0], end: nodes[4] },
    { id: '2-3', start: nodes[1], end: nodes[2] },
    { id: '2-6', start: nodes[1], end: nodes[5] },
    { id: '3-4', start: nodes[2], end: nodes[3] },
    { id: '3-6', start: nodes[2], end: nodes[5] },
    { id: '3-7', start: nodes[2], end: nodes[6] },
    { id: '4-7', start: nodes[3], end: nodes[6] },
    { id: '5-6', start: nodes[4], end: nodes[5] },
    { id: '5-8', start: nodes[4], end: nodes[7] },
    { id: '6-7', start: nodes[5], end: nodes[6] },
    { id: '6-8', start: nodes[5], end: nodes[7] },
    { id: '7-9', start: nodes[6], end: nodes[8] },
    { id: '8-9', start: nodes[7], end: nodes[8] },
  ];

  return (
    <div className="absolute inset-0 w-full h-full bg-[#050505] flex items-center justify-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.08),transparent_50%)] pointer-events-none z-0"></div>
      
      <svg className="absolute w-full h-full z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Draw connections */}
        {connections.map((conn, idx) => (
          <motion.line
            key={conn.id}
            x1={conn.start.x}
            y1={conn.start.y}
            x2={conn.end.x}
            y2={conn.end.y}
            stroke="rgba(0, 212, 255, 0.25)"
            strokeWidth="0.2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, delay: idx * 0.05, ease: "easeInOut" }}
          />
        ))}
        {/* Draw nodes */}
        {nodes.map((node, idx) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r="1"
            fill="#00d4ff"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.8] }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: idx * 0.1, type: "spring" }}
            className="filter drop-shadow-[0_0_3px_rgba(0,212,255,0.9)]"
          >
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2 + (idx % 3)}s`} repeatCount="indefinite" />
          </motion.circle>
        ))}
      </svg>
      
      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none z-20 opacity-[0.05] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjEiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')]"></div>
    </div>
  );
}

export default function AboutMe() {
  return (
    <section id="about" className="py-32 px-6 relative border-t border-white/5 overflow-hidden bg-[#030303]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="order-2 lg:order-1 relative"
          >
            {/* Abstract Visual Matrix */}
            <div className="relative aspect-[3/4] sm:aspect-square rounded-[2.5rem] overflow-hidden group border border-white/5 hover:border-primary/40 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              
              <VisualMatrix />
              
              {/* HUD Frame Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#020202] via-[#020202]/80 to-transparent z-20 pointer-events-none"></div>

              <div className="absolute top-8 left-8 z-30 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(0,212,255,1)]"></div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary/80">Active Sequence</span>
              </div>
              
              {/* Interactive Stats Grid */}
              <div className="absolute bottom-8 inset-x-8 z-30 grid grid-cols-2 gap-4">
                
                <div className="glass p-5 rounded-2xl flex flex-col items-start justify-center border border-white/5 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300">
                  <div className="flex gap-2 items-center mb-1">
                    <Database className="w-5 h-5 text-primary" />
                    <AnimatedCounter to={80} suffix="+" delay={0.2} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-foreground/50 uppercase tracking-widest leading-relaxed">AI Agents<br/>Orchestrated</div>
                </div>

                <div className="glass p-5 rounded-2xl flex flex-col items-start justify-center border border-white/5 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300">
                  <div className="flex gap-2 items-center mb-1">
                    <Sparkles className="w-5 h-5 text-primary" />
                    <AnimatedCounter to={120} suffix="+" delay={0.3} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-foreground/50 uppercase tracking-widest leading-relaxed">Logos<br/>Animated</div>
                </div>

                <div className="glass p-5 rounded-2xl flex flex-col items-start justify-center border border-white/5 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300">
                  <div className="flex gap-2 items-center mb-1">
                    <Terminal className="w-5 h-5 text-primary" />
                    <AnimatedCounter to={10} suffix="x" delay={0.4} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-foreground/50 uppercase tracking-widest leading-relaxed">Faster Dev<br/>Cycle</div>
                </div>

                <div className="glass p-5 rounded-2xl flex flex-col items-start justify-center border border-white/5 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300">
                  <div className="flex gap-2 items-center mb-1">
                    <LayoutTemplate className="w-5 h-5 text-primary" />
                    <AnimatedCounter to={50} suffix="+" delay={0.5} />
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-foreground/50 uppercase tracking-widest leading-relaxed">Android UI<br/>Components</div>
                </div>

              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-6">
               <span className="h-px w-10 bg-primary"></span>
               <span className="text-primary font-mono text-sm tracking-wider uppercase">System Protocol</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-[1.1]">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/50">Human</span><br/>in the Loop.
            </h2>
            <div className="space-y-6 text-foreground/60 leading-relaxed font-light text-lg">
              <p>
                Hello, I am <span className="text-foreground font-medium">Sidiq</span>. I believe the frontier of product development lies in the seamless synchronization between robust mechanical computation and human creative serendipity.
              </p>
              <p>
                Operating as a <span className="text-foreground italic">Creative Technologist</span>, I am not merely an AI user, but its precise conductor. I orchestrate foundational models to handle boilerplate architectural complexity through 'Vibe Coding', unlocking the bandwidth to obsess over rendering performance, state management, and immersive interactions.
              </p>
              <p>
                By unifying machine logic with human aesthetics, I deliver artifacts that perform flawlessly at scale while feeling distinctly organic and professional.
              </p>
            </div>
            
            <div className="mt-12 flex gap-4">
              <a href="#" className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-all duration-200 group active:scale-95 hover:-translate-y-1">
                <Github className="w-6 h-6 border-none" />
              </a>
              <a href="#" className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-all duration-200 group active:scale-95 hover:-translate-y-1">
                <Twitter className="w-6 h-6 border-none" />
              </a>
              <a href="#" className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-all duration-200 group active:scale-95 hover:-translate-y-1">
                <Youtube className="w-6 h-6 border-none" />
              </a>
              <a href="#" className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-all duration-200 group active:scale-95 hover:-translate-y-1">
                <Mail className="w-6 h-6 border-none" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
