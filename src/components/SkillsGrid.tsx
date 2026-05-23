import React, { useState } from 'react';
import { skillsData } from '../data';
import { Skill } from '../types';
import { Search, Filter, Server, Cloud, Cpu, Layout, Layers, Database, Sparkles, AlertCircle } from 'lucide-react';

export default function SkillsGrid() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cloud' | 'devops' | 'backend' | 'frontend' | 'databases' | 'observability' | 'ai'>('all');

  const categories = [
    { id: 'all', label: 'All Modules' },
    { id: 'cloud', label: 'AWS & Cloud' },
    { id: 'devops', label: 'DevOps & IaC' },
    { id: 'backend', label: 'Backend APIs' },
    { id: 'frontend', label: 'Frontend UI' },
    { id: 'databases', label: 'Databases' },
    { id: 'observability', label: 'Observability' },
    { id: 'ai', label: 'AI Data Ops' }
  ];

  const filteredSkills = skillsData.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'cloud': return 'text-sky-400 bg-sky-950/30 border-sky-900/40';
      case 'devops': return 'text-emerald-400 bg-emerald-950/30 border-emerald-900/40';
      case 'backend': return 'text-amber-400 bg-amber-950/30 border-amber-900/40';
      case 'frontend': return 'text-rose-400 bg-rose-950/30 border-rose-900/40';
      case 'databases': return 'text-violet-400 bg-violet-950/30 border-violet-900/40';
      case 'observability': return 'text-teal-400 bg-teal-950/30 border-teal-900/40';
      case 'ai': return 'text-purple-400 bg-purple-950/30 border-purple-900/40';
      default: return 'text-zinc-400 bg-zinc-900 border-zinc-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cloud': return <Cloud className="w-4 h-4 text-sky-400" />;
      case 'devops': return <Cpu className="w-4 h-4 text-emerald-400" />;
      case 'backend': return <Server className="w-4 h-4 text-amber-400" />;
      case 'frontend': return <Layout className="w-4 h-4 text-rose-400" />;
      case 'databases': return <Database className="w-4 h-4 text-violet-400" />;
      case 'observability': return <AlertCircle className="w-4 h-4 text-teal-400" />;
      case 'ai': return <Sparkles className="w-4 h-4 text-purple-400" />;
      default: return <Layers className="w-4 h-4 text-zinc-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-850">
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-zinc-500" />
          </span>
          <input
            type="text"
            className="w-full bg-zinc-950 pl-10 pr-3 py-2 rounded-lg border border-zinc-805 text-sm font-mono text-zinc-330 placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
            placeholder="Search tech stack components..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-mono transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-zinc-100 text-zinc-950 border-white'
                  : 'bg-zinc-950 hover:bg-zinc-900 text-zinc-400 border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredSkills.map((skill, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-850 p-4 rounded-xl space-y-3 transition-all hover:border-zinc-700"
          >
            <div className="flex justify-between items-start">
              <span className="font-semibold text-zinc-200 text-sm tracking-wide font-mono">{skill.name}</span>
              <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[9px] font-mono font-semibold border ${getCategoryColor(skill.category)}`}>
                {getCategoryIcon(skill.category)}
                {skill.category.toUpperCase()}
              </span>
            </div>

            {/* Simulated SLA progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                <span>Core Proficiency</span>
                <span className="text-emerald-400">{(skill.level * 20)}% SLA</span>
              </div>
              <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level * 20}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}

        {filteredSkills.length === 0 && (
          <div className="col-span-full py-12 text-center bg-zinc-900 border border-dashed border-zinc-800 rounded-xl">
            <p className="text-zinc-500 font-mono text-xs">NO INFRASTRUCTURE NODES MATCHED THE FILTER SPECIFICATIONS.</p>
          </div>
        )}
      </div>
    </div>
  );
}
