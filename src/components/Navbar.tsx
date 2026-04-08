import { motion } from 'motion/react';
import { Terminal, Play, Youtube, User } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <div className="glass px-8 py-3 rounded-full flex items-center gap-8">
        <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
        <a href="#how-i-work" className="text-sm font-medium hover:text-primary transition-colors">Workflow</a>
        <a href="#portfolio" className="text-sm font-medium hover:text-primary transition-colors">Portfolio</a>
        <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</a>
      </div>
    </motion.nav>
  );
}
