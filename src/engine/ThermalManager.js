/**
 * ThermalManager.js
 *
 * Monitors and manages CPU temperature during simulation.
 *
 * Responsibilities:
 * - Track real-time CPU temperature based on workload
 * - Trigger thermal throttling when temperature exceeds safe threshold
 * - Communicate with DVFSModule to reduce frequency under high heat
 * - Prevent CPU overheating during intensive scheduling simulations
 *
 * Thermal Zones:
 * - Normal  (< 70°C): Full performance
 * - Warm    (70–85°C): Slight throttling
 * - Critical(> 85°C): Aggressive frequency reduction
 *
 * @module ThermalManager
 */
export class ThermalManager {
  constructor(ambientTemp = 30) {
    this.ambientTemp = ambientTemp;
    this.currentTemp = ambientTemp;
    this.history = []; // store last few temps to calculate slope
    this.predictionWindow = 5; // ticks ahead for prediction
  }

  updateTemperature(powerConsumption) {
    // Simplified thermal model: T_new = T_old + heat_generated - heat_dissipated
    // Heat generated is proportional to power consumption
    const heatGenerated = powerConsumption * 0.08;
    
    // Heat dissipated (Newton's Law of Cooling)
    // dT/dt = -k(T - T_ambient)
    const deltaT = this.currentTemp - this.ambientTemp;
    
    // Cooling factor increases with temperature (fans)
    let k = 0.03; 
    if (this.currentTemp > 65) k = 0.06; // Fans active
    if (this.currentTemp > 80) k = 0.12; // Fans max
    
    const heatDissipated = deltaT * k;

    this.currentTemp = this.currentTemp + heatGenerated - heatDissipated;
    
    // Safety clamp to ambient
    if (this.currentTemp < this.ambientTemp) {
      this.currentTemp = this.ambientTemp;
    }
    
    // Track history for prediction
    this.history.push(this.currentTemp);
    if (this.history.length > 20) this.history.shift();
    
    return this.currentTemp;
  }

  predictTemperature() {
    if (this.history.length < 2) return this.currentTemp;
    
    // Calculate simple slope (dT/dt) based on last 5 ticks if available
    const recent = this.history.slice(-5);
    const dT = recent[recent.length - 1] - recent[0];
    const dt = recent.length - 1;
    const tempSlope = dt > 0 ? dT / dt : 0;
    
    // Forecast future temperature
    return this.currentTemp + (tempSlope * this.predictionWindow);
  }

  checkEmergency(warningThreshold, criticalThreshold) {
    const predictedTemp = this.predictTemperature();
    
    let riskLevel = 'Low';
    if (predictedTemp >= warningThreshold) riskLevel = 'Medium';
    if (predictedTemp >= criticalThreshold || this.currentTemp >= criticalThreshold) riskLevel = 'High';

    return {
      isWarning: predictedTemp >= warningThreshold,
      isCritical: this.currentTemp >= criticalThreshold, // Immediate cutoff if actually burning
      riskLevel,
      predictedTemp
    };
  }
}
