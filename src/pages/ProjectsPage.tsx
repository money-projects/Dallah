import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../data';
import ProjectCard from '../components/ProjectCard';
import { Layers, Database, Cpu, Cloud, Filter, Search, ShieldCheck } from 'lucide-react';

export default function ProjectsPage() {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const tagsList = ['All', 'AWS', 'Python', 'Docker', 'Kubernetes', 'React', 'OpenAI API'];

  const filteredProjects = projectsData.filter((project) => {
    const matchesTag = selectedTag === 'All' || project.techStack.some(tech => tech.toLowerCase().includes(selectedTag.toLowerCase()) || project.highlights.join(' ').toLowerCase().includes(selectedTag.toLowerCase()));
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) || project.description.toLowerCase().includes(searchQuery.toLowerCase()) || project.techStack.join(' ').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-8"
    >
      {/* Banner / Header */}
      <div className="border-b border-zinc-900 pb-5 space-y-2">
        <h2 className="text-xs font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-2 font-bold">
          <Layers className="w-4 h-4 text-emerald-400" />
          04 // CLOUD_TOPOLOGIES_PORTFOLIO
        </h2>
        <h1 className="text-3xl font-sans tracking-tight font-extrabold text-zinc-100">
          Production Systems & Microservices
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl font-sans font-light">
          Explore complete production architecture layouts. Click on the <strong>Topology Layout</strong> tab inside Fagi, BlueTech, or Dallah Hub to view live AWS/Container pipeline designs.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-900/60 p-4 rounded-xl border border-zinc-850">
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-zinc-500" />
          </span>
          <input
            type="text"
            className="w-full bg-zinc-950 pl-10 pr-3 py-2 rounded-lg border border-zinc-805 text-sm font-mono text-zinc-330 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
            placeholder="Search deployment domains..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {tagsList.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-mono transition-all cursor-pointer ${
                selectedTag === tag
                  ? 'bg-zinc-150 text-zinc-950 border-white font-semibold shadow-sm'
                  : 'bg-zinc-950 hover:bg-zinc-900 text-zinc-400 border-zinc-800'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              key={project.id}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="col-span-full py-16 text-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 font-mono text-xs text-zinc-500">
            NO DEPLOYED ARTIFACTS MATCHED FILTER CONSTRAINTS.
          </div>
        )}
      </div>

      {/* Verification Seal block */}
      <div className="bg-zinc-900/35 border border-zinc-850 p-5 rounded-xl flex items-center gap-4 text-xs text-zinc-400">
        <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
        <span className="font-sans leading-relaxed">
          Every workspace listed above maintains functional continuous deployment loops. Changes committed directly to source trunks update live Render & AWS Lambda execution targets automatically.
        </span>
      </div>
    </motion.div>
  );
}
