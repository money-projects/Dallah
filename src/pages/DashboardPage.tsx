import React from 'react';
import { motion } from 'motion/react';
import { Shield, Cpu, Lock, Terminal as TerminalIcon, Radio, Server, Activity, ChevronRight, CheckCircle2 } from 'lucide-react';
import Terminal from '../components/Terminal';
import TelemetryStats from '../components/TelemetryStats';

interface DashboardPageProps {
  key?: string;
  onNavigate: (page: 'dashboard' | 'projects' | 'skills' | 'experience' | 'credentials' | 'contact') => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-10"
    >
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-850 p-6 sm:p-8 rounded-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full font-mono text-xs text-zinc-400">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
            SECURITY PERSISTENCE LAYER: ACTIVE
          </div>
          <h2 className="text-3xl font-sans tracking-tight font-extrabold text-zinc-100">
            Dallah Erick Otieno
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed font-sans font-light">
            AWS Certified Solutions Architect & Lead Infrastructure Engineer balancing production stability, strict security compliance mechanisms, and zero-downtime micro-service delivery.
          </p>
        </div>

        <button
          onClick={() => onNavigate('contact')}
          className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-mono text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-emerald-950/20 whitespace-nowrap cursor-pointer"
        >
          INITIATE MISSION DISPATCH
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Real-time Telemetry Metrics Widgets */}
      <div className="space-y-3">
        <h3 className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-2">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          SYSTEM LIVE METRIC CORRELATORS
        </h3>
        <TelemetryStats />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Profile Impact Points */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-zinc-900/40 p-6 border border-zinc-850 rounded-2xl space-y-5">
            <h3 className="text-base font-bold text-zinc-150 font-sans tracking-tight">Executive Identity Summary</h3>
            
            <p className="text-sm text-zinc-400 leading-relaxed font-sans">
              Unlike developers centered strictly on standard features logic, I own the entire continuous delivery pipeline, release stability guarantees, and infrastructure security scanning matrix. I align Python/Node microservices with secure cloud topologies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
                <div className="flex gap-2 items-center text-emerald-400">
                  <Cpu className="w-4 h-4" />
                  <span className="text-xs font-bold font-mono">OWNERSHIP</span>
                </div>
                <p className="text-xs text-zinc-400 font-sans">Complete backend operational oversight synchronizing rider & customer applications with 100% stable API layers.</p>
              </div>

              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
                <div className="flex gap-2 items-center text-sky-400">
                  <Lock className="w-4 h-4" />
                  <span className="text-xs font-bold font-mono">DEVSECOPS</span>
                </div>
                <p className="text-xs text-zinc-400 font-sans">Continuous DAST / SAST auditing, custom WAF endpoint shielding, and automated CVE dependency mitigations.</p>
              </div>
            </div>

            <div className="border-t border-zinc-850 pt-4 flex justify-between items-center flex-wrap gap-4 text-xs font-mono">
              <span className="text-zinc-500">Infrastructure SAA Accreditation:</span>
              <button 
                onClick={() => onNavigate('credentials')}
                className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer"
              >
                EXAMINE CERTIFICATE SECURELY
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Core Release Safeguards */}
          <div className="bg-zinc-900/30 p-6 border border-zinc-850 rounded-2xl space-y-4">
            <h3 className="text-sm font-mono text-zinc-400 font-semibold tracking-wider uppercase">Active Mitigation Standards</h3>
            <div className="space-y-3 text-xs text-zinc-400">
              <div className="flex gap-3 items-start p-3 bg-zinc-950/50 rounded-lg border border-zinc-850">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                <div>
                  <strong className="text-zinc-200 font-mono block mb-0.5">Saturday Release Strategy (Fagi Errands)</strong>
                  Weekly versioned updates executed strictly on Saturday mornings, removing all regression risks.
                </div>
              </div>
              <div className="flex gap-3 items-start p-3 bg-zinc-950/50 rounded-lg border border-zinc-850">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                <div>
                  <strong className="text-zinc-200 font-mono block mb-0.5">Least Privilege Verification</strong>
                  IAM roles auditing ensures code execution has access only to vital cloud database interfaces.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Console Interactive Shell */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-zinc-900/40 p-4 border border-zinc-900/80 rounded-2xl flex items-center justify-between text-xs font-mono">
            <span className="flex items-center gap-2 text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              SECURE CLI GATEWAY
            </span>
            <span className="text-zinc-500 font-mono text-[10px]">Zone: ea-central-1</span>
          </div>
          <Terminal />
          <div className="p-3 bg-emerald-500/5 text-emerald-400 border border-emerald-500/10 rounded-xl text-[10px] font-mono text-center">
            Type 'help' in the console above to run vulnerability assessment loops.
          </div>
        </div>
      </div>
    </motion.div>
  );
}
