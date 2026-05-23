import React from 'react';
import { motion } from 'motion/react';
import { experienceData } from '../data';
import { Activity, ShieldAlert, Cpu, CheckCircle2, Server, Star } from 'lucide-react';

export default function ExperiencePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-10"
    >
      {/* Page Header */}
      <div className="border-b border-zinc-900 pb-5 space-y-2">
        <h2 className="text-xs font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-2 font-bold">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          02 // SYSTEM_CAREER_CHRONOLOGY
        </h2>
        <h1 className="text-3xl font-sans tracking-tight font-extrabold text-zinc-100">
          Professional Milestones
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl font-sans font-light">
          A trace-driven audit trail of backend system ownership, infrastructure stability optimization, and cloud engineering deployments.
        </p>
      </div>

      {/* Main timeline */}
      <div className="space-y-8 max-w-4xl mx-auto py-4">
        {experienceData.map((exp, expIdx) => (
          <div key={expIdx} className="relative pl-8 md:pl-12 border-l border-zinc-800 space-y-4 group">
            
            {/* Pulsing state visual on timeline */}
            <span className="absolute -left-1.5 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-zinc-950 bg-emerald-500 ring-4 ring-emerald-500/10 transition-transform group-hover:scale-110"></span>

            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <span className="font-mono text-xs text-zinc-500 block">{exp.period}</span>
                <h3 className="font-sans font-bold text-lg text-zinc-150 tracking-tight mt-1">{exp.role}</h3>
                <h4 className="font-mono text-xs text-emerald-400 mt-0.5">{exp.company}</h4>
              </div>
              <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-mono rounded-lg self-start sm:self-auto uppercase tracking-wide">
                Operational Node
              </span>
            </div>

            {/* highlights & descriptions */}
            <div className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-850 space-y-4">
              <h5 className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider">System Hardening Checklist</h5>
              
              <ul className="space-y-3.5 text-xs text-zinc-400 leading-relaxed font-sans">
                {exp.highlights.map((h, hIdx) => (
                  <li key={hIdx} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack row */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {exp.keyTech.map((tech, tIdx) => (
                <span 
                  key={tIdx} 
                  className="px-2 py-0.5 bg-zinc-950 text-[10px] font-mono text-zinc-400 border border-zinc-805 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* SLA Status Footer Card */}
      <div className="bg-zinc-900 border border-zinc-850 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto text-xs font-mono">
        <div className="flex items-center gap-3">
          <Server className="w-8 h-8 text-sky-400" />
          <div>
            <span className="text-zinc-500 text-[10px] block">CUMULATIVE PERFORMANCE INDEX</span>
            <span className="text-zinc-200 font-bold">99.98% System Uptime Across Production Ecosystems</span>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/20">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>ZERO SEVERITY INTRUSIONS DECLARED</span>
        </div>
      </div>
    </motion.div>
  );
}
