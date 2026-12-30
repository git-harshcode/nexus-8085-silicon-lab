# NEXUS-8085 // Micro Computer Architecture & Silicon Studio
### Course: 25ESCS04 — Computer Organization and Architecture
**Live Demo:** [https://git-harshcode.github.io/nexus-8085-silicon-lab/](https://git-harshcode.github.io/nexus-8085-silicon-lab/)  
**Student Lead:** Harsh (`25BTRBT018`)  
**Department:** Department of Computer Science & Engineering  
**Academic Year:** 2026–27 | III Semester  

![Deploy to GitHub Pages](https://github.com/git-harshcode/nexus-8085-silicon-lab/actions/workflows/deploy.yml/badge.svg)

---

## 🌟 Overview & Key Innovations

**NEXUS-8085** is a complete, interactive, hardware-accurate micro-architecture simulation and CAD engineering workstation designed for the experiential learning curriculum in Computer Organization and Architecture (Course Code: `25ESCS04`).

Unlike previous terminal/cyberpunk implementations, this project introduces a **Modern Aerospace / Silicon Studio Design**:
1. **Titanium Obsidian & Gold Silicon Aesthetic**: Deep slate substrate (`#070a12`), brushed titanium borders (`#1e293b`), and warm gold/copper PCB traces (`#f59e0b`) representing semiconductor IC metallization layers.
2. **Cleanroom Studio Light Mode**: Swiss engineering minimalism with crisp white quartz panels, high contrast slate typography, and gold micro-accents.
3. **Collapsible Studio Sidebar Dock**: Ergonomic 7-category left navigation dock with live LED indicators, task status badges, and 12/12 syllabus progress tracking.
4. **Precision Hardware Control Bar**:
   - Master Clock Generator: Selectable clock rates (`STEP`, `1 Hz`, `5 Hz`, `3.072 MHz` 8085 quartz crystal lock).
   - Manual `CLK PULSE` button with real-time strobe LED flash and synthesized hardware click audio.
   - Live core telemetry (VCC 5.01V, Die Temp, Bus State, Accumulated Cycles, Student Lead Attribution).
   - Instant Logic Analyzer Oscilloscope trigger (`F4` or `L`).
   - Quick Command Palette (`Ctrl + K`).
   - Synthetic Web Audio API engine (Crisp relay clicks, clock ticks, bus transfer chirps).
5. **Silicon Wafer PCB Canvas**: Interactive GPU-accelerated canvas background rendering gold/sapphire chamfered circuit traces and flowing logic data packets.
6. **Silicon POST Boot Sequence**: Animated power-on self-test verifying voltage rails, CPU register flushes, tri-state bus synchronizations, and clock generator lock-in.

---

## 🛠️ Complete 12-Task Syllabus Coverage

| Task | Title & Architectural Scope | Interactive Hardware Module |
|:---:|:---|:---|
| **01** | **Functional Units & Tri-Bus Interconnection** | Von Neumann vs Harvard comparison, tri-state bus driver contention sandbox (CPU vs RAM vs I/O), T1-T4 state machine stepper. |
| **02 & 03** | **Boolean Minimization & Universal Gates** | 4-variable interactive Karnaugh Map with real-time grouping loops, SOP/POS equation synthesis, canonical truth table, and universal NAND/NOR gate equivalencies. |
| **04** | **Priority Encoder & Demultiplexer** | 4-to-2 Priority Encoder with Valid output ($V$) and 1-to-4 Demultiplexer with address-steered routing and active truth table highlighting. |
| **05 & 06** | **Binary Data & Parity Integrity** | Multi-base converter (Pure Binary, Sign-Magnitude, 1's/2's Complement, BCD 8421, Excess-3, Gray Code) + Even/Odd Parity generator and single/double-bit noise error injector. |
| **07 - 10** | **RTL Common Bus & 4-Bit ALSU Core** | 8-Register tri-state common bus ($AR, PC, DR, AC, IR, TR$), Register Transfer Language (RTL) notation, and 16-function 4-bit ALSU with $CY, Z, S, V$ condition flags and analog meter. |
| **11** | **8085 Microprocessor Case Study** | CPU internal block diagram, multiplexed $AD_0-AD_7$ address/data bus, register pairs ($BC, DE, HL, SP, PC$), and interactive machine-cycle timing diagram ($M_1$ Opcode Fetch, Memory Read, Memory Write). |
| **IDE** | **8085 Assembly Studio & VM** | Full browser-based assembly IDE with syntax presets (Fibonacci, Multi-byte addition, Factorial, Array search), step execution, memory viewer, and register inspector. |
| **12** | **Integrated Mini Computer System** | Complete operational stored-program conceptual computer with Program Memory, Instruction Decoder, Register File, ALSU, and 7-segment hex output display. |
| **REPORT** | **Attainment Matrix & Lab Portfolio** | Student Lead Harsh attribution, CO/PO mapping (CO1-CO5, PO1-PO5), editable student credentials, and one-click DOCX lab report generator. |

---

## 🚀 Quickstart & Execution Guide

### 1. Web Application (Vite + React + Tailwind + TypeScript)
```bash
# Run local development server
npm run dev

# Build production bundle
npm run build

# Launch standalone Node.js production server
npm start
```
The server will be available at `http://localhost:3000` (or `http://localhost:5173` for dev).

### 2. Computational Verification Testbench (Python)
Run the automated verification suite to test all 12 tasks computationally with exact mathematical precision:
```bash
python mini_computer_simulation.py
```

### 3. Word Document Report Generation
Regenerate the academic laboratory report in Microsoft Word format (`.docx`) featuring Harsh and the research team:
```bash
python generate_docx_report.py
```
Output generated: `COA_Experiential_Learning_Report_25ESCS04.docx`

### 4. Digital Circuit Simulator (.dig & .circ)
All circuit schematics are included in this repository (install [HNeemann Digital](https://github.com/hneemann/Digital) and [Logisim](http://www.cburch.com/logisim/) locally to open them; third-party binaries `Digital/` and `logisim-2.7.1.jar` are excluded via `.gitignore`):
```bat
Launch_Digital.bat
```
Circuit schematics included:
- `Task1_System_Bus_Digital.dig`
- `Task2_Boolean_Digital.dig`
- `Task3_NAND_Only_Digital.dig`
- `Task3_NOR_Only_Digital.dig`
- `Task4_Demultiplexer_Digital.dig`
- `Task4_Priority_Encoder_Digital.dig`
- `Task6_Parity_Generator_Checker_Digital.dig`
- `Task7_Common_Bus_Digital.dig`
- `Task8_Arithmetic_Logic_Digital.dig`
- `Task10_4Bit_ALSU_Digital.dig`
- `Task12_Mini_Computer_Digital.dig`
- `mini_computer_circuits.circ` (Logisim)

---

## 👥 Student Attribution & Academic Details
- **Student Lead:** Harsh (`25BTRBT018`) — Lead Computer Architect & System Integration Lead
- **Course:** Computer Organization and Architecture (`25ESCS04`)
- **Institution:** Department of Computer Science & Engineering
- **Academic Year:** 2026–27 | III Semester
