import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, GitBranch, Terminal, Shield, ArrowUpRight, Radio } from 'lucide-react';
import ArchitectureDiagram from './ArchitectureDiagram';

interface ProjectCardProps {
  key?: string;
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [activeTab, setActiveTab] = useState<'details' | 'architecture'>('details');

  return (
    <div className="bg-zinc-950/80 border border-zinc-900 rounded-2xl overflow-hidden shadow-xl transition-all hover:border-zinc-800 flex flex-col justify-between">
      <div>
        {/* Banner with state telemetry */}
        <div className="bg-zinc-900 px-5 py-3.5 border-b border-zinc-905 flex justify-between items-center flex-wrap gap-2 font-mono">
          <div className="flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-[10px] text-zinc-400 font-bold tracking-wider">{project.role.toUpperCase()}</span>
          </div>
          <div className="flex gap-1.5 text-[10px] text-zinc-500">
            {project.metrics.map((m, mIdx) => (
              <span key={mIdx} className="bg-zinc-950 border border-zinc-800 px-1.5 py-0.5 rounded text-zinc-405">
                {m.label}: <strong className="text-zinc-200">{m.value}</strong>
              </span>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h3 className="font-sans text-lg font-bold text-zinc-100 tracking-tight">{project.name}</h3>
              <p className="text-xs text-zinc-400 font-mono mt-1">Platform Domain Core</p>
            </div>
            {project.deploymentUrl && (
              <a
                href={project.deploymentUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noreferrer"
                className="p-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-emerald-400 rounded-lg transition-all"
                title="View Live Environment"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed font-sans">{project.description}</p>

          {/* Selector Tabs */}
          <div className="flex border-b border-zinc-900 pb-px font-mono">
            <button
              onClick={() => setActiveTab('details')}
              className={`text-xs px-4 py-2 transition-all border-b-2 font-semibold cursor-pointer ${
                activeTab === 'details'
                  ? 'border-emerald-500 text-emerald-400 bg-zinc-900/40'
                  : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Architectural Specs
            </button>
            {project.architectureType !== 'generic' && (
              <button
                onClick={() => setActiveTab('architecture')}
                className={`text-xs px-4 py-2 transition-all border-b-2 font-semibold cursor-pointer ${
                  activeTab === 'architecture'
                    ? 'border-emerald-500 text-emerald-400 bg-zinc-900/40'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
              >
                Topology Layout
              </button>
            )}
          </div>

          {/* Details Content */}
          {activeTab === 'details' ? (
            <div className="space-y-3.5">
              <ul className="space-y-2">
                {project.highlights.map((bullet, bIdx) => (
                  <li key={bIdx} className="text-xs text-zinc-400 leading-relaxed flex items-start gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="transition-all duration-300">
              <ArchitectureDiagram type={project.architectureType} />
            </div>
          )}
        </div>
      </div>

      {/* Footer / Tech stack */}
      <div className="p-6 pt-0">
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-900">
          {project.techStack.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2 py-0.5 bg-zinc-900 text-[10px] font-mono font-semibold text-zinc-400 border border-zinc-805 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
