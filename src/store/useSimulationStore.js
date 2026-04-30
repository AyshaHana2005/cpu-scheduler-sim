import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * useSimulationStore - Central State Management
 * Follows System Engineering requirements for real-time telemetry.
 */
export const useSimulationStore = create(
  persist(
    (set, get) => ({
      // CORE STATE
      tick: 0,
      isRunning: false,
      speed: 1000, // 1 tick = 1s
      
      // SCHEDULING QUEUES
      tasks: [],
      readyQueue: [],
      waitingQueue: [],
      terminatedTasks: [],
      currentRunningTask: null,
      
      // CONFIGURATION
      schedulingAlgorithm: 'Hybrid',
      quantum: 2,
      autoDVFS: true,
      batteryMode: false,
      
      // REAL-TIME METRICS
      currentFrequency: 2.4, // GHz
      powerConsumption: 0,   // Watts
      temperature: 45,       // °C
      cpuUtilization: 0,     // 0-100%
      
      // TELEMETRY HISTORY (Last 50-100 points)
      powerHistory: [],
      temperatureHistory: [],
      utilizationHistory: [],
      
      // SYSTEM LOGS
      systemEvents: [],
      isLoggingPaused: false,
      
      // THERMAL THRESHOLDS
      maxTemp: 90,
      warningTemp: 75,
      thermalEmergency: false,
      dvfsReason: 'Initial State',
      
      // ACTIONS: CONTROLS
      toggleSimulation: () => set(state => ({ isRunning: !state.isRunning })),
      resetSimulation: () => set({
        tick: 0,
        isRunning: false,
        tasks: [],
        readyQueue: [],
        waitingQueue: [],
        terminatedTasks: [],
        currentRunningTask: null,
        currentFrequency: 2.4,
        powerConsumption: 0,
        temperature: 45,
        cpuUtilization: 0,
        powerHistory: [],
        temperatureHistory: [],
        utilizationHistory: [],
        systemEvents: [],
        thermalEmergency: false,
        maxTemp: 90,
        warningTemp: 75,
        dvfsReason: 'Initial State'
      }),
      
      setAlgorithm: (algo) => set({ schedulingAlgorithm: algo }),
      setQuantum: (q) => set({ quantum: Number(q) }),
      toggleAutoDVFS: () => set(state => ({ autoDVFS: !state.autoDVFS })),
      toggleBatteryMode: () => set(state => ({ batteryMode: !state.batteryMode })),
      toggleLogging: () => set(state => ({ isLoggingPaused: !state.isLoggingPaused })),
      clearLogs: () => set({ systemEvents: [] }),

      // ACTIONS: PROCESS MANAGEMENT
      addTask: (task) => set(state => {
        const newTask = { 
          ...task, 
          state: 'READY', 
          remainingTime: task.burstTime, 
          serviceTime: 0,
          ioWaitTime: 0 
        };
        const entry = { tick: state.tick, message: `System: ${task.name} initialized`, type: 'info' };
        return {
          tasks: [...state.tasks, newTask],
          readyQueue: [...state.readyQueue, newTask],
          systemEvents: [...state.systemEvents, entry].slice(-200)
        };
      }),

      // ENGINE SYNC (Called every tick)
      updateSimulationState: (engineUpdate) => set(state => {
        const tick = engineUpdate.tick;
        
        // Update History with strict number types
        const powerHistory = [...(state.powerHistory || []), { 
          tick, 
          value: Number(engineUpdate.powerConsumption || 0) 
        }].slice(-100);

        const temperatureHistory = [...(state.temperatureHistory || []), { 
          tick, 
          value: Number(engineUpdate.temperature || 45) 
        }].slice(-100);

        const utilizationHistory = [...(state.utilizationHistory || []), { 
          tick, 
          value: Number(engineUpdate.cpuUtilization || 0) 
        }].slice(-100);
        
        // Update Logs
        let systemEvents = state.systemEvents;
        if (!state.isLoggingPaused && engineUpdate.systemEvents?.length > 0) {
          systemEvents = [...state.systemEvents, ...engineUpdate.systemEvents].slice(-200);
        }

        return {
          ...engineUpdate,
          powerHistory,
          temperatureHistory,
          utilizationHistory,
          systemEvents
        };
      })
    }),
    {
      name: 'nexus-scheduler-storage',
      version: 1,
      partialize: (state) => ({ 
        schedulingAlgorithm: state.schedulingAlgorithm,
        quantum: state.quantum,
        autoDVFS: state.autoDVFS,
        batteryMode: state.batteryMode
      })
    }
  )
);
