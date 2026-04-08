/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OrchestratorSection from './components/OrchestratorSection';
import PortfolioGrid from './components/PortfolioGrid';
import MotionDesk from './components/MotionDesk';
import AboutMe from './components/AboutMe';
import InsightLab from './components/InsightLab';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,136,0.05),transparent_50%)]"></div>
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150"></div>
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <OrchestratorSection />
        <PortfolioGrid />
        <InsightLab />
        <MotionDesk />
        <AboutMe />
      </main>

      <Footer />
    </div>
  );
}
