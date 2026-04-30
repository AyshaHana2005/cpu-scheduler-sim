import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Cpu, FileText, ArrowLeft } from 'lucide-react';

export function DocumentationPage({ onBack }) {
  return (
    <div className="min-h-screen p-6 max-w-5xl mx-auto flex flex-col gap-6">
      <header className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h1 className="text-3xl font-black tracking-tighter flex items-center gap-3">
            <FileText className="text-cyber-neonPurple" size={36} />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-neonPurple to-cyber-neonPink">
              SYSTEM DOCUMENTATION
            </span>
          </h1>
          <p className="text-cyber-lightGray text-sm font-mono mt-1">Algorithm Logic & Heuristics Overview</p>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-cyber-neonBlue hover:text-white transition-colors"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>
      </header>

      <div className="grid grid-cols-1 gap-6 pb-10">
        <GlassCard>
          <h2 className="text-xl font-bold text-cyber-neonBlue mb-4 flex items-center gap-2">
            <Cpu size={24} /> 1. Hybrid Scheduling Algorithm
          </h2>
          <p className="text-white/80 mb-4 leading-relaxed">
            This simulation uses a custom Hybrid Scheduling algorithm that combines the fairness of Round Robin (RR) with the strict hierarchy of Preemptive Priority Scheduling, enhanced by an Energy-Aware heuristic.
          </p>
          <div className="bg-cyber-dark/50 p-4 rounded-lg border border-white/5 font-mono text-sm text-cyber-lightGray">
            <p className="mb-2"><strong className="text-white">Heuristic Weighting:</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Primary sort: Priority value (lower number = higher priority).</li>
              <li>Secondary sort: Arrival Time (FCFS tie-breaker).</li>
              <li><strong className="text-cyber-neonPink">Thermal Penalty:</strong> If Core Temp &gt; 80°C, CPU-bound tasks suffer a +5 priority penalty to allow I/O tasks to run, letting the CPU cool down.</li>
            </ul>
          </div>
        </GlassCard>

        <GlassCard variant="purple">
          <h2 className="text-xl font-bold text-cyber-neonPurple mb-4">2. Dynamic Voltage and Frequency Scaling (DVFS)</h2>
          <p className="text-white/80 mb-4 leading-relaxed">
            DVFS is a power management technique where the voltage used in a component is increased or decreased, depending upon circumstances. Dynamic frequency scaling is a technique where the frequency of a microprocessor is automatically adjusted "on the fly".
          </p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-cyber-dark/50 p-4 rounded-lg border border-white/5">
              <h3 className="text-cyber-neonBlue font-bold mb-2">Auto Mode</h3>
              <p className="text-sm text-white/70">Frequency scales linearly with the length of the Ready Queue. More tasks = Higher Frequency (up to 4.0GHz).</p>
            </div>
            <div className="bg-cyber-dark/50 p-4 rounded-lg border border-white/5">
              <h3 className="text-cyber-neonGreen font-bold mb-2">Battery Mode</h3>
              <p className="text-sm text-white/70">Caps the maximum frequency at mid-level (1.8GHz - 2.4GHz) to strictly conserve total energy consumption over time.</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="danger">
          <h2 className="text-xl font-bold text-cyber-neonPink mb-4">3. Thermal Management & Throttling</h2>
          <p className="text-white/80 mb-4 leading-relaxed">
            Modern CPUs will permanently damage their silicon dies if they run too hot. Our scheduler simulates passive heat generation based on instantaneous Power Consumption (Watts) and active heat dissipation (Cooling Fans).
          </p>
          <p className="text-white/80 leading-relaxed">
            If the system reaches <strong className="text-cyber-neonPink">90°C (Thermal Emergency)</strong>, the CPU scheduler forcefully intercepts the DVFS module, dropping the frequency to the absolute minimum (0.8GHz) regardless of the queue length until temperatures stabilize.
          </p>
        </GlassCard>

        <GlassCard>
          <h2 className="text-xl font-bold text-white mb-4">4. Comparison with Traditional Algorithms</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-cyber-lightGray">
                  <th className="pb-2 font-medium">Algorithm</th>
                  <th className="pb-2 font-medium">Fairness</th>
                  <th className="pb-2 font-medium">Throughput</th>
                  <th className="pb-2 font-medium">Energy Efficiency</th>
                  <th className="pb-2 font-medium">Thermal Safety</th>
                </tr>
              </thead>
              <tbody className="text-white/80">
                <tr className="border-b border-white/5">
                  <td className="py-3 font-mono">FCFS</td>
                  <td className="py-3 text-red-400">Poor</td>
                  <td className="py-3 text-yellow-400">Average</td>
                  <td className="py-3 text-red-400">Poor (No Sleep)</td>
                  <td className="py-3 text-red-400">None</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-3 font-mono">Round Robin</td>
                  <td className="py-3 text-green-400">Excellent</td>
                  <td className="py-3 text-yellow-400">Average</td>
                  <td className="py-3 text-red-400">Poor (Context Overhead)</td>
                  <td className="py-3 text-red-400">None</td>
                </tr>
                <tr>
                  <td className="py-3 font-mono text-cyber-neonBlue">Nexus OS (Ours)</td>
                  <td className="py-3 text-green-400">Good</td>
                  <td className="py-3 text-green-400">Excellent</td>
                  <td className="py-3 text-green-400">Excellent (DVFS)</td>
                  <td className="py-3 text-green-400">Active (Throttling)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
