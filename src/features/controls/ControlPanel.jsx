/**
 * ControlPanel.jsx
 *
 * Main Control Panel for CPU Scheduler Simulator.
 *
 * Features:
 * - Add/Remove processes with custom configuration
 * - Set process parameters:
 *    • Arrival Time: When the process enters the ready queue
 *    • Burst Time: Total CPU time required by the process
 *    • Priority: Used in Priority Scheduling algorithm
 * - Select scheduling algorithm (FCFS, SJF, Round Robin, Priority)
 * - Configure Round Robin time quantum
 * - Start, Pause, and Reset simulation controls
 * - Input validation to prevent invalid process configurations
 *
 * @component ControlPanel
 */
import React, { useState } from 'react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { NeonButton } from '../../components/ui/NeonButton';
import { Badge } from '../../components/ui/Badge';
import { Play, Pause, Zap, Battery, AlertTriangle, Plus } from 'lucide-react';

export function ControlPanel() {
  const isRunning = useSimulationStore(state => state.isRunning);
  const toggleSimulation = useSimulationStore(state => state.toggleSimulation);
  const autoDVFS = useSimulationStore(state => state.autoDVFS);
  const toggleAutoDVFS = useSimulationStore(state => state.toggleAutoDVFS);
  const batteryMode = useSimulationStore(state => state.batteryMode);
  const toggleBatteryMode = useSimulationStore(state => state.toggleBatteryMode);
  const addTask = useSimulationStore(state => state.addTask);
  const tick = useSimulationStore(state => state.tick);
  const schedulingAlgorithm = useSimulationStore(state => state.schedulingAlgorithm);
  const setAlgorithm = useSimulationStore(state => state.setAlgorithm);
  const powerHistory = useSimulationStore(state => state.powerHistory);
  const temperatureHistory = useSimulationStore(state => state.temperatureHistory);
  const utilizationHistory = useSimulationStore(state => state.utilizationHistory);
  const tasks = useSimulationStore(state => state.tasks);
  const terminatedTasks = useSimulationStore(state => state.terminatedTasks);
  const quantum = useSimulationStore(state => state.quantum);
  const setQuantum = useSimulationStore(state => state.setQuantum);
  const resetSimulation = useSimulationStore(state => state.resetSimulation);

  const [newTaskName, setNewTaskName] = useState('P-1');
  const [burstTime, setBurstTime] = useState(10);
  const [priority, setPriority] = useState(1);
  const [type, setType] = useState('CPU');

  const handleAddTask = () => {
    if (!newTaskName || burstTime <= 0) return;
    addTask({
      id: Math.random().toString(36).substr(2, 9),
      name: newTaskName,
      arrivalTime: tick,
      burstTime: Number(burstTime),
      priority: Number(priority),
      type
    });
    setNewTaskName(`P-${Math.floor(Math.random() * 1000)}`);
  };

  const handleExport = () => {
    const data = {
      telemetry: {
        power: powerHistory,
        temperature: temperatureHistory,
        utilization: utilizationHistory
      },
      completedTasks: terminatedTasks,
      allTasks: tasks,
      tick
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexus-simulation-${tick}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <GlassCard className="flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <h2 className="text-xl font-bold font-mono neon-text-blue flex items-center gap-2">
          <Zap size={20} /> System Controls
        </h2>
        <div className="flex gap-2 items-center">
          <button 
            onClick={resetSimulation}
            className="text-[10px] text-cyber-lightGray hover:text-cyber-neonPink transition-colors font-mono border border-white/5 px-2 py-0.5 rounded"
          >
            RESET
          </button>
          <Badge variant={isRunning ? 'success' : 'warning'}>
            {isRunning ? 'Running' : 'Paused'}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <label className="text-xs text-cyber-lightGray font-mono uppercase">Scheduling Policy</label>
          <select 
            value={schedulingAlgorithm} 
            onChange={(e) => setAlgorithm(e.target.value)}
            className="bg-cyber-dark/50 border border-white/20 rounded px-2 py-1 text-sm text-cyber-neonBlue font-mono focus:outline-none focus:border-cyber-neonBlue"
          >
            <option value="Hybrid">Hybrid (Priority+RR)</option>
            <option value="RR">Round Robin</option>
            <option value="FCFS">FCFS</option>
            <option value="SJF">SJF (Preemptive)</option>
          </select>
        </div>

        {(schedulingAlgorithm === 'RR' || schedulingAlgorithm === 'Hybrid') && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs text-cyber-lightGray font-mono uppercase">RR Quantum (Ticks)</label>
              <span className="text-cyber-neonBlue font-mono text-sm">{quantum}</span>
            </div>
            <input 
              type="range" min="1" max="10" step="1"
              value={quantum}
              onChange={(e) => setQuantum(e.target.value)}
              className="accent-cyber-neonBlue h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        )}

        <div className="grid grid-cols-3 gap-3">
          <NeonButton 
            variant={isRunning ? 'danger' : 'primary'} 
            onClick={toggleSimulation}
            className="flex flex-col items-center justify-center gap-1 h-16 text-xs"
          >
            {isRunning ? <Pause size={18} /> : <Play size={18} />}
            <span className="font-bold">{isRunning ? 'STOP' : 'START'}</span>
          </NeonButton>
          
          <NeonButton 
            variant={autoDVFS ? 'secondary' : 'outline'} 
            onClick={toggleAutoDVFS}
            className="flex flex-col items-center justify-center gap-1 h-16 text-xs"
          >
            <Zap size={18} className={autoDVFS ? 'animate-pulse' : ''} />
            <span className="font-bold">DVFS</span>
          </NeonButton>

          <NeonButton 
            variant={batteryMode ? 'danger' : 'outline'} 
            onClick={toggleBatteryMode}
            className="flex flex-col items-center justify-center gap-1 h-16 text-xs"
          >
            <Battery size={18} />
            <span className="font-bold">BATTERY</span>
          </NeonButton>
        </div>
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        <h3 className="text-sm font-bold text-cyber-lightGray mb-4">INJECT NEW PROCESS</h3>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-xs text-cyber-lightGray block mb-1">Process Name</label>
            <input 
              value={newTaskName} onChange={e => setNewTaskName(e.target.value)}
              placeholder="e.g. Chrome"
              className="w-full bg-cyber-dark/50 border border-white/10 rounded px-3 py-1 text-sm focus:outline-none focus:border-cyber-neonBlue"
            />
          </div>
          <div>
            <label className="text-xs text-cyber-lightGray block mb-1">Burst Time (Ticks)</label>
            <input 
              type="number" value={burstTime} onChange={e => setBurstTime(e.target.value)}
              className="w-full bg-cyber-dark/50 border border-white/10 rounded px-3 py-1 text-sm focus:outline-none focus:border-cyber-neonBlue"
            />
          </div>
          <div>
            <label className="text-xs text-cyber-lightGray block mb-1">Priority (1=High, 5=Low)</label>
            <input 
              type="number" min="1" max="5" value={priority} onChange={e => setPriority(e.target.value)}
              className="w-full bg-cyber-dark/50 border border-white/10 rounded px-3 py-1 text-sm focus:outline-none focus:border-cyber-neonBlue"
            />
          </div>
          <div>
            <label className="text-xs text-cyber-lightGray block mb-1">Workload Type</label>
            <select 
              value={type} onChange={e => setType(e.target.value)}
              className="w-full bg-cyber-dark/50 border border-white/10 rounded px-3 py-1 text-sm focus:outline-none focus:border-cyber-neonBlue"
            >
              <option value="CPU">CPU Heavy</option>
              <option value="IO">I/O Intensive</option>
            </select>
          </div>
        </div>
        
        <NeonButton variant="outline" onClick={handleAddTask} className="w-full flex items-center justify-center gap-2 mb-2 group">
          <Plus size={16} className="group-hover:rotate-90 transition-transform" /> 
          Push to Ready Queue
        </NeonButton>
        
        <button 
          onClick={handleExport}
          className="w-full mt-2 text-xs text-cyber-lightGray hover:text-white border border-white/5 hover:border-white/20 rounded py-2 transition-all"
        >
          Export Simulation Data (.json)
        </button>
      </div>
    </GlassCard>
  );
}
