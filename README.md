# 🚀 Ares-1: Deep Space Mars Logistics Terminal

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Status](https://img.shields.io/badge/Status-Operational-success?style=for-the-badge)

A high-fidelity, autonomous logistics simulation engine designed for **Interplanetary Resource Management**. This system orchestrates and optimizes the movement of autonomous rovers across the Martian surface, calculating mission efficiency based on real-time environmental heuristics.

---

## 🌌 Overview

**Ares-1** is more than just a data logger; it's a full-stack engineering demonstration. It simulates a futuristic Mars colony where rovers transport critical resources (Oxygen, Water, Energy) between outposts. The system accounts for Martian weather hazards, resource depletion, and mission-critical incidents.

### 🧠 The Logic Engine
The simulation uses a custom-built **Heuristic Efficiency Algorithm**:
- **Weather Impact:** Sandstorms and Solar Flares dynamically reduce mission efficiency scores.
- **Resource Priority:** Critical resources like Oxygen are prioritized with an efficiency bonus.
- **Incident Handling:** Real-time reporting of "Sensor Malfunctions" or "Comms Blackouts" triggers system alerts.

---

## 🛠 Tech Stack & Architecture

- **Backend:** Node.js (Express.js) for high-concurrency telemetry streaming.
- **Database:** PostgreSQL 15 for persistent, relational logging of every mission.
- **Infrastructure:** Fully containerized with Docker & Docker Compose for "one-click" deployment.
- **Frontend:** A high-performance, Glassmorphism-inspired dashboard (Pure CSS/JS).

---

## 🚀 Quick Start

### Prerequisites
- Docker Desktop installed on your machine.

### Installation & Launch
1. **Clone the mission control:**
   ```bash
   git clone [https://github.com/codcreater1/Ares-1-Mars-Logistics.git](https://github.com/codcreater1/Ares-1-Mars-Logistics.git)
   cd Ares-1-Mars-Logistics

docker-compose up --build
Open the Terminal:
Access the dashboard at http://localhost:3000

📊 Dashboard Preview
Interface Highlights:

Neon-HUD Styling: Dark-mode optimized for low-light command center environments.

Live Telemetry: Auto-refreshing data stream from the Mars surface.

Efficiency Metrics: Real-time calculated health-score for the entire fleet.

📁 Project Structure
Plaintext
Ares-1-Mars-Logistics/
├── src/
│   ├── db.js          # PostgreSQL Connection & Schema Init
│   ├── simulator.js   # The Mars Logic & Heuristic Engine
│   └── index.js       # Express Server & Real-time UI
├── docker-compose.yml # Service Orchestration
├── Dockerfile         # Container Specification
└── README.md          # Mission Briefing
👨‍💻 Author
Murat Can Nergiz Computer Engineering Student & Full-Stack Developer 📍 Currently based in Poland.
## Test change for code review
