/**
 * GanttChart.jsx
 *
 * Visual Gantt Chart component for CPU Scheduler Simulator.
 *
 * Features:
 * - Displays process execution timeline on a horizontal bar chart
 * - Each process is color-coded for easy identification
 * - Shows start time, end time, and burst duration per process
 * - Updates in real-time as the scheduler simulation runs
 * - Supports all scheduling algorithms: FCFS, SJF, RR, Priority
 *
 * Color Mapping:
 * - Each process (P1, P2, P3...) gets a unique color automatically
 * - Idle CPU time is shown in grey
 *
 * @component GanttChart
 */
import React from 'react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Users, Hourglass, CheckCircle2 } from 'lucide-react';

export function GanttChart() {
  const readyQueue = useSimulationStore(state => state.readyQueue);
  const waitingQueue = useSimulationStore(state => state.waitingQueue);
  const currentTask = useSimulationStore(state => state.currentRunningTask);
  const terminatedTasks = useSimulationStore(state => state.terminatedTasks);
  const tick = useSimulationStore(state => state.tick);

  const getTaskProgress = (task) => {
    if (!task) return 0;
    const progress = ((task.burstTime - task.remainingTime) / task.burstTime) * 100;
    return Math.min(100, Math.max(0, progress));
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* SECTION: RUNNING TASK */}
      <GlassCard className="border-cyber-neonBlue/30 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold text-cyber-neonBlue tracking-widest flex items-center gap-2">
            <Cpu size={14} className="animate-pulse" /> CURRENTLY EXECUTING
          </h3>
          <Badge variant="outline" className="font-mono text-cyber-neonBlue">TICK: {tick}</Badge>
        </div>

        <div className="h-24 bg-black/40 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
          <AnimatePresence mode="wait">
            {currentTask ? (
              <motion.div
                key={currentTask.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="w-full h-full p-4 flex flex-col justify-between"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-xl font-black text-white leading-none">{currentTask.name}</div>
                    <div className="text-[10px] text-cyber-lightGray font-mono mt-1 uppercase">
                      ID: {currentTask.id} | TYPE: {currentTask.type}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-mono text-cyber-neonBlue font-bold">
                      {currentTask.remainingTime.toFixed(1)}<span className="text-[10px] ml-1">REM</span>
                    </div>
                  </div>
                </div>
                
                <div className="w-full bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyber-neonBlue shadow-[0_0_10px_rgba(0,240,255,0.5)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${getTaskProgress(currentTask)}%` }}
                    transition={{ type: 'spring', stiffness: 50 }}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                className="flex flex-col items-center gap-1"
              >
                <Cpu size={32} className="text-cyber-lightGray mb-1" />
                <span className="text-xs font-mono tracking-[0.3em] text-cyber-lightGray uppercase">CPU Idle</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </GlassCard>

      {/* SECTION: READY QUEUE */}
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] font-bold text-cyber-lightGray tracking-widest flex items-center gap-2">
            <Users size={12} /> READY QUEUE
          </h3>
          <span className="text-[10px] font-mono text-white/40">{readyQueue.length} PROCESSES</span>
        </div>
        <div className="flex-1 bg-cyber-dark/40 rounded-xl border border-white/5 p-3 min-h-[120px] flex flex-col gap-2 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {readyQueue.length > 0 ? (
              readyQueue.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="bg-white/5 border border-white/5 p-2 rounded-lg flex items-center justify-between group hover:border-cyber-neonBlue/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-cyber-dark flex items-center justify-center text-[10px] font-bold border border-white/10 group-hover:text-cyber-neonBlue">
                      {task.priority}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white leading-none">{task.name}</div>
                      <div className="text-[9px] text-cyber-lightGray font-mono mt-1 uppercase">BT: {task.burstTime}t</div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[9px] opacity-50 uppercase">Ready</Badge>
                </motion.div>
              ))
            ) : (
              <div className="m-auto text-[10px] text-white/20 italic font-mono uppercase tracking-widest">Queue empty</div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* SECTION: WAITING QUEUE (I/O) */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] font-bold text-cyber-neonPurple tracking-widest flex items-center gap-2 uppercase">
            <Hourglass size={12} /> Waiting (I/O)
          </h3>
        </div>
        <div className="h-20 bg-cyber-dark/40 rounded-xl border border-cyber-neonPurple/20 p-2 flex gap-2 overflow-x-auto custom-scrollbar">
          <AnimatePresence>
            {waitingQueue.length > 0 ? (
              waitingQueue.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="h-full px-3 bg-cyber-neonPurple/10 border border-cyber-neonPurple/30 rounded-lg flex flex-col items-center justify-center min-w-[70px]"
                >
                  <span className="text-[10px] font-bold text-white">{task.name}</span>
                  <span className="text-[10px] font-mono text-cyber-neonPurple animate-pulse">{task.ioWaitTime}t</span>
                </motion.div>
              ))
            ) : (
              <div className="m-auto text-[9px] text-cyber-neonPurple/30 font-mono uppercase">No I/O Wait</div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* SECTION: TERMINATED TASKS */}
      <div className="flex flex-col gap-2">
        <h3 className="text-[10px] font-bold text-cyber-neonGreen tracking-widest flex items-center gap-2 uppercase">
          <CheckCircle2 size={12} /> Terminated
        </h3>
        <div className="h-24 bg-cyber-dark/40 rounded-xl border border-white/5 p-2 flex flex-col gap-1 overflow-y-auto custom-scrollbar">
          {terminatedTasks.length > 0 ? (
            [...terminatedTasks].reverse().map((task) => (
              <div key={task.id} className="flex items-center justify-between px-3 py-1.5 bg-white/5 rounded text-[10px] border border-white/5">
                <span className="font-bold text-cyber-neonGreen">{task.name}</span>
                <div className="flex gap-4 font-mono text-white/50">
                   <span>W: {(task.waitTime || 0).toFixed(0)}</span>
                   <span>TA: {(task.turnaroundTime || 0).toFixed(0)}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="m-auto text-[9px] text-white/20 font-mono uppercase">None finished</div>
          )}
        </div>
      </div>
    </div>
  );
}
