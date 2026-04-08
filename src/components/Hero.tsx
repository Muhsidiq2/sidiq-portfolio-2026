import { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'motion/react';
import { ArrowRight, Terminal, Mail, Zap } from 'lucide-react';

// ─── Touch guard ─────────────────────────────────────────────────────────────
const isTouchDevice =
  typeof window !== 'undefined' &&
  (window.matchMedia('(hover: none)').matches || 'ontouchstart' in window);

// ─── Scroll helpers ───────────────────────────────────────────────────────────
function scrollToPortfolio() {
  const el = document.getElementById('portfolio');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initializeContact() {
  // Try to scroll to a contact section if it exists
  const el = document.getElementById('contact-section');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    // Fallback: open default mail client with pre-filled subject
    window.location.href =
      'mailto:sidiq@example.com?subject=%5BPROJECT%20INQUIRY%5D%20Collaborative%20Inquiry%20for%20Sidiq';
  }
}

// ─── Shared Magnetic Button ────────────────────────────────────────────────────
interface MagneticButtonProps {
  children: (hovered: boolean, magneticActive: boolean) => React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
  radius?: number;
  strength?: number;
  // Spring config — lets each button have a distinct physical personality
  stiffness?: number;
  damping?: number;
  // Glow colors [rest, active]
  glowRest?: string;
  glowActive?: string;
  className?: string;
}

function MagneticButton({
  children,
  onClick,
  ariaLabel,
  radius = 120,
  strength = 0.38,
  stiffness = 150,
  damping = 15,
  glowRest = '0 0 30px 4px rgba(0,212,255,0.20)',
  glowActive = '0 0 70px 20px rgba(0,212,255,0.30)',
  className = '',
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness, damping, mass: 0.1 });
  const y = useSpring(rawY, { stiffness, damping, mass: 0.1 });

  const [magneticActive, setMagneticActive] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isTouchDevice || !btnRef.current) return;
      const rect = btnRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < radius) {
        rawX.set(dx * strength);
        rawY.set(dy * strength);
        setMagneticActive(true);
      } else {
        rawX.set(0);
        rawY.set(0);
        setMagneticActive(false);
      }
    },
    [rawX, rawY, radius, strength]
  );

  const handleMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    setMagneticActive(false);
    setHovered(false);
    window.removeEventListener('mousemove', handleMouseMove);
  }, [rawX, rawY, handleMouseMove]);

  const handleMouseEnter = useCallback(() => {
    if (isTouchDevice) return;
    window.addEventListener('mousemove', handleMouseMove);
    setHovered(true);
  }, [handleMouseMove]);

  return (
    <div
      className={`relative ${className}`}
      style={{ padding: `${radius / 2}px` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient bloom layer */}
      <motion.div
        className="absolute inset-0 rounded-full pointer-events-none"
        animate={{
          boxShadow: magneticActive ? glowActive : glowRest,
          scale: magneticActive ? 1.15 : 1,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      />

      <motion.button
        ref={btnRef}
        style={{ x, y }}
        whileTap={{ scale: 0.93, transition: { type: 'spring', stiffness: 600, damping: 25 } }}
        onClick={onClick}
        aria-label={ariaLabel}
        className="relative"
      >
        {children(hovered, magneticActive)}
      </motion.button>
    </div>
  );
}

// ─── Explore Works button internals ───────────────────────────────────────────
function ExploreWorksInner({ hovered, magneticActive }: { hovered: boolean; magneticActive: boolean }) {
  return (
    <motion.div
      animate={{
        scale: magneticActive ? 1.08 : 1,
        backgroundColor: magneticActive ? 'rgba(0,255,170,1)' : 'rgba(0,212,255,1)',
        boxShadow: magneticActive
          ? '0 0 40px rgba(0,255,170,0.55), inset 0 0 20px rgba(0,255,170,0.12)'
          : '0 0 30px rgba(0,212,255,0.4)',
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="relative inline-flex items-center justify-center gap-2 font-bold rounded-full px-10 h-14 text-base text-background overflow-hidden"
    >
      {/* Shimmer sweep */}
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
        initial={{ x: '-120%' }}
        animate={hovered ? { x: '120%' } : { x: '-120%' }}
        transition={{ duration: 0.55, ease: 'easeInOut' }}
      />
      <motion.span
        className="relative z-10"
        animate={{ x: hovered ? 2 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      >
        Explore Works
      </motion.span>
      <motion.span
        className="relative z-10"
        animate={{ x: hovered ? 5 : 0, opacity: hovered ? 1 : 0.7 }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      >
        <ArrowRight className="w-5 h-5" />
      </motion.span>
    </motion.div>
  );
}

// ─── Initialize Contact button internals ──────────────────────────────────────
function ContactInner({ hovered, magneticActive, scanning }: { hovered: boolean; magneticActive: boolean; scanning: boolean }) {
  return (
    <motion.div
      animate={{
        scale: magneticActive ? 1.06 : 1,
        borderColor: magneticActive
          ? 'rgba(0,212,255,0.7)'   // Cyan border when magnetic
          : hovered
          ? 'rgba(0,212,255,0.35)'
          : 'rgba(255,255,255,0.10)',
        boxShadow: magneticActive
          ? '0 0 22px rgba(0,212,255,0.4), inset 0 0 14px rgba(0,212,255,0.08)'
          : hovered
          ? '0 0 12px rgba(0,212,255,0.25), inset 0 0 8px rgba(0,212,255,0.05)'
          : 'none',
        backgroundColor: magneticActive
          ? 'rgba(0,212,255,0.06)'
          : hovered
          ? 'rgba(255,255,255,0.04)'
          : 'transparent',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="relative inline-flex items-center justify-center gap-2.5 font-semibold rounded-full px-10 h-14 text-base text-white border overflow-hidden"
    >
      {/* ── Scanning line animation on click ── */}
      <AnimatePresence>
        {scanning && (
          <>
            {/* Horizontal laser line sweeping left → right */}
            <motion.span
              className="absolute left-0 top-1/2 -translate-y-1/2 h-[1.5px] w-full pointer-events-none"
              style={{ background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.9), transparent)' }}
              initial={{ x: '-110%', opacity: 0 }}
              animate={{ x: '110%', opacity: [0, 1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            />
            {/* Top edge flare */}
            <motion.span
              className="absolute inset-x-0 top-0 h-[1px] pointer-events-none"
              style={{ background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.6), transparent)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.4, delay: 0.05 }}
            />
            {/* Bottom edge flare */}
            <motion.span
              className="absolute inset-x-0 bottom-0 h-[1px] pointer-events-none"
              style={{ background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.6), transparent)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.4, delay: 0.05 }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Icon */}
      <motion.span
        className="relative z-10"
        animate={{
          rotate: scanning ? [0, -15, 0] : 0,
          color: magneticActive ? 'rgba(0,212,255,1)' : 'rgba(255,255,255,0.6)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        {scanning ? <Zap className="w-4 h-4 text-primary" /> : <Mail className="w-4 h-4" />}
      </motion.span>

      {/* Label */}
      <motion.span
        className="relative z-10"
        animate={{ x: hovered ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      >
        {scanning ? 'Initializing...' : 'Initialize Contact'}
      </motion.span>
    </motion.div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
export default function Hero() {
  const [scanning, setScanning] = useState(false);

  function handleContactClick() {
    if (scanning) return; // prevent double-fire
    setScanning(true);
    // Let the scanning animation play before redirecting (450ms)
    setTimeout(() => {
      setScanning(false);
      initializeContact();
    }, 480);
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 z-[-1] flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full opacity-30 animate-pulse" />
      </div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(0,212,255,0.15)] relative overflow-hidden group cursor-default">
          <div className="absolute inset-0 bg-primary/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
          <Terminal className="w-3.5 h-3.5 relative z-10" />
          <span className="relative z-10">Creative Technologist</span>
        </div>
      </motion.div>

      {/* H1 */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 400, damping: 30 }}
        className="text-5xl md:text-8xl font-black tracking-tight mb-8 max-w-5xl text-foreground drop-shadow-2xl"
      >
        Architecting the{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 border-b-2 border-primary pb-2">
          Future
        </span>{' '}
        with Code &amp; Design
      </motion.h1>

      {/* Sub-copy */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 30 }}
        className="text-xl md:text-2xl text-foreground/50 max-w-2xl mb-6 font-light leading-relaxed"
      >
        Bridging the gap between raw engineering and human-centric design. I build high-performance
        interfaces that breathe and react.
      </motion.p>

      {/* CTA Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 400, damping: 30 }}
        className="flex flex-col sm:flex-row items-center gap-0"
      >
        {/* ── PRIMARY: Explore Works — softer organic spring ── */}
        <MagneticButton
          onClick={scrollToPortfolio}
          ariaLabel="Explore portfolio works"
          stiffness={150}
          damping={15}
          glowRest="0 0 30px 4px rgba(0,255,170,0.15)"
          glowActive="0 0 70px 20px rgba(0,255,170,0.35)"
        >
          {(hovered, magneticActive) => (
            <ExploreWorksInner hovered={hovered} magneticActive={magneticActive} />
          )}
        </MagneticButton>

        {/* ── SECONDARY: Initialize Contact — stiffer, more decisive spring ── */}
        <MagneticButton
          onClick={handleContactClick}
          ariaLabel="Initialize contact"
          stiffness={280}
          damping={22}
          strength={0.28}
          glowRest="0 0 0px 0px rgba(0,212,255,0)"
          glowActive="0 0 50px 12px rgba(0,212,255,0.20)"
        >
          {(hovered, magneticActive) => (
            <ContactInner hovered={hovered} magneticActive={magneticActive} scanning={scanning} />
          )}
        </MagneticButton>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 400, damping: 30 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
        <span className="text-[10px] font-mono text-primary/70 uppercase tracking-[0.2em]">
          Scroll to interact
        </span>
      </motion.div>
    </section>
  );
}
