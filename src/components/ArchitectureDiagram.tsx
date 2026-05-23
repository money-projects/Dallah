import React, { useState } from 'react';
import { Server, Database, Shield, Layout, Radio, ArrowRight, GitBranch, Cpu, Send } from 'lucide-react';

interface DiagramProps {
  type: 'fagi-api' | 'blue-serverless' | 'dallah-hub' | 'generic';
}

export default function ArchitectureDiagram({ type }: DiagramProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  if (type === 'fagi-api') {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 font-mono text-xs text-zinc-400">
        <div className="flex justify-between items-center mb-6 pb-3 border-b border-zinc-800">
          <span className="text-emerald-400 font-semibold flex items-center gap-2">
            <Radio className="w-4 h-4 animate-pulse text-emerald-400" />
            LIVE TRAFFIC & OBSERVABILITY FLOW
          </span>
          <span className="text-zinc-500 text-[10px]">Fagi Errands Unified API v4.2</span>
        </div>

        {/* SVG Diagram Grid */}
        <div className="relative py-6 flex flex-col md:flex-row items-center justify-around gap-6">
          
          {/* Node 1: Clients */}
          <div 
            className={`flex flex-col items-center p-3 rounded-lg border transition-all cursor-pointer ${
              hoveredNode === 'clients' ? 'border-emerald-500 bg-emerald-950/20 text-emerald-300' : 'border-zinc-800 bg-zinc-950 text-zinc-400'
            }`}
            onMouseEnter={() => setHoveredNode('clients')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <div className="flex gap-2 mb-1">
              <Layout className="w-4 h-4 text-sky-400" />
              <Layout className="w-4 h-4 text-amber-400" />
            </div>
            <p className="font-semibold text-zinc-300">Customer & Rider Apps</p>
            <span className="text-[10px] text-zinc-500">React Native / Flutter</span>
          </div>

          <ArrowRight className={`hidden md:block w-5 h-5 transition-colors ${hoveredNode === 'clients' || hoveredNode === 'waf' ? 'text-emerald-400' : 'text-zinc-700'}`} />

          {/* Node 2: API Gateway/WAF */}
          <div 
            className={`flex flex-col items-center p-3 rounded-lg border transition-all cursor-pointer ${
              hoveredNode === 'waf' ? 'border-emerald-500 bg-emerald-950/20 text-emerald-300' : 'border-zinc-800 bg-zinc-950 text-zinc-400'
            }`}
            onMouseEnter={() => setHoveredNode('waf')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <Shield className="w-5 h-5 text-emerald-400 mb-1" />
            <p className="font-semibold text-zinc-300">API Gateway & WAF</p>
            <span className="text-[10px] text-zinc-500">DAST/SAST Hardened</span>
          </div>

          <ArrowRight className={`hidden md:block w-5 h-5 transition-colors ${hoveredNode === 'waf' || hoveredNode === 'api' ? 'text-emerald-400' : 'text-zinc-700'}`} />

          {/* Node 3: Express / Python Containers */}
          <div 
            className={`flex flex-col items-center p-3 rounded-lg border transition-all cursor-pointer ${
              hoveredNode === 'api' ? 'border-emerald-500 bg-emerald-950/20 text-emerald-300' : 'border-zinc-800 bg-zinc-950 text-zinc-400'
            }`}
            onMouseEnter={() => setHoveredNode('api')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <Server className="w-5 h-5 text-amber-500 mb-1" />
            <p className="font-semibold text-zinc-300">Python API Engine</p>
            <span className="text-[10px] text-emerald-400">Dockerized • Sat Rel v4</span>
          </div>

          <ArrowRight className={`hidden md:block w-5 h-5 transition-colors ${hoveredNode === 'api' || hoveredNode === 'db' ? 'text-emerald-400' : 'text-zinc-700'}`} />

          {/* Node 4: Database RDS */}
          <div 
            className={`flex flex-col items-center p-3 rounded-lg border transition-all cursor-pointer ${
              hoveredNode === 'db' ? 'border-emerald-500 bg-emerald-950/20 text-emerald-300' : 'border-zinc-800 bg-zinc-950 text-zinc-400'
            }`}
            onMouseEnter={() => setHoveredNode('db')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <Database className="w-5 h-5 text-indigo-400 mb-1" />
            <p className="font-semibold text-zinc-300">PostgreSQL Cloud DB</p>
            <span className="text-[10px] text-zinc-500">Master-Replica Sync</span>
          </div>
        </div>

        {/* Monitoring Side-Car */}
        <div className="mt-4 p-3 bg-zinc-950/80 rounded-lg border border-zinc-800 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="text-zinc-300">Telemetry Engine:</span>
            <span className="text-emerald-400 font-bold">Grafana Dashboard Integration</span>
          </div>
          <div className="flex gap-4 text-[10px]">
            <div>API Latency: <span className="text-emerald-400 font-bold">24ms</span></div>
            <div>Uptime Sentry: <span className="text-emerald-400 font-bold">99.98%</span></div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'blue-serverless') {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 font-mono text-xs text-zinc-400">
        <div className="flex justify-between items-center mb-6 pb-3 border-b border-zinc-800">
          <span className="text-sky-400 font-semibold flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-sky-400" />
            AWS SERVERLESS COMPOSE FLOW
          </span>
          <span className="text-zinc-500 text-[10px]">BlueTech E-Commerce Infrastructure</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative py-4">
          {/* Left Block: Client & DNS */}
          <div className="flex flex-col gap-3 justify-center">
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
              <p className="text-zinc-300 font-semibold mb-1">AWS Route 53</p>
              <span className="text-[10px] text-zinc-500">DNS & Edge Proxy Routing</span>
            </div>
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
              <p className="text-zinc-300 font-semibold mb-1">S3 Bucket Web Host</p>
              <span className="text-[10px] text-zinc-500">React Client Static Assets</span>
            </div>
          </div>

          {/* Middle Block: Gateway & Security */}
          <div className="flex flex-col gap-3 justify-center items-center">
            <div className="w-full p-3 bg-zinc-950 border border-sky-900/40 rounded-lg text-center">
              <p className="text-zinc-200 font-semibold">AWS API Gateway</p>
              <span className="text-[10px] text-sky-400">Secure Payload Interface</span>
            </div>
            <div className="h-6 w-0.5 bg-zinc-800 border-dashed"></div>
            <div className="w-full p-3 bg-zinc-950 border border-amber-900/40 rounded-lg text-center">
              <p className="text-zinc-200 font-semibold">AWS Lambda</p>
              <span className="text-[10px] text-amber-400">Compute On Demand</span>
            </div>
          </div>

          {/* Right Block: Safe DB & Deployment */}
          <div className="flex flex-col gap-3 justify-center">
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
              <p className="text-zinc-300 font-semibold mb-1">DynamoDB / RDS</p>
              <span className="text-[10px] text-zinc-500">Scalable Serverless Storage</span>
            </div>
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center justify-between">
              <div>
                <p className="text-zinc-300 font-semibold mb-1">CI/CD Engine</p>
                <span className="text-[10px] text-emerald-400">CodePipeline & Docker</span>
              </div>
              <Cpu className="w-6 h-6 text-emerald-500 animate-pulse" />
            </div>
          </div>
        </div>

        <div className="mt-4 p-2 bg-sky-950/20 text-sky-300 border border-sky-900/30 rounded text-[10px] text-center">
          Security Scan Checklist: WAF Rules Configured • IAM Principal Least Privilege Mode: YES
        </div>
      </div>
    );
  }

  if (type === 'dallah-hub') {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 font-mono text-xs text-zinc-400">
        <div className="flex justify-between items-center mb-6 pb-3 border-b border-zinc-800">
          <span className="text-amber-400 font-semibold flex items-center gap-2">
            <Send className="w-4 h-4 text-amber-400 animate-bounce" />
            WORKFLOW & ACTION TELEMETRY
          </span>
          <span className="text-zinc-500 text-[10px]">Dallah Hub Personal Automation</span>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
              <div className="text-zinc-300 font-bold mb-1">React State Control</div>
              <div className="text-[10px] text-zinc-500">Configure thresholds & schedule timers triggers dynamically</div>
            </div>
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
              <div className="text-zinc-300 font-bold mb-1">Python cron Runner</div>
              <div className="text-[10px] text-zinc-500">Continuous execution of critical automation scripts</div>
            </div>
            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
              <div className="text-zinc-300 font-bold mb-1">Webhook Senders</div>
              <div className="text-[10px] text-zinc-500">Slack, Email, SMS system metrics and automated alerts</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
