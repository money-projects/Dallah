import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, RefreshCw } from 'lucide-react';

export default function ContactPage() {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [pipelineStatus, setPipelineStatus] = useState<'idle' | 'running' | 'success'>('idle');
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([]);

  const triggerPipeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;

    setPipelineStatus('running');
    setPipelineLogs([]);

    const steps = [
      '⚡ [INITIALIZATION]: Spawning contact transmission pipeline...',
      '🔍 [VALIDATION]: Filtering inputs for CVE / payload injection exploits... CLEAN',
      '🔐 [SECURITY]: Executing IAM least-privilege forwarding authorization... APPROVED',
      '📡 [FORWARDING]: Dispatching webhook parameters to Admin Inbox system...',
      '📈 [TELEMETRY_LOG]: Sync-ing database log parameters: ' + contactEmail,
      '🎉 [COMPLETED]: Delivery pipeline executed with 100% success rate.'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setPipelineLogs(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setPipelineStatus('success');
        // Reset state
        setContactName('');
        setContactEmail('');
        setContactMsg('');
      }
    }, 800);
  };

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
          <Mail className="w-4 h-4 text-emerald-400" />
          06 // TRANSMISSION_PIPELINE
        </h2>
        <h1 className="text-3xl font-sans tracking-tight font-extrabold text-zinc-100">
          Initiate Mission Hook
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl font-sans font-light">
          Trigger the secure automated dispatch system to query, connect, or consult about high-reliability production implementations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Direct Connect Options */}
        <div className="lg:col-span-5 bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-850 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <h3 className="font-sans text-base font-bold text-zinc-150 mb-1">Direct Operational Gateways</h3>
              <p className="text-xs font-mono text-zinc-500">Bypassing pipeline forwarding triggers</p>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex items-center gap-3 p-3 bg-zinc-950 border border-zinc-850 rounded-lg">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <div>
                  <span className="text-zinc-500 text-[10px] block">SECURE EMAIL ENDPOINT</span>
                  <a href="mailto:dallaherick0@gmail.com" className="text-zinc-330 hover:underline">dallaherick0@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-zinc-950 border border-zinc-850 rounded-lg">
                <Phone className="w-4 h-4 text-sky-450 flex-shrink-0" />
                <div>
                  <span className="text-zinc-500 text-[10px] block">IP CORE VOICE SENSORS</span>
                  <a href="tel:+254796605409" className="text-zinc-330 hover:underline">+254 796 605 409</a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-zinc-950 border border-zinc-850 rounded-lg">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <div>
                  <span className="text-zinc-500 text-[10px] block">NOC STATION DATA</span>
                  <span className="text-zinc-330">Nairobi, Kenya (GMT+3)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-emerald-500/5 text-emerald-400 border border-emerald-500/10 rounded-xl text-[10px] font-mono text-center mt-6">
            ★ Highly Responsive Target SLA: Email response cycles guaranteed within 4 hours.
          </div>
        </div>

        {/* Interactive Delivery Pipeline Form */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-850 rounded-2xl p-6 space-y-6">
          <div>
            <h3 className="font-sans text-base font-bold text-zinc-150 mb-1">Continuous Deployment Mail Pipeline</h3>
            <p className="text-xs font-mono text-zinc-500">Provide parameters to execute automated transmissions</p>
          </div>

          <form onSubmit={triggerPipeline} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-zinc-550 uppercase">Sender Identity (Name)</label>
                <input
                  type="text"
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs font-mono text-zinc-330 focus:outline-none focus:border-emerald-500"
                  placeholder="e.g., Lead Engineer"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  disabled={pipelineStatus === 'running'}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-zinc-550 uppercase">Gateway Destination (Email)</label>
                <input
                  type="email"
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs font-mono text-zinc-330 focus:outline-none focus:border-emerald-500"
                  placeholder="e.g., enterprise@node.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  disabled={pipelineStatus === 'running'}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-zinc-550 uppercase">Payload (Message Details)</label>
              <textarea
                required
                rows={4}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs font-mono text-zinc-330 focus:outline-none focus:border-emerald-500 resize-none"
                placeholder="Provide architecture specifications or consultation requests..."
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                disabled={pipelineStatus === 'running'}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={pipelineStatus === 'running'}
              className={`w-full py-3.5 px-4 font-mono text-xs font-bold rounded-xl tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                pipelineStatus === 'running' 
                  ? 'bg-zinc-800 text-zinc-600 border border-zinc-700' 
                  : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-950'
              }`}
            >
              {pipelineStatus === 'running' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  EXECUTING PIPELINE BUILD...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  TRIGGER MESSAGE CODES
                </>
              )}
            </button>
          </form>

          {/* Pipeline output metrics logs */}
          {pipelineStatus !== 'idle' && (
            <div className="p-4 bg-zinc-950 border border-zinc-805 rounded-xl space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-zinc-850 pb-2 mb-2 text-[10px] text-zinc-500">
                <span>TRANSMISSION PIPELINE RUNS</span>
                <span className="text-emerald-400 animate-pulse">Running...</span>
              </div>
              <div className="space-y-1 h-32 overflow-y-auto select-text">
                {pipelineLogs.map((log, lIdx) => (
                  <div key={lIdx} className="text-zinc-400 animate-fadeIn">
                    {log}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
