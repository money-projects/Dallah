import React from 'react';
import { motion } from 'motion/react';
import SkillsGrid from '../components/SkillsGrid';
import { certificationData } from '../data';
import { Code, Award, CheckCircle2, ChevronRight, ShieldAlert, Cpu } from 'lucide-react';

export default function SkillsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-10"
    >
      {/* Page header */}
      <div className="border-b border-zinc-900 pb-5 space-y-2">
        <h2 className="text-xs font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-2 font-bold">
          <Code className="w-4 h-4 text-emerald-400" />
          03 // TECH_STACK_MATRIX
        </h2>
        <h1 className="text-3xl font-sans tracking-tight font-extrabold text-zinc-100">
          Core Competency Directory
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl font-sans font-light">
          A granular view of verified technical capabilities, categorized dynamically from physical containers, API routers, databases, and automated infrastructure frameworks.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">Module Capabilities Directory</h3>
        <SkillsGrid />
      </div>

      {/* Verified Professional Declarations / Certifications Grid */}
      <div className="space-y-6 pt-4">
        <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
          <h3 className="text-xs font-mono text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400 animate-pulse" />
            VERIFIED INDUSTRY CREDENTIALS
          </h3>
          <span className="text-[10px] font-mono text-zinc-500">Auto-audited verification files</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificationData.map((cert, index) => (
            <div 
              key={index} 
              className="bg-zinc-900 border border-zinc-850 rounded-xl p-5 flex flex-col justify-between transition-all hover:border-zinc-700"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-3">
                  <div className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs font-bold rounded-lg leading-none">
                    {cert.year}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 bg-zinc-950 border border-zinc-800 px-2 py-0.5 rounded leading-none">
                    {cert.issuer}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-semibold text-zinc-150 text-sm tracking-wide font-sans">{cert.name}</h4>
                  <ul className="space-y-2 text-xs text-zinc-405 leading-relaxed font-sans pt-1">
                    {cert.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex gap-2.5">
                        <span className="text-emerald-500 font-mono">▸</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-zinc-850 pt-3 mt-4 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>Security Level Match: PASS</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
