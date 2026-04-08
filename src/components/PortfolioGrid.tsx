import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Activity, Code2, X } from 'lucide-react';
import { Project } from '../types';

// ──────────────────────────────────────────
// Snippet Overlay
// ──────────────────────────────────────────
function SnippetOverlay({
  project,
  isOpen,
  onClose,
}: {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          // z-50 ensures it sits above all card content
          className="absolute inset-0 z-50 p-6 flex flex-col justify-center rounded-[inherit] border border-primary/20"
          style={{ backdropFilter: 'blur(16px)', background: 'rgba(0,0,0,0.82)' }}
          // Prevent clicks inside overlay from propagating to card
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="absolute top-5 right-5 text-white/50 hover:text-white p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <motion.div
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.08 }}
          >
            <h4 className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase mb-4 inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Prompt Strategy
            </h4>

            <div className="bg-[#050505] rounded-xl p-5 border border-white/5 shadow-inner mb-5 font-mono text-[11px] sm:text-xs text-primary/80 leading-relaxed overflow-y-auto max-h-[160px]">
              <span className="text-white/20 select-none mr-2">&gt;</span>
              {project.promptSnippet || 'NO PROMPT DATA'}
            </div>

            {project.efficiency_stats && (
              <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                <Activity className="w-3.5 h-3.5 text-foreground/40 flex-shrink-0" />
                <div className="text-[10px] sm:text-[11px] font-mono text-foreground/60 uppercase tracking-widest">
                  {project.efficiency_stats}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ──────────────────────────────────────────
// Single project card (handles its own snippet state)
// ──────────────────────────────────────────
interface ProjectCardProps {
  project: Project;
  className?: string;
  index?: number;
  key?: string | number | null; // explicit React reconciler key — satisfies TS strict JSX check
}

function ProjectCard({ project, className = '', index = 0 }: ProjectCardProps) {
  const [snippetOpen, setSnippetOpen] = useState(false);
  const img = project.media_links.find((m) => m.type === 'image')?.url;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      exit={{ opacity: 0, y: 20 }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
        delay: index * 0.08, // staggered — each card 80ms after previous
      }}
      className={`group relative ${className}`}
    >
      <div className="glass h-full flex flex-col justify-end relative overflow-hidden rounded-[2rem] border border-white/5 hover:border-primary/40 transition-colors">
        {/* Background image layer – pointer-events-none so it never intercepts clicks */}
        {img && (
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src={img}
              alt={project.project_name}
              className="object-cover w-full h-full opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 p-8 flex flex-col gap-3">
          <span className="inline-flex items-center text-xs font-semibold bg-primary text-background rounded-md px-2.5 py-0.5 w-fit">
            {project.category.toUpperCase()}
          </span>
          <h3 className="text-2xl md:text-3xl font-bold">{project.project_name}</h3>
          <p className="text-foreground/70 text-sm max-w-md line-clamp-2">
            {project.workflow_description[0]?.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-1">
            {project.tech_stack.map((tech) => (
              <span key={tech} className="text-xs font-mono text-primary/80 border border-primary/20 rounded-full px-3 py-1 bg-primary/5">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Arrow (decorative – pointer-events-none) */}
        <div className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-black/50 backdrop-blur-md group-hover:bg-primary group-hover:text-black group-hover:border-primary transition-all duration-300 -translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 pointer-events-none">
          <ArrowUpRight className="w-4 h-4" />
        </div>

        {/* Snippet toggle button – z-20 keeps it above content but below overlay (z-50) */}
        <button
          onClick={(e) => { e.stopPropagation(); setSnippetOpen(true); }}
          className="absolute bottom-6 right-6 z-20 w-10 h-10 rounded-full bg-black/40 border border-white/10 backdrop-blur-md flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all active:scale-95"
          aria-label="View prompt snippet"
        >
          <Code2 className="w-4 h-4 text-foreground/50 hover:text-primary transition-colors" />
        </button>

        {/* Snippet overlay */}
        <SnippetOverlay
          project={project}
          isOpen={snippetOpen}
          onClose={() => setSnippetOpen(false)}
        />
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────
// Main section
// ──────────────────────────────────────────
const CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="portfolio" className="py-32 px-6 relative">
      {/* Background grid – pointer-events-none so it NEVER intercepts clicks */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-primary" />
              <span className="text-primary font-mono text-sm tracking-wider uppercase">Case Studies</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">
              Featured{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/50">
                Innovations
              </span>
            </h2>
            <p className="text-foreground/50 max-w-xl text-lg font-light leading-relaxed">
              Exploring the intersection of generative AI, highly interactive front-ends, and performance-critical systems.
            </p>
          </div>

          {/* Filter buttons – rendered from CATEGORIES array, fully clickable */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center text-xs font-semibold rounded-full px-5 py-2 border transition-all duration-200 active:scale-95 cursor-pointer ${isActive
                      ? 'border-primary/60 bg-primary/10 text-primary shadow-[0_0_12px_rgba(0,212,255,0.2)]'
                      : 'border-white/10 text-foreground/60 hover:border-white/30 hover:text-foreground'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.project_id}
                project={project}
                index={idx}
                // Hero card takes wider span only when showing All
                className={
                  activeCategory === 'All' && idx === 0
                    ? 'md:col-span-2 lg:col-span-2 min-h-[420px]'
                    : 'min-h-[320px]'
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-foreground/40 font-mono text-sm">
            NO PROJECTS FOUND IN THIS CATEGORY
          </div>
        )}

        {/* Metric card row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 400, damping: 30 }}
          className="mt-6 glass rounded-[2rem] p-8 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden"
        >
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <Activity className="w-8 h-8 text-primary flex-shrink-0" />
          <div>
            <div className="text-5xl font-black tracking-tighter">
              99<span className="text-primary text-3xl">%</span>
            </div>
            <div className="text-sm font-mono text-foreground/50 uppercase tracking-widest">
              Average Lighthouse Performance Score
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
