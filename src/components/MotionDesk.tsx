import { motion } from 'motion/react';
import React, { useRef } from 'react';

const MOTION_PROJECTS = [
  {
    id: "m1",
    title: "Cyberpunk Interface",
    description: "FUI & HUD animations for a futuristic prototype.",
    thumbnailUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "m2",
    title: "Brand Anthem",
    description: "Kinetic typography and shape motion.",
    thumbnailUrl: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    id: "m3",
    title: "Data Visualization",
    description: "Real-time particle system sequence.",
    thumbnailUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  }
];

function MotionCard({ project }: { project: typeof MOTION_PROJECTS[0] }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
      videoRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.style.opacity = '0';
    }
  };

  return (
    <div 
      className="glass rounded-[2rem] overflow-hidden relative group aspect-[4/5] md:aspect-video cursor-pointer border border-white/5 hover:border-primary/40 transition-colors"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img 
        src={project.thumbnailUrl} 
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105 opacity-80" 
      />
      
      <video
        ref={videoRef}
        src={project.videoUrl}
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-10 opacity-0 transition-opacity duration-500 scale-105"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-20 transition-opacity duration-300" />
      
      <div className="absolute bottom-0 left-0 p-8 z-30 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 w-full">
        <h3 className="text-2xl font-bold mb-2 text-foreground">{project.title}</h3>
        <p className="text-sm text-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{project.description}</p>
        
        <div className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          <div className="h-full bg-primary w-0 group-hover:w-full transition-all duration-[3s] ease-linear" />
        </div>
      </div>
    </div>
  );
}

export default function MotionDesk() {
  return (
    <section id="motion-desk" className="py-32 px-6 relative border-t border-white/5 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary"></span>
            <span className="text-primary font-mono text-sm tracking-wider uppercase">Motion Desk</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
            Fluid <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/50">Dynamics</span>
          </h2>
          <p className="text-foreground/50 max-w-xl text-lg font-light leading-relaxed">
            Hover over the frames to initiate playback. Bridging the gap between static design and kinetic storytelling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOTION_PROJECTS.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 400, damping: 30 }}
            >
              <MotionCard project={proj} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
