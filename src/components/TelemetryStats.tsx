import React, { useState, useEffect } from 'react';
import { Cpu, Server, Shield, Activity, Calendar, Clock } from 'lucide-react';

export default function TelemetryStats() {
  const [load, setLoad] = useState<number>(1.25);
  const [nairobiTime, setNairobiTime] = useState<string>('');
  const [utcTime, setUtcTime] = useState<string>('');

  useEffect(() => {
    // Simulated live CPU load fluctuating realistically
    const interval = setInterval(() => {
      setLoad(prev => {
        const change = (Math.random() - 0.5) * 0.15;
        const next = prev + change;
        return Math.max(0.40, Math.min(2.10, next));
      });
    }, 3000);

    // Live clock update for Nairobi (UTC+3) and UTC
    const clockInterval = setInterval(() => {
      const now = new Date();
      
      // UTC time
      setUtcTime(now.toISOString().substring(11, 19) + ' UTC');
      
      // Nairobi time (plus 3 hours offset)
      const nairobi = new Date(now.getTime() + (3 * 60 * 60 * 1000));
      setNairobiTime(nairobi.toISOString().substring(11, 19) + ' EAT');
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(clockInterval);
    };
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Metric 1: System Health */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between">
        <div>
          <span className="text-[10px] text-zinc-500 font-mono tracking-wider block mb-1">INFRA OVERWATCH</span>
          <span className="text-xl font-mono text-zinc-100 font-bold block">PLATFORM RECOVERY</span>
          <span className="text-xs text-emerald-400 font-mono mt-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            CVE WAF Filter: ACTIVE
          </span>
        </div>
        <div className="p-2 bg-zinc-950 rounded-lg border border-zinc-800 text-emerald-400">
          <Shield className="w-5 h-5" />
        </div>
      </div>

      {/* Metric 2: Server API Load */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between">
        <div>
          <span className="text-[10px] text-zinc-500 font-mono tracking-wider block mb-1">LATENCY SENTRY</span>
          <span className="text-xl font-mono text-zinc-100 font-semibold block">{load.toFixed(2)} ms</span>
          <span className="text-xs text-zinc-400 font-mono mt-1">
            Standard deviation {"<"} 0.2%
          </span>
        </div>
        <div className="p-2 bg-zinc-950 rounded-lg border border-zinc-800 text-amber-400">
          <Activity className="w-5 h-5 animate-pulse" />
        </div>
      </div>

      {/* Metric 3: Timezone Correlation */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between">
        <div>
          <span className="text-[10px] text-zinc-500 font-mono tracking-wider block mb-1">LOCAL OPERATIONAL TIME</span>
          <span className="text-xl font-mono text-zinc-100 font-bold block truncate">{nairobiTime || '14:11:32 EAT'}</span>
          <span className="text-xs text-zinc-400 font-mono mt-1">
            Nairobi, Kenya
          </span>
        </div>
        <div className="p-2 bg-zinc-950 rounded-lg border border-zinc-800 text-sky-400">
          <Clock className="w-5 h-5" />
        </div>
      </div>

      {/* Metric 4: Platform Sync */}
      <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl flex items-start justify-between">
        <div>
          <span className="text-[10px] text-zinc-500 font-mono tracking-wider block mb-1">WORLD SEC SYSTEM</span>
          <span className="text-xl font-mono text-zinc-100 font-bold block truncate">{utcTime || '11:11:32 UTC'}</span>
          <span className="text-xs text-emerald-400 font-mono mt-1 flex items-center gap-1">
            ✓ Sat Deploy: ONLINE
          </span>
        </div>
        <div className="p-2 bg-zinc-950 rounded-lg border border-zinc-800 text-indigo-400">
          <Server className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
