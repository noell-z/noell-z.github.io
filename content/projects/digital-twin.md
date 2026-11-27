---
title: Digital Twin of a Hydraulic Test Bench
order: 1
status: Ongoing
role: Lead developer, twin architecture
period: Summer 2026 to present
short: A simulation model of a hydraulic test bench, built toward hardware-in-the-loop control.
tools:
  - MATLAB
  - Simulink
  - Simscape Fluids
  - Simcenter Amesim
cover: /assets/img/hydraulicTwinSimscape.png
cover_alt: Simscape model of the hydraulic circuit used to cross-check the twin
cover_fit: contain
note: ''
links: []
figures:
  - file: /assets/img/hydraulictwinpowertraindrivenvehicle.gif
    alt: Animated simulation of the twin driving a vehicle through its hydraulic power train
    caption: '**Fig. 1** The twin with its power train integrated, driving a vehicle in simulation.'
    size: full
    frame: pad
  - file: /assets/img/hydraulicTwinSchematicExample.png
    alt: 'Circuit schematic: an engine drives a variable pump feeding a hydraulic motor between supply and return lines'
    caption: '**Fig. 2** Example circuit: engine, variable pump and motor.'
    size: half
    frame: pad
  - file: /assets/img/hydraulicTwinSimscape.png
    alt: Simscape Fluids model of a pump and relief valve circuit with logged pressure and flow outputs
    caption: '**Fig. 3** Reference model in Simscape Fluids, used for cross-validation.'
    size: half
    frame: pad
  - file: /assets/img/hydraulicTwinComponentValidation.png
    alt: Side-by-side plots comparing datasheet curves with simulated curves for a pressure relief valve and a variable displacement pump
    caption: '**Fig. 4** Component validation: datasheet curves (left) against the simulated components (right) for the pressure relief valve and the Bosch Rexroth A10VO variable displacement pump.'
    size: full
    frame: pad
---
## What it is

A digital twin is a model that behaves like a physical machine closely enough to stand in for it. This one models a hydraulic test bench in the Ashesi Engineering Department. The bench is still being built, so the twin lets students develop and test controllers against real hydrostatic dynamics before they have access to the hardware. Later it closes the loop with the bench itself through hardware-in-the-loop (HIL) control.

## What I did

- Learned hydraulic system dynamics from scratch and wrote the equations symbolically.
- Built a MATLAB object-oriented library of seventeen component classes, each carrying its own hydraulic-mechanical equations.
- Integrated the library through a custom RK4 kernel, then moved it to a zero-order-hold form so it fits the planned HIL closure.
- Added the power train, so the model drives a vehicle that can be controlled and put under traction load.
- Kept the model simple enough for students to pick up and use.

## How it was checked

I cross-validated the library against Simscape Fluids and Simcenter Amesim, and matched hand calculations to within 0.06 bar across the operating range. Individual components were checked against their manufacturers' datasheet curves.

## Where it stands

The twin is in its digital stage while the physical bench is built. A manuscript on the twin architecture and its educational framework is in preparation.
