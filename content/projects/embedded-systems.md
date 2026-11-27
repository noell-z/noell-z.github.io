---
title: Remote-Controlled Rover and Smart Water Pump
order: 6
status: Completed
role: Team of two
period: Sept to Dec 2025
short: 'Two embedded systems on ARM Cortex-M in C, configured at register level: a two-controller rover and a FreeRTOS tank-refill controller.'
tools:
  - STM32 (ARM Cortex-M)
  - C
  - FreeRTOS
cover: ''
cover_alt: ''
cover_fit: cover
badge_big: Cortex-M
badge_small: Bare-metal C · FreeRTOS · UART
note: Embedded Systems course, Ashesi University.
links:
  - label: Rover and remote firmware on GitHub
    url: https://github.com/noell-z/stm32-robot-cart
  - label: Water pump project (zip)
    url: /assets/downloads/group16_code_files.zip
figures: []
---
## Remote-controlled rover

Two microcontrollers talk over UART. The remote has a keypad and LCD for commands and status. The rover drives forward, back, left and right, and holds a move until told otherwise. It lights a headlamp going forward, beeps in reverse, reports its state on its own display, and runs a self-test mode that steps through every feature. A heartbeat LED flashes a fixed pattern while the rover is powered.

I configured GPIO, timers, PWM, ADC, DMA, UART and I2C at register level, and used inline assembly where bit operations had to be exact.

## Smart water pump

A water-level and controlled-refill system on an STM32F091 under FreeRTOS, with concurrent tasks for control, status updates, the LCD interface, keypad power modes and a buzzer health notifier.

- An ultrasonic sensor reads the tank level through a moving-average filter with outlier rejection and two-point calibration.
- A potentiometer sets the target level. A PWM-driven DC pump slows as the tank approaches it.
- High and low thresholds raise alarms. Live telemetry goes out over DMA-backed UART every 300 ms.
- A watchdog is serviced only when every critical task checks in, so one stalled task resets the system.

## Source code
