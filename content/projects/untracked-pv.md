---
title: The Cost of Untracked Solar PV Operation in Ghana
order: 4
status: Completed
role: Author
period: '2026'
short: A simulation study of the energy a solar panel loses when its converter runs at a fixed duty cycle instead of tracking the maximum power point.
tools:
  - MATLAB
  - Simulink
cover: /assets/img/aurcposterreallife.jpg
cover_alt: The research poster on an easel at the Ashesi Undergraduate Research Conference
cover_fit: cover
note: 'Full title: “Quantifying the Cost of Untracked Solar PV Operation: A Simulation-Based Case for Active MPPT in Ghana.” Supervisor: Dr. Richard Akparibo.'
links: []
figures:
  - file: /assets/img/aurcposterreallife.jpg
    alt: The research poster titled Quantifying the Cost of Untracked Solar PV Operation, on an easel
    caption: '**Fig. 1** The poster at the Ashesi Undergraduate Research Conference 2026.'
    size: narrow
    frame: photo
---
## The question

Many small solar installations in Ghana run their converters at a fixed duty cycle chosen for standard test conditions. Real irradiance varies through the day, so the panel drifts away from its maximum power point. How much power does it consistently lose?

## Method

I connected a Simulink model of a 100 W panel to a SEPIC DC-DC converter and a resistive load, with the converter's duty cycle fixed at the value that gives the maximum power point at standard test conditions. I then stepped irradiance down to levels representative of Ghanaian operating conditions and compared the fixed-duty operating point with the true maximum power available at each level.

## Outcome

The study argues for active MPPT in Ghanaian installations. I presented it as a poster at the Ashesi Undergraduate Research Conference 2026, an internal university conference.
