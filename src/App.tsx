import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Cpu, Layout, Radio, Server, Activity, ArrowRight, Code, Layers, Mail, Award, Lock, Heart } from 'lucide-react';

// Import Pages
import DashboardPage from './pages/DashboardPage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage from './pages/SkillsPage';
import ExperiencePage from './pages/ExperiencePage';
import CredentialsPage from './pages/CredentialsPage';
import ContactPage from './pages/ContactPage';

type PageRoute = 'dashboard' | 'projects' | 'skills' | 'experience' | 'credentials' | 'contact';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('dashboard');

  const navigationItems: { id: PageRoute; label: string; offset: string }[] = [
    { id: 'dashboard', label: 'SOC_OVERVIEW', offset: '01' },
    { id: 'experience', label: 'SYSTEM_CHRONOLOGY', offset: '02' },
    { id: 'skills', label: 'TECH_STACK', offset: '03' },
    { id: 'projects', label: 'INFRA_TOPOLOGIES', offset: '04' },
    { id: 'credentials', label: 'ACADEMICS_SAA', offset: '05' },
    { id: 'contact', label: 'DISPATCH_PIPELINE', offset: '06' }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500/10 selection:text-emerald-400 flex flex-col justify-between">
      
      {/* Absolute Ambient Background Lights */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-emerald-950/10 via-zinc-950/0 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-indigo-950/5 rounded-full blur-3xl pointer-events-none"></div>

      <div>
        {/* Navigation Header */}
        <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/60 transition-all">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[5rem] py-4 md:py-0 md:h-20 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Logo area */}
            <div 
              onClick={() => setActivePage('dashboard')}
              className="flex items-center gap-3 cursor-pointer group select-none self-start md:self-auto"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:border-emerald-500/40 flex items-center justify-center font-mono text-emerald-400 font-extrabold text-sm transition-all shadow-md">
                EO
              </div>
              <div>
                <span className="font-mono text-xs font-black text-zinc-100 tracking-widest group-hover:text-emerald-400 transition-colors">DALLAH ERICK OTIENO</span>
                <span className="block text-[10px] text-zinc-500 font-mono tracking-wider">AWS Solutions Architect • Lead Infrastructure Engineer</span>
              </div>
            </div>

            {/* Responsive Navigation Items (Swipeable/Horizontal scrollable on mobile) */}
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
              <nav className="flex items-center gap-1.5 md:gap-3 bg-zinc-900/45 p-1 rounded-xl border border-zinc-850 whitespace-nowrap min-w-max md:min-w-0">
                {navigationItems.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActivePage(item.id)}
                      className={`relative text-[11px] font-mono px-3.5 py-2 rounded-lg transition-all focus:outline-none cursor-pointer flex items-center gap-1.5 ${
                        isActive ? 'text-zinc-950 font-bold' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {/* Sliding active pill indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="activeTabPill"
                          className="absolute inset-0 bg-emerald-400 rounded-lg -z-10 shadow-lg shadow-emerald-500/10"
                          transition={{ duration: 0.25, type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className={isActive ? 'text-zinc-900/50' : 'text-zinc-600'}>{item.offset}//</span>
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

          </div>
        </header>

        {/* Major Active Page Segment */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
          <AnimatePresence mode="wait">
            {activePage === 'dashboard' && (
              <DashboardPage key="dashboard" onNavigate={setActivePage} />
            )}
            {activePage === 'experience' && (
              <ExperiencePage key="experience" />
            )}
            {activePage === 'skills' && (
              <SkillsPage key="skills" />
            )}
            {activePage === 'projects' && (
              <ProjectsPage key="projects" />
            )}
            {activePage === 'credentials' && (
              <CredentialsPage key="credentials" />
            )}
            {activePage === 'contact' && (
              <ContactPage key="contact" />
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900/60 py-10 text-xs font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>All microservices & dashboard telemetry operational.</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-500">
            <span>© 2026 Erick Otieno Dala. Licensed via Apache-2.0.</span>
            <span className="text-[10px] bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-500">v1.4.2</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
