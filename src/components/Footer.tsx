import { Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/10 bg-[#030303] relative overflow-hidden">
      {/* Top Laser Accent */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00ffcc]/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Main Grid: Identity vs Matrix */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
          
          {/* Identity Brand */}
          <div className="flex flex-col items-start gap-3">
            <div className="text-4xl font-black tracking-tighter text-white">SIDIQ<span className="text-primary">.</span></div>
            <div className="text-[10px] sm:text-xs uppercase font-mono tracking-[0.2em] text-foreground/50 border-l-[2px] border-primary/50 pl-4 py-1">
              AI-Assisted Builder // Est. 2026
            </div>
          </div>

          {/* Navigation Matrix */}
          <div className="flex flex-col gap-4 w-full lg:w-auto border-t border-white/5 pt-6 lg:border-none lg:pt-0">
            <div className="text-[10px] font-mono text-foreground/30 uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="w-2 h-[1px] bg-foreground/30"></span> Navigation Matrix
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12">
              {[
                { name: 'Home', href: '#' },
                { name: 'Workflow', href: '#workflow' }, // Adjust if ID is different
                { name: 'Portfolio', href: '#portfolio' },
                { name: 'Lab', href: '#insight-lab' }
              ].map((link) => (
                <a 
                  href={link.href} 
                  key={link.name} 
                  className="text-xs font-mono font-semibold uppercase text-foreground/60 hover:text-[#00ffcc] hover:translate-x-[2px] transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#00ffcc]">&gt;</span>
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          
          {/* Status Indicator */}
          <div className="flex flex-col items-start lg:items-end mt-4 lg:mt-0 w-full lg:w-auto border-t border-white/5 pt-6 lg:border-none lg:pt-0">
            <div className="flex items-center gap-3 px-5 py-2.5 border border-[#00ffcc]/20 bg-[#00ffcc]/5 shadow-[0_0_20px_rgba(0,255,204,0.05)] rounded-md backdrop-blur-sm">
              <div className="w-2 h-2 bg-[#00ffcc] rounded-full animate-pulse shadow-[0_0_10px_#00ffcc]"></div>
              <span className="text-[10px] font-mono tracking-widest text-[#00ffcc] uppercase font-bold">System Status: Optimized</span>
            </div>
          </div>

        </div>

        {/* Copyright Note */}
        <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-white/5">
          <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-foreground/40 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-foreground/30" />
            © 2026 Sidiq. Built with Vibe Coding & Precision.
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-foreground/20">
            End of Sequence_
          </span>
        </div>
      </div>
    </footer>
  );
}
