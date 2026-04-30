/**
 * DVFSModule.js
 *
 * Dynamic Voltage and Frequency Scaling (DVFS) Module.
 *
 * Responsibilities:
 * - Dynamically adjust CPU frequency based on thermal feedback
 * - Scale voltage alongside frequency to save power
 * - Ensure system stability while maximizing performance
 *
 * Frequency Levels:
 * - HIGH   (3.6 GHz): Normal operation
 * - MEDIUM (2.4 GHz): Moderate throttling
 * - LOW    (1.2 GHz): Critical thermal protection
 *
 * @module DVFSModule
 */
export class DVFSModule {
  constructor(frequencies) {
    this.frequencies = frequencies;
  }

  calculatePower(frequency, isIdle) {
    const staticPower = 2.0; // Base system power in Watts
    
    if (isIdle) {
      // Deep sleep state
      return staticPower * 0.5 + (frequency * 0.2); 
    }

    // Dynamic power scaling: P = C * V^2 * f
    // Since V usually scales with f, P is often modeled as proportional to f^3 or f^2.5
    // Here we use f^2.8 for a "premium" dynamic curve.
    const dynamicPower = 0.8 * Math.pow(frequency, 2.8); 
    
    return staticPower + dynamicPower;
  }

  autoScale(queueLength, thermalRiskLevel, taskType, priority, mode) {
    const minFreq = this.frequencies[0];
    const maxFreq = this.frequencies[this.frequencies.length - 1];
    const midFreq = this.frequencies[Math.floor(this.frequencies.length / 2)];

    // 1. Thermal Emergency (Highest Priority)
    if (thermalRiskLevel === 'High') {
      return { freq: minFreq, reason: 'Thermal Emergency: Force Throttling' };
    }

    // 2. Idle State
    if (queueLength === 0) {
      return { freq: minFreq, reason: 'Idle: Minimum Power' };
    }

    // 3. Power Policies
    let targetFreq = minFreq;
    let reason = 'Balanced Load';

    // Battery / Power Saver Mode: Aggressively cap frequency
    if (mode === 'Power Saver') {
      if (queueLength > 8) {
        targetFreq = midFreq;
        reason = 'Power Saver: Capped for heavy load';
      } else {
        targetFreq = this.frequencies[1];
        reason = 'Power Saver: Efficiency bias';
      }
      return { freq: targetFreq, reason };
    }

    // Performance / Balanced Logic
    if (priority <= 1 && queueLength > 1) {
      targetFreq = maxFreq;
      reason = 'Performance: High Priority Burst';
    } 
    else if (taskType === 'IO') {
      targetFreq = this.frequencies[1];
      reason = 'I/O Bound: Low Frequency sufficient';
    }
    else if (thermalRiskLevel === 'Medium') {
      targetFreq = midFreq;
      reason = 'Thermal Guard: Predictive Throttling';
    }
    else {
      // Standard load-based scaling
      if (queueLength < 2) { targetFreq = this.frequencies[2]; reason = 'Nominal Load'; }
      else if (queueLength < 4) { targetFreq = this.frequencies[3]; reason = 'Moderate Load'; }
      else if (queueLength < 7) { targetFreq = this.frequencies[4]; reason = 'Heavy Load'; }
      else { targetFreq = maxFreq; reason = 'Saturated Load'; }
    }

    return { freq: targetFreq, reason };
  }
}
