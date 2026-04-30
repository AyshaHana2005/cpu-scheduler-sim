# NEXUS SCHEDULER: Professor's Demonstration Guide

Welcome to the **Nexus CPU Scheduler Simulation Engine**. This tool is designed to demonstrate advanced Operating System concepts including scheduling algorithms, Dynamic Voltage and Frequency Scaling (DVFS), and thermal-aware workload management.

## 1. Core Scheduling Algorithms
The simulator implements four primary scheduling policies which can be toggled in real-time:

- **FCFS (First-Come, First-Served)**: Non-preemptive scheduling based strictly on arrival time. Demonstrates the "Convoy Effect" if a CPU-heavy task arrives first.
- **SJF (Shortest Job First - Preemptive)**: Also known as **SRTF** (Shortest Remaining Time First). The scheduler preempts the current task if a new task arrives with a shorter remaining time.
- **Round Robin (RR)**: Standard time-slicing. You can adjust the **Quantum** (1-10 ticks) to observe how it affects context switching frequency and task latency.
- **Hybrid (Priority + RR)**: A multi-level inspired approach where tasks with lower priority numbers (higher priority) are served first. If priorities are equal, the system falls back to Round Robin time-slicing.

## 2. Advanced Features (DVFS & Thermal)
This simulator goes beyond basic logic by modeling hardware constraints:

### DVFS (Dynamic Voltage and Frequency Scaling)
- When **Auto DVFS** is enabled, the system scales the CPU frequency (0.8GHz to 4.0GHz) based on queue length and task priority.
- **Power Consumption** is calculated using the formula $P \approx C \cdot V^2 \cdot f$, modeled here as $P = 2.0 + 0.8 \cdot f^{2.8}$.
- Higher frequencies speed up task execution but increase heat generation exponentially.

### Thermal Management
- The CPU has a simulated thermal model based on Newton's Law of Cooling.
- **Thermal Throttling**: If the core temperature exceeds **90°C**, the system triggers a "Thermal Emergency," forcing the CPU to its minimum frequency (0.8GHz) regardless of the workload, until the temperature stabilizes.

## 3. Recommended Demonstration Scenarios

### Scenario A: The Convoy Effect (FCFS)
1. Set algorithm to **FCFS**.
2. Inject a task with **Burst Time: 40** (P-Large).
3. Immediately after, inject 3 tasks with **Burst Time: 2** (P-Small 1, 2, 3).
4. Observe how the small tasks are stuck in the Ready Queue, significantly increasing their **Wait Time**.

### Scenario B: Priority Preemption (Hybrid)
1. Set algorithm to **Hybrid**.
2. Inject a task with **Priority 5** (Low Priority).
3. While it's running, inject a task with **Priority 1** (High Priority).
4. Observe the immediate context switch as the higher priority task preempts the lower one.

### Scenario C: Thermal Throttling
1. Enable **Auto DVFS**.
2. Inject 10+ CPU-heavy tasks simultaneously.
3. Observe the frequency spike to **4.0GHz** to handle the load.
4. Watch the **Thermal Map** turn red. When it hits 90°C, observe the frequency drop to **0.8GHz** and the "ALERT" in the system log.

## 4. Understanding the Metrics
- **Wait Time**: The total time a task spent in the Ready Queue (Turnaround - Service Time).
- **Turnaround Time**: Total time from arrival to termination.
- **Service Time**: Actual time (ticks) the task spent using the CPU.
- **Energy (Wh)**: Cumulative power consumed over the simulation duration.

---
*Created for OS Architecture Course - [Student Name/Date]*
