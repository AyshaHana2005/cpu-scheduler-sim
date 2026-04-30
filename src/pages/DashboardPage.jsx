import React, { useEffect } from 'react';
import { ControlPanel } from '../features/controls/ControlPanel';
import { MetricsCharts } from '../features/dashboard/MetricsCharts';
import { GanttChart } from '../features/dashboard/GanttChart';
import { ThermalMap } from '../features/dashboard/ThermalMap';
import { SystemLog } from '../features/dashboard/SystemLog';
import { useSimulationStore } from '../store/useSimulationStore';
import { performTick } from '../engine/SchedulerEngine';
import { Cpu } from 'lucide-react';

export function DashboardPage({ onNavigateDoc }) {
  const { isRunning, speed, updateSimulationState } = useSimulationStore();

  useEffect(() => {
    let intervalId;
    
    if (isRunning) {
      intervalId = setInterval(() => {
        const currentState = useSimulationStore.getState();
        const nextState = performTick(currentState);
        updateSimulationState(nextState);
      }, speed);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning, speed, updateSimulationState]);

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto flex flex-col gap-6">
      <header className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h1 className="text-3xl font-black tracking-tighter flex items-center gap-3">
            <Cpu className="text-cyber-neonBlue" size={36} />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-neonBlue via-cyber-neonPurple to-cyber-neonPink">
              NEXUS SCHEDULER
            </span>
          </h1>
          <p className="text-cyber-lightGray text-sm font-mono mt-1">Energy-Aware DVFS CPU Simulation Engine v1.0</p>
        </div>
        <button 
          onClick={onNavigateDoc}
          className="px-4 py-2 bg-cyber-dark/50 border border-white/10 rounded text-sm text-cyber-lightGray hover:text-white hover:border-white/30 transition-all font-mono"
        >
          VIEW DOCS
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        {/* Left Column: Controls & Execution Queue */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <ControlPanel />
          <div className="flex-1">
            <GanttChart />
          </div>
        </div>

        {/* Right Column: Visualization & Metrics */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ThermalMap />
            <SystemLog />
          </div>
          
          <div className="flex-1 min-h-[450px]">
            <MetricsCharts />
          </div>
        </div>
      </div>
    </div>
  );
}
