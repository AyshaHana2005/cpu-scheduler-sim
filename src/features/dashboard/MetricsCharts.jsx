/**
 * MetricsCharts.jsx
 *
 * Performance Metrics Visualization for CPU Scheduler Simulator.
 *
 * Displays:
 * - Average Waiting Time: Time a process spends waiting in the ready queue
 * - Average Turnaround Time: Total time from arrival to completion
 * - CPU Utilization (%): Percentage of time CPU is actively executing
 * - Throughput: Number of processes completed per unit time
 *
 * Chart Types Used:
 * - Bar Chart: For comparing metrics across algorithms
 * - Line Chart: For showing performance trends over time
 *
 * @component MetricsCharts
 */
import React from 'react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export function MetricsCharts() {
  const powerHistory = useSimulationStore(state => state.powerHistory);
  const temperatureHistory = useSimulationStore(state => state.temperatureHistory);
  const currentFrequency = useSimulationStore(state => state.currentFrequency);
  const powerConsumption = useSimulationStore(state => state.powerConsumption);
  const temperature = useSimulationStore(state => state.temperature);
  const dvfsReason = useSimulationStore(state => state.dvfsReason);
  const thermalRiskLevel = temperature > 85 ? 'EMERGENCY' : (temperature > 70 ? 'WARNING' : 'STABLE');

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-cyber-darker/90 border border-white/10 p-2 rounded shadow-xl text-xs">
          <p className="text-cyber-lightGray mb-1">Tick: {label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {Number(entry.value || 0).toFixed(1)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const powerData = powerHistory || [];
  const tempData = temperatureHistory || [];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 gap-4 mb-2">
        <GlassCard className="py-4 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-cyber-neonBlue/20 group-hover:bg-cyber-neonBlue transition-colors" />
          <span className="text-xs text-cyber-lightGray uppercase tracking-widest">Frequency</span>
          <span className="text-2xl font-mono text-white mt-1">{(currentFrequency || 0).toFixed(1)} <span className="text-sm">GHz</span></span>
          <div className="mt-1 text-[10px] text-cyber-neonBlue/70 font-mono truncate px-2 w-full" title={dvfsReason}>
            {dvfsReason || 'Optimizing...'}
          </div>
        </GlassCard>
        <GlassCard className="py-4 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-cyber-neonBlue/20 group-hover:bg-cyber-neonBlue transition-colors" />
          <span className="text-xs text-cyber-lightGray uppercase tracking-widest">Power</span>
          <span className="text-2xl font-mono text-cyber-neonBlue mt-1">{(powerConsumption || 0).toFixed(1)} <span className="text-sm">W</span></span>
          <div className="mt-1 text-[10px] text-cyber-lightGray font-mono">
            LOAD: {((currentFrequency / 4.0) * 100).toFixed(0)}%
          </div>
        </GlassCard>
        <GlassCard className={temperature > 80 ? 'py-4 flex flex-col items-center justify-center text-center border-cyber-neonPink/50 shadow-[0_0_15px_rgba(255,0,60,0.2)]' : 'py-4 flex flex-col items-center justify-center text-center relative overflow-hidden group'}>
          {!(temperature > 80) && <div className="absolute top-0 left-0 w-full h-0.5 bg-cyber-neonPurple/20 group-hover:bg-cyber-neonPurple transition-colors" />}
          <span className="text-xs text-cyber-lightGray uppercase tracking-widest">Temp</span>
          <span className={`text-2xl font-mono mt-1 ${temperature > 80 ? 'text-cyber-neonPink' : 'text-cyber-neonPurple'}`}>
            {(temperature || 0).toFixed(1)} <span className="text-sm">°C</span>
          </span>
          <div className="mt-1 text-[10px] text-cyber-lightGray font-mono">
            {thermalRiskLevel || 'Stable'}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="flex-1 min-h-[250px]">
        <h3 className="text-sm text-cyber-lightGray mb-4 font-mono">POWER CONSUMPTION (W)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={powerData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="tick" stroke="#ffffff30" tick={{fontSize: 10}} />
            <YAxis stroke="#ffffff30" tick={{fontSize: 10}} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" name="Power" stroke="#00f0ff" fillOpacity={1} fill="url(#colorPower)" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      <GlassCard className="flex-1 min-h-[250px]">
        <h3 className="text-sm text-cyber-lightGray mb-4 font-mono">CORE TEMPERATURE (°C)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={tempData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="tick" stroke="#ffffff30" tick={{fontSize: 10}} />
            <YAxis stroke="#ffffff30" tick={{fontSize: 10}} domain={[30, 100]} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="value" name="Temp" stroke="#b026ff" strokeWidth={2} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}
