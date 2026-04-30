# 🖥️ CPU Scheduler Simulator

A real-time CPU scheduling algorithm simulator with thermal management and DVFS support.

🔗 **Live Demo:** https://cpu-scheduler-sim-iota.vercel.app/

---

## 📌 Project Overview
This project simulates how an operating system schedules CPU processes using
various scheduling algorithms. It also models real-world CPU behavior like
thermal throttling and Dynamic Voltage & Frequency Scaling (DVFS).

---

## 🧩 Modules

| Module | Description |
|--------|-------------|
| Scheduler Engine | Core algorithm logic (FCFS, SJF, RR, Priority) |
| Thermal & DVFS | Simulates CPU heat and frequency throttling |
| Dashboard UI | Gantt chart, metrics, system log, thermal map |

---

## ⚙️ Tech Stack

| Category | Tools |
|----------|-------|
| Frontend | React 19, Vite |
| State Management | Zustand |
| Data Visualization | Recharts |
| Animations | Framer Motion |
| Styling | Tailwind CSS |
| Version Control | GitHub |
| Deployment | Vercel |

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

---

## 📁 Project Structure
src/
├── engine/          # SchedulerEngine, ThermalManager, DVFSModule
├── features/        # Gantt, Metrics, SystemLog, ThermalMap, ControlPanel
├── components/ui/   # Reusable UI components (Badge, GlassCard, NeonButton)
├── pages/           # Dashboard and Documentation pages
└── store/           # Zustand simulation store
---

## 🧠 Supported Algorithms

- **FCFS** — First Come First Serve
- **SJF** — Shortest Job First
- **Round Robin** — Fixed time quantum rotation
- **Priority Scheduling** — Highest priority executes first

---

## 👨‍💻 CA2 — CSE-316 | CPU Scheduler Simulator Project