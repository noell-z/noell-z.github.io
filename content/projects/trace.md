---
title: 'TRACE: Real-Time PV Characterisation and MPPT'
order: 3
status: Published
role: First author
period: Sept 2025 to May 2026
short: One SEPIC converter sweeps a solar panel’s I/V curve in real time and tracks its maximum power point, without disconnecting the load.
tools:
  - SEPIC converter
  - IGBT half-bridge
  - ESP32
  - Simulink real-time HIL
cover: /assets/img/tracehrdwarelab.jpg
cover_alt: Lab bench with oscilloscope, power supplies, the converter board and a resistive load wired to a laptop
cover_fit: cover
note: 'Paper © 2026 IEEE. The PDF is the authors’ accepted version, posted for personal use; the final version will be in IEEE Xplore. Co-author and capstone supervisor: Dr. Richard Akparibo. Final-year capstone, Ashesi University.'
links:
  - label: Read the paper (accepted version, PDF)
    url: /assets/papers/TRACE-PowerAfrica-2026.pdf
figures:
  - file: /assets/img/TRACEcontextDiagram.png
    alt: 'System diagram: solar panel feeds a SEPIC converter and resistive load; voltage, current and temperature sensing feed an ESP32 running the MPPT algorithm, which logs to a database and web dashboard'
    caption: '**Fig. 1** System context: sensing, control, power stage and data path.'
    size: full
    frame: pad
  - file: /assets/img/TRACEmodules.png
    alt: Module diagram with control and firmware at the centre, linked to power converter, sensing, filtering, protection and data logging modules
    caption: '**Fig. 2** The six modules around control and firmware.'
    size: half
    frame: pad
  - file: /assets/img/TRACESimulinkSetup.png
    alt: Simulink model with solar PV, SEPIC converter, MPPT block and measurement displays
    caption: '**Fig. 3** Simulink model used before the hardware build.'
    size: half
    frame: pad
  - file: /assets/video/TRACEMPPTwithout.mp4
    alt: Simulation clip of the system running without MPPT
    caption: '**Fig. 4a** Without MPPT.'
    size: half
    frame: plain
  - file: /assets/video/TRACEMPPTwith.mp4
    alt: Simulation clip of the system running with MPPT
    caption: '**Fig. 4b** With MPPT.'
    size: half
    frame: plain
  - file: /assets/img/tracehrdwarelab.jpg
    alt: The hardware setup on a lab bench with oscilloscope and power supplies
    caption: '**Fig. 5** Hardware under test in the lab.'
    size: half
    frame: photo
  - file: /assets/img/TRACEHrdwreSetup.png
    alt: Annotated photo of the test setup with PV panel, PE-RCP box, power supply, current sensor, gate resistors, SPM half-bridge and 40 ohm resistive load
    caption: '**Fig. 6** The setup labelled: PV panel, PE-RCP box, SPM half-bridge and 40 Ω resistive load.'
    size: half
    frame: photo
  - file: /assets/video/TRACESimulinkResults.mp4
    alt: Screen recording of Simulink results
    caption: '**Fig. 7** Simulink results.'
    size: narrow
    frame: plain
  - file: /assets/img/pesPresentation.jpg
    alt: Kaare presenting at IEEE PowerAfrica 2026, standing beside a screen showing the closing slide
    caption: '**Fig. 8** Presenting at IEEE PES/IAS PowerAfrica 2026, Nairobi.'
    size: full
    frame: photo
---
## The problem

To check a solar panel's health you measure its I/V curve, and that normally means taking the panel off its load. Tracking its maximum power point is a separate job done by a separate stage. TRACE does both with the same hardware while the load stays connected.

## How it works

A single SEPIC DC-DC converter is swept across its step-down and step-up duty-cycle regions, so it acts as a programmable input impedance. As the impedance moves, the panel walks along its curve, and the system reconstructs the full I/V curve on the same stage that performs maximum power point tracking (MPPT).

- Power stage: SEPIC converter driven by an IGBT half-bridge module and gate driver, controlled from a Simulink real-time HIL platform.
- Sensing: an ESP32 with 100-sample averaging and auto-zero at startup. Stabilised sampling and calibration routines give repeatable I/V and P/V curves across test sessions.
- Operator dashboard: live curves with historical overlays, curve comparison and data export, for trend analysis and maintenance decisions.

## Outcome

I presented the work at IEEE PES/IAS PowerAfrica 2026 in Nairobi on behalf of both authors, and took questions on scale, mass production and efficiency. The paper is forthcoming in the IEEE conference proceedings. A journal extension with hardware improvements and wider validation is in preparation.
