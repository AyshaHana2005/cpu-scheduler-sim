/**
 * SchedulerEngine.js
 *
 * Core scheduling module for CPU Scheduler Simulator.
 *
 * Supported Algorithms:
 * - FCFS (First Come First Serve): Processes execute in arrival order.
 * - SJF (Shortest Job First): Picks process with smallest burst time.
 * - Round Robin (RR): Each process gets a fixed time quantum.
 * - Priority Scheduling: Highest priority process executes first.
 *
 * @module SchedulerEngine
 *//**
 * SchedulerEngine - Professional System Simulation Logic
 * Responsibilities: Task scheduling, DVFS scaling, Thermal modeling, Power accounting.
 */

import { DVFSModule } from './DVFSModule';
import { ThermalManager } from './ThermalManager';

const FREQUENCIES = [0.8, 1.2, 1.6, 2.0, 2.4, 2.8, 3.2];
const dvfs = new DVFSModule(FREQUENCIES);
const thermal = new ThermalManager(35); // Start at 35°C ambient

export const performTick = (state) => {
  const { 
    tick, 
    tasks, 
    readyQueue, 
    waitingQueue, 
    terminatedTasks, 
    currentRunningTask, 
    schedulingAlgorithm,
    quantum,
    autoDVFS,
    batteryMode,
    currentFrequency,
    temperature,
    systemEvents 
  } = state;

  const nextTick = tick + 1;
  const events = [];
  
  // 1. MODULE INITIALIZATION
  let newReadyQueue = [...readyQueue];
  let newWaitingQueue = [...waitingQueue];
  let nextRunningTask = currentRunningTask ? { ...currentRunningTask } : null;
  let nextTerminatedTasks = [...terminatedTasks];
  let updatedTasks = [...tasks];

  // Helper: Log Event
  const logEvent = (message, type = 'info') => {
    events.push({ tick: nextTick, message, type });
  };

  // 2. PROCESS ARRIVALS
  const arrivals = tasks.filter(t => t.state === 'NEW' && t.arrivalTime <= nextTick);
  arrivals.forEach(t => {
    const readyTask = { ...t, state: 'READY', serviceTime: 0 };
    newReadyQueue.push(readyTask);
    updatedTasks = updatedTasks.map(task => task.id === t.id ? readyTask : task);
    logEvent(`Task ${t.name} entered Ready Queue`, 'info');
  });

  // 3. EXECUTE CURRENT TASK (executeTick)
  if (nextRunningTask) {
    nextRunningTask.serviceTime = (nextRunningTask.serviceTime || 0) + 1;
    
    // Progress calculation based on DVFS frequency (normalized to 2.4GHz base)
    const cpuSpeedFactor = currentFrequency / 2.4;
    nextRunningTask.remainingTime -= cpuSpeedFactor;

    if (nextRunningTask.remainingTime <= 0.05) {
      // TASK COMPLETION
      nextRunningTask.state = 'TERMINATED';
      nextRunningTask.remainingTime = 0;
      nextRunningTask.endTime = nextTick;
      nextRunningTask.turnaroundTime = nextTick - nextRunningTask.arrivalTime;
      nextRunningTask.waitTime = nextRunningTask.turnaroundTime - nextRunningTask.serviceTime;
      
      nextTerminatedTasks.push(nextRunningTask);
      updatedTasks = updatedTasks.map(t => t.id === nextRunningTask.id ? nextRunningTask : t);
      logEvent(`Task ${nextRunningTask.name} completed. (Wait: ${nextRunningTask.waitTime.toFixed(1)}t)`, 'success');
      nextRunningTask = null;
    } else if (nextRunningTask.type === 'IO' && Math.random() < 0.1) {
      // I/O BLOCKING
      nextRunningTask.state = 'WAITING';
      nextRunningTask.ioWaitTime = Math.floor(Math.random() * 6) + 4;
      newWaitingQueue.push(nextRunningTask);
      updatedTasks = updatedTasks.map(t => t.id === nextRunningTask.id ? nextRunningTask : t);
      logEvent(`${nextRunningTask.name} blocked for I/O (${nextRunningTask.ioWaitTime}t)`, 'warning');
      nextRunningTask = null;
    }
  }

  // 4. UPDATE WAITING QUEUE
  newWaitingQueue = newWaitingQueue.map(t => {
    const updated = { ...t, ioWaitTime: t.ioWaitTime - 1 };
    if (updated.ioWaitTime <= 0) {
      updated.state = 'READY';
      newReadyQueue.push(updated);
      updatedTasks = updatedTasks.map(task => task.id === t.id ? updated : task);
      logEvent(`${t.name} returned from I/O`, 'info');
      return null;
    }
    return updated;
  }).filter(Boolean);

  // 5. SCHEDULING LOGIC (scheduleNextProcess)
  if (!nextRunningTask && newReadyQueue.length > 0) {
    // Sort based on policy
    switch (schedulingAlgorithm) {
      case 'SJF': 
        newReadyQueue.sort((a, b) => a.remainingTime - b.remainingTime); 
        break;
      case 'Priority':
      case 'Hybrid':
        newReadyQueue.sort((a, b) => a.priority - b.priority || a.arrivalTime - b.arrivalTime);
        break;
      case 'FCFS':
      default:
        newReadyQueue.sort((a, b) => a.arrivalTime - b.arrivalTime);
    }

    nextRunningTask = newReadyQueue.shift();
    nextRunningTask.state = 'RUNNING';
    if (!nextRunningTask.startTime) nextRunningTask.startTime = nextTick;
    updatedTasks = updatedTasks.map(t => t.id === nextRunningTask.id ? nextRunningTask : t);
    logEvent(`CPU assigned to ${nextRunningTask.name}`, 'info');
  }

  // 6. DVFS & POWER MODEL (updateDVFS + updateThermals)
  const cpuUtilization = nextRunningTask ? 100 : (newReadyQueue.length > 0 ? 30 : 5);
  
  // Power calculation via DVFSModule
  const powerConsumption = dvfs.calculatePower(currentFrequency, !nextRunningTask);
  
  // Thermal calculation via ThermalManager
  thermal.currentTemp = temperature; // Sync internal state with simulation state
  const nextTemperature = thermal.updateTemperature(powerConsumption);

  let nextFrequency = currentFrequency;
  let dvfsReason = state.dvfsReason;

  if (autoDVFS) {
    const thermalStatus = thermal.checkEmergency(75, 90);
    const result = dvfs.autoScale(
      newReadyQueue.length + (nextRunningTask ? 1 : 0),
      thermalStatus.riskLevel,
      nextRunningTask ? nextRunningTask.type : 'Idle',
      nextRunningTask ? nextRunningTask.priority : 5,
      batteryMode ? 'Power Saver' : 'Performance'
    );
    nextFrequency = result.freq;
    dvfsReason = result.reason;

    if (thermalStatus.riskLevel === 'High' && nextFrequency < currentFrequency) {
      logEvent(`THERMAL EMERGENCY: Throttling to ${nextFrequency}GHz`, 'error');
    }
  }

  return {
    tick: nextTick,
    tasks: updatedTasks,
    readyQueue: newReadyQueue,
    waitingQueue: newWaitingQueue,
    terminatedTasks: nextTerminatedTasks,
    currentRunningTask: nextRunningTask,
    currentFrequency: nextFrequency,
    powerConsumption,
    temperature: nextTemperature,
    cpuUtilization,
    dvfsReason,
    systemEvents: events
  };
};
