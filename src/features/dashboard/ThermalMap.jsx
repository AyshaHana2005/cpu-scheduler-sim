/**
 * ThermalMap.jsx
 *
 * Real-time CPU Thermal Map Visualization.
 *
 * Features:
 * - Displays CPU core temperature as a color-coded heatmap
 * - Green: Normal temperature (below 70°C)
 * - Yellow: Warm temperature (70°C - 85°C)
 * - Red: Critical temperature (above 85°C)
 * - Updates live during simulation to reflect thermal changes
 * - Helps visualize impact of DVFS throttling on CPU heat
 *
 * @component ThermalMap
 */
import React from 'react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { GlassCard } from '../../components/ui/GlassCard';
import { motion } from 'framer-motion';

export function ThermalMap() {
  const { temperature, maxTemp, warningTemp, thermalEmergency } = useSimulationStore();

  // Map temperature to a color hue: 
  // 30C -> Blue (cool)
  // 60C -> Yellow (warm)
  // 90C -> Red (hot)
  
  const getThermalColor = (temp) => {
    // Normalize temp between 30 and 100
    const val = typeof temp === 'number' ? temp : 30;
    const normalized = Math.max(0, Math.min(1, (val - 30) / (100 - 30)));
    // Hue from 220 (blue) to 0 (red)
    const hue = (1 - normalized) * 220;
    return `hsla(${hue}, 100%, 50%, 0.3)`;
  };

  const getCoreColor = (temp) => {
    const val = typeof temp === 'number' ? temp : 30;
    const normalized = Math.max(0, Math.min(1, (val - 30) / (100 - 30)));
    const hue = (1 - normalized) * 220;
    return `hsl(${hue}, 100%, 50%)`;
  };

  return (
    <GlassCard className={`relative overflow-hidden h-[400px] flex flex-col ${thermalEmergency ? 'border-cyber-neonPink/50' : ''}`}>
      <h3 className="text-sm text-cyber-lightGray mb-4 font-mono z-10 relative">THERMAL SENSORS</h3>
      
      {thermalEmergency && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute inset-0 bg-cyber-neonPink/20 pointer-events-none z-0"
        />
      )}

      <div className="flex items-center justify-center py-8 z-10 relative">
        <div className="relative w-48 h-48">
          {/* CPU Outline */}
          <div className="absolute inset-0 border-2 border-white/20 rounded-xl"></div>
          
          {/* Inner Chip */}
          <div className="absolute inset-4 border border-white/10 rounded-lg flex items-center justify-center bg-cyber-darker">
            <span className="font-mono text-white/50 text-xs">SOC DIE</span>
          </div>

          {/* Thermal Glow Effect */}
          <motion.div 
            className="absolute inset-0 rounded-xl blur-2xl"
            animate={{ 
              backgroundColor: getThermalColor(temperature),
              scale: temperature > warningTemp ? [1, 1.1, 1] : 1
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Hotspots (simulated cores) */}
          <div className="absolute inset-8 grid grid-cols-2 grid-rows-2 gap-2">
            {[1, 2, 3, 4].map(core => (
              <motion.div 
                key={core}
                className="rounded-md border border-white/20 shadow-inner"
                animate={{ backgroundColor: getCoreColor(temperature + (Math.random() * 5 - 2)) }}
                transition={{ duration: 0.5 }}
              />
            ))}
          </div>
        </div>
      </div>

      {thermalEmergency && (
        <div className="absolute top-4 right-4 animate-pulse flex items-center gap-2">
          <span className="text-cyber-neonPink font-bold text-xs uppercase">THERMAL THrottling</span>
        </div>
      )}
    </GlassCard>
  );
}
