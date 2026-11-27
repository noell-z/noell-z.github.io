---
title: Extremum-Seeking Control for ABS and Traction
order: 5
status: Completed
role: Course project
period: April 2026
short: Extremum-seeking control on a Pacejka tyre bicycle model, finding the wheel slip that gives the most grip under braking and acceleration.
tools:
  - MATLAB
  - Simulink
  - Pacejka tyre model
cover: /assets/img/escSimulink.png
cover_alt: Simulink diagram of the extremum-seeking controller with high-pass and low-pass filters, integrator and throttle saturation
cover_fit: contain
note: Advanced Control Systems course project, Ashesi University.
links: []
figures:
  - file: /assets/img/escSimulink.png
    alt: 'Simulink diagram of the ESC loop: cost calculation, high-pass filter, demodulation, low-pass filter, integrator and saturated throttle output'
    caption: '**Fig. 1** The ESC loop in Simulink.'
    size: full
    frame: pad
  - file: /assets/img/escResults.png
    alt: Tables of final velocity and distance for front-, all- and rear-wheel drive under plain acceleration and acceleration with 5 degrees of steering
    caption: '**Fig. 2** Acceleration results by drive mode.'
    size: full
    frame: pad
  - file: /assets/video/escTyreTractionvid.mp4
    alt: Simulation video of tyre traction under the controller
    caption: '**Fig. 3** Tyre traction in simulation.'
    size: half
    frame: plain
  - file: /assets/video/escAWDvid.mp4
    alt: Simulation video of the all-wheel-drive scenario
    caption: '**Fig. 4** All-wheel-drive scenario.'
    size: half
    frame: plain
---
## What it is

Tyre grip peaks at a particular wheel slip, and that peak moves with the road surface. Extremum-seeking control (ESC) finds the peak on its own by perturbing the input and following the gradient of a cost signal, without a model of the surface. I applied it to anti-lock braking (ABS) and traction control on a bicycle vehicle model with Pacejka tyre forces.

## What I did

- Built the vehicle and tyre model, and the ESC loop, in MATLAB and Simulink.
- Ran four scenarios covering hard braking and acceleration, with and without steering input.
- Compared front-, rear- and all-wheel drive.

## Result

The controller converged to the optimal wheel slip under varying surface conditions. All-wheel drive outperformed front- and rear-wheel drive, with the clearest margin under combined acceleration and steering.
