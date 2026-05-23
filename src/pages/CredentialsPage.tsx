import React from 'react';
import { motion } from 'motion/react';
import { educationData } from '../data';
import { Award, GraduationCap, CheckCircle2, Cpu, ChevronRight, Layers, FileText } from 'lucide-react';

export default function CredentialsPage() {
  const learningTargets = [
    { title: 'Advanced High-Volume Data Stack', subtitle: 'JupyterLab, Pandas, NumPy for computational & scientific scripting' },
    { title: 'AI Engineering & Career Essentials', subtitle: 'ALX AI track, prompting models, and multimodal system datasets curation' },
    { title: 'IBM Professional Data Specializations', subtitle: 'Performance tuning, replication orchestration, and data warehousing modeling' }
  ];

  const coursework = [
    'Advanced Automated Software Testing',
    'Enterprise Cloud Design Principles',
    'Network Hardening & Web Firewall Configurations',
    'Database Sync-Orchestration Modeling',
    'DevSecOps Principles',
    'Asynchronous AI Pipeline Design'
  ];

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
          <GraduationCap className="w-4 h-4 text-emerald-400" />
          05 // ACADEMIC_CERTIFICATION_SENSORS
        </h2>
        <h1 className="text-3xl font-sans tracking-tight font-extrabold text-zinc-100">
          Academic Registry & Goals
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl font-sans font-light">
          Formal academic declarations, core software verification modules, and structured computational learning roadmaps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Academic Core Box */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 bg-zinc-900 border border-zinc-850 rounded-2xl space-y-6">
            <div className="flex items-center gap-3 border-b border-zinc-850 pb-4">
              <GraduationCap className="w-8 h-8 text-emerald-400" />
              <div>
                <span className="text-[10px] font-mono text-zinc-500 block">EXPECTED GRADUATION: 2026</span>
                <h3 className="font-sans font-extrabold text-lg text-zinc-150 tracking-tight">Academic Registry Node</h3>
              </div>
            </div>

            {educationData.map((edu, eIdx) => (
              <div key={eIdx} className="space-y-4">
                <div>
                  <h4 className="font-sans font-bold text-base text-zinc-100">{edu.degree}</h4>
                  <span className="text-xs font-mono text-emerald-400 block mt-0.5">{edu.institution}</span>
                </div>

                <ul className="space-y-3 text-xs text-zinc-405 font-sans leading-relaxed">
                  {edu.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex gap-2.5">
                      <span className="text-teal-400 font-mono">▪</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* coursework list */}
          <div className="bg-zinc-900/40 border border-zinc-850 p-6 rounded-2xl space-y-4">
            <h4 className="text-xs font-mono text-zinc-400 font-bold uppercase tracking-wider">Academics Curation Portfolio</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-400 font-mono">
              {coursework.map((course, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 bg-zinc-950 border border-zinc-850 rounded-lg">
                  <FileText className="w-4 h-4 text-emerald-500/80 flex-shrink-0" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Targets & Future Focus */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-zinc-900/60 border border-zinc-850 p-6 rounded-2xl space-y-6">
            <h3 className="text-base font-bold text-zinc-150 font-sans tracking-tight flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-400" />
              Active Learning Vectors
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Currently expanding technical operations into high-volume computational clusters, artificial intelligence development workflows, and IBM professional algorithms engineering tracks.
            </p>

            <div className="space-y-4">
              {learningTargets.map((target, idx) => (
                <div key={idx} className="p-4 bg-zinc-950/80 border border-zinc-850 rounded-xl space-y-1">
                  <span className="text-xs text-emerald-400 font-mono font-bold block">{target.title}</span>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">{target.subtitle}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <span className="text-[10px] font-mono text-zinc-550 block text-center">
                INTEGRATED ACADEMIC AND SAA PATHWAY VERIFICATION
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
