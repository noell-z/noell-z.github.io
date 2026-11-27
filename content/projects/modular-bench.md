---
title: Modular Open-Hardware Mechatronics Bench
order: 2
status: Ongoing
role: Electrical and electronics lead
period: 2026 to present
short: 'One shared base with four swappable attachments for teaching control: servo inertia load, Furuta pendulum, 2-DOF arm and wheeled inverted pendulum.'
tools:
  - SolidWorks
  - Embedded electronics
  - Servo control
cover: /assets/img/modularopenpendulum.jpeg
cover_alt: CAD render of the bench base with the Furuta pendulum attachment mounted
cover_fit: contain
note: ''
links: []
figures:
  - file: /assets/img/modularopenbase.jpeg
    alt: 'CAD render of the base platform: a two-level box with motor, drive board and mounting disc on top'
    caption: '**Fig. 1** Shared base platform.'
    size: third
    frame: contain
  - file: /assets/img/modularopenpendulum.jpeg
    alt: CAD render of the base with a rotating arm and hanging pendulum mounted on top
    caption: '**Fig. 2** Furuta pendulum attachment.'
    size: third
    frame: contain
  - file: /assets/img/modularopencart.jpeg
    alt: CAD render of a two-wheeled body with motor, gears and drive board
    caption: '**Fig. 3** Wheeled inverted pendulum attachment.'
    size: third
    frame: contain
---
## What it is

Control theory is usually taught on paper. This bench gives students hardware to practise it on. A single base platform holds the motor, drive and electronics, and four attachments mount on top of it: a servo inertia load, a Furuta pendulum, a 2-DOF planar arm and a wheeled inverted pendulum.

## What I am doing

- Specified the shared base and decomposed it into functions, so each attachment reuses the same power, sensing and drive.
- Designed attachment auto-identification: each attachment carries a resistor code that the base reads to know what is mounted.
- Leading the electrical and electronics design.

## Where it stands

The bench is in its design phase. A manuscript on the modular architecture is in preparation.
