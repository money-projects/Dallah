import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, ShieldAlert, Cpu, CheckCircle2, Server } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success';
}

export default function Terminal() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'Dallah Erick DevSecOps System Booted successfully.', type: 'success' },
    { text: 'Type "help" or select a preset command option below to initiate audits.', type: 'output' },
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const presets = [
    { label: 'Security Scan (SAST)', cmd: 'audit --sast' },
    { label: 'Verify Cloud Config', cmd: 'aws verify --cloud' },
    { label: 'System Summary', cmd: 'about' },
    { label: 'Technical Stack', cmd: 'skills --list' }
  ];

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const newHistory: TerminalLine[] = [...history, { text: `root@dallah-erick:~$ ${trimmed}`, type: 'input' }];

    switch (trimmed.toLowerCase()) {
      case 'help':
        newHistory.push({
          text: 'Available Commands:\n  help              - Display command parameters.\n  about             - Load executive summary of Erick.\n  skills --list     - Output master infrastructure technical stack.\n  audit --sast      - Trigger high-vigilance SAST vulnerability audit simulation.\n  aws verify --cloud- Run AWS solutions Architect credentials verify.\n  clear             - Clear display buffer.',
          type: 'output',
        });
        break;
      case 'about':
        newHistory.push({
          text: 'Dallah Erick Otieno - Lead Infrastructure Engineer & AWS Solutions Architect.\nOperating at the intersection of automated cloud orchestration, zero-downtime operations, and deep integration. Focuses on stable Python/Node release cycles and secure multi-app production environments.',
          type: 'success',
        });
        break;
      case 'skills --list':
        newHistory.push({
          text: 'CLOUD LAYER: AWS (EC2, S3, RDS, Lambda, Amplify, IAM, API Gateway)\nINFRASTRUCTURE & DevOps: Terraform, Docker, Kubernetes, Ansible, GitHub Actions\nBACKEND LOGIC: Python (Django, FastAPI), NodeJS (Express, NestJS), Rest APIs, WebSockets\nOBSERVABILITY: Prometheus, Grafana, CloudWatch analytics dashboards.',
          type: 'output',
        });
        break;
      case 'audit --sast':
        newHistory.push({ text: 'Initializing high-vigilance DevSecOps security inspection pipelines...', type: 'output' });
        newHistory.push({ text: '↳ Running Bandit Security Static Analysis for Python endpoints...', type: 'output' });
        newHistory.push({ text: '[✔] Bandit analysis complete: 0 critical vulnerabilities identified.', type: 'success' });
        newHistory.push({ text: '↳ Scanning container layers for CVE mitigations (Trivy Scan)...', type: 'output' });
        newHistory.push({ text: '[✔] Trivy audit: Base images verified. SSL configurations upgraded.', type: 'success' });
        newHistory.push({ text: '[SYSTEM STABILITY DETECTED]: DAST/SAST vulnerability levels fully mitigated.', type: 'success' });
        break;
      case 'aws verify --cloud':
        newHistory.push({ text: 'Resolving SAA accreditation endpoints...', type: 'output' });
        newHistory.push({ text: 'AWS Solutions Architect – Associate ID: SAA-2025-ACTIVE', type: 'success' });
        newHistory.push({ text: 'Key Domains Secured:\n  1. Multi-tier High Availability Systems\n  2. Least Privilege IAM Principal Enforcement\n  3. Cloud Infrastructure Cost Optimization', type: 'output' });
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        newHistory.push({ text: `Terminal command not recognized: "${trimmed}". Type "help" to see available endpoints.`, type: 'error' });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
    }
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl font-mono text-sm">
      {/* Title bar */}
      <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-xs text-zinc-300 font-semibold tracking-wider">root@dallah-erick: ~ (Telemetry Mode)</span>
        </div>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
        </div>
      </div>

      {/* Console history */}
      <div className="p-4 h-64 overflow-y-auto space-y-2 select-text selection:bg-emerald-950/50">
        {history.map((line, idx) => (
          <div 
            key={idx} 
            className={`whitespace-pre-wrap leading-relaxed ${
              line.type === 'input' 
                ? 'text-zinc-200' 
                : line.type === 'error' 
                ? 'text-rose-400 font-bold' 
                : line.type === 'success' 
                ? 'text-emerald-400' 
                : 'text-zinc-400'
            }`}
          >
            {line.text}
          </div>
        ))}
        <div ref={terminalEndRef}></div>
      </div>

      {/* Command prompt & preset pills */}
      <div className="p-4 bg-zinc-900/40 border-t border-zinc-800 space-y-3">
        {/* Interactive typing input */}
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 font-bold">root@dallah-erick:~$</span>
          <input
            type="text"
            className="flex-1 bg-transparent border-0 outline-none text-emerald-300 placeholder-zinc-600 focus:ring-0 p-0"
            placeholder="Type 'help' to examine options..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        {/* Quick select Preset Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          {presets.map((preset, pidx) => (
            <button
              type="button"
              key={pidx}
              onClick={() => runCommand(preset.cmd)}
              className="text-xs px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-emerald-400 rounded-md transition-colors font-mono cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
