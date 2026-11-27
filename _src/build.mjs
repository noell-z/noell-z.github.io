// Builds every page of the site from the content below.
// Edit text here, then run:  node _src/build.mjs   (from the portfolioWebsite folder)
import { writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = {
  name: 'Kaare Yirviel Tietaah',
  email: 'kaare.tietaah@alumni.ashesi.edu.gh',
  linkedin: 'https://linkedin.com/in/kaare-tietaah',
  desc: 'Research assistant at Ashesi University working on digital twins, educational mechatronics hardware, and PV energy systems in Ghana.',
  keywords: 'mechatronics, control systems, digital twin, hardware-in-the-loop, MPPT, SEPIC, Ashesi University, Ghana',
};

const NAV = [
  ['index.html', 'Home'], ['about.html', 'About'], ['research.html', 'Research'],
  ['projects/index.html', 'Projects'], ['experience.html', 'Experience'], ['cv.html', 'CV'], ['contact.html', 'Contact'],
];

const ICON_DL = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M2.5 13.5h11"/></svg>';
const ICON_GH = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
const CV_PAGES = readdirSync(join(ROOT, 'assets/cv')).filter((f) => /^cv-\d+\.png$/.test(f)).sort((a, b) => parseInt(a.slice(3)) - parseInt(b.slice(3)));

function page({ path, title, description, body, home = false }) {
  const depth = path.split('/').length - 1;
  const r = depth ? '../'.repeat(depth) : '';
  const navHtml = NAV.map(([href, label]) => {
    const cur = href === path || (href === 'projects/index.html' && path.startsWith('projects/'));
    return `<li><a href="${r}${href}"${cur ? ' aria-current="page"' : ''}>${label}</a></li>`;
  }).join('');
  const fullTitle = home ? `${SITE.name} | Mechatronics Researcher` : `${title} | ${SITE.name}`;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description || SITE.desc}">
<meta name="keywords" content="${SITE.keywords}">
<meta name="author" content="${SITE.name}">
<meta name="theme-color" content="#f2ede3">
<meta property="og:type" content="website">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description || SITE.desc}">
<meta property="og:image" content="${r}assets/img/profilePicture.jpg">
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;0,9..144,800;1,9..144,400&family=IBM+Plex+Sans+Condensed:wght@500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="wrap">
  <div class="dateline"><span>Accra, Ghana</span><span>Vol. 1 · 2026</span><span>Research &amp; Engineering</span></div>
  <div class="bar">
    ${home ? `<span class="brand" aria-hidden="true">K. Y. Tietaah</span>` : `<a class="brand" href="${r}index.html">K. Y. Tietaah</a>`}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="nav" id="site-nav" aria-label="Main"><ul>${navHtml}</ul></nav>
  </div>
</header>
<main id="main">
${body(r)}
</main>
<footer class="foot">
  <div class="wrap">
    <span>© 2026 ${SITE.name}</span>
    <a href="mailto:${SITE.email}">${SITE.email}</a>
  </div>
  <p class="wrap wip">[site under construction]</p>
</footer>
<script src="${r}js/site.js" defer></script>
</body>
</html>
`;
  const out = join(ROOT, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

const img = (r, file, alt, cls = '') => `<img src="${r}assets/img/${file}" alt="${alt}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`;
const fig = (r, file, alt, cap, cls = '') => `<figure><div class="fig ${cls}">${img(r, file, alt)}</div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
// Every video plays muted on a loop as soon as the page opens. Under reduced motion, site.js pauses it and shows controls.
const vid = (r, file, label, cap) => `<figure><div class="fig"><video src="${r}assets/video/${file}" autoplay muted loop playsinline preload="auto" aria-label="${label}"></video></div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
const tag = (s) => `<span class="tag${/ongoing|published/i.test(s) ? ' on' : ''}">${s}</span>`;

// ---------------------------------------------------------------- projects
const PROJECTS = [
  {
    slug: 'digital-twin', title: 'Digital Twin of a Hydraulic Test Bench',
    short: 'A simulation model of a hydraulic test bench, built toward hardware-in-the-loop control.',
    status: 'Ongoing', role: 'Lead developer, twin architecture', period: 'Summer 2026 to present',
    stack: ['MATLAB', 'Simulink', 'Simscape Fluids', 'Simcenter Amesim'],
    cover: ['hydraulicTwinSimscape.png', 'Simscape model of the hydraulic circuit used to cross-check the twin', 'contain'],
    body: (r) => `
<h2>What it is</h2>
<p>A digital twin is a model that behaves like a physical machine closely enough to stand in for it. This one models a hydraulic test bench in the Ashesi Engineering Department. The bench is still being built, so the twin lets students develop and test controllers against real hydrostatic dynamics before they have access to the hardware. Later it closes the loop with the bench itself through hardware-in-the-loop (HIL) control.</p>
<h2>What I did</h2>
<ul>
<li>Learned hydraulic system dynamics from scratch and wrote the equations symbolically.</li>
<li>Built a MATLAB object-oriented library of seventeen component classes, each carrying its own hydraulic-mechanical equations.</li>
<li>Integrated the library through a custom RK4 kernel, then moved it to a zero-order-hold form so it fits the planned HIL closure.</li>
<li>Added the power train, so the model drives a vehicle that can be controlled and put under traction load.</li>
<li>Kept the model simple enough for students to pick up and use.</li>
</ul>
<h2>How it was checked</h2>
<p>I cross-validated the library against Simscape Fluids and Simcenter Amesim, and matched hand calculations to within 0.06 bar across the operating range. Individual components were checked against their manufacturers' datasheet curves.</p>
<h2>Where it stands</h2>
<p>The twin is in its digital stage while the physical bench is built. A manuscript on the twin architecture and its educational framework is in preparation.</p>`,
    figures: (r) => `
<div class="wide">${fig(r, 'hydraulictwinpowertraindrivenvehicle.gif', 'Animated simulation of the twin driving a vehicle through its hydraulic power train', '<b>Fig. 1</b> The twin with its power train integrated, driving a vehicle in simulation.', 'pad')}</div>
<div class="wide pair">
${fig(r, 'hydraulicTwinSchematicExample.png', 'Circuit schematic: an engine drives a variable pump feeding a hydraulic motor between supply and return lines', '<b>Fig. 2</b> Example circuit: engine, variable pump and motor.', 'pad')}
${fig(r, 'hydraulicTwinSimscape.png', 'Simscape Fluids model of a pump and relief valve circuit with logged pressure and flow outputs', '<b>Fig. 3</b> Reference model in Simscape Fluids, used for cross-validation.', 'pad')}
</div>
<div class="wide">${fig(r, 'hydraulicTwinComponentValidation.png', 'Side-by-side plots comparing datasheet curves with simulated curves for a pressure relief valve and a variable displacement pump', '<b>Fig. 4</b> Component validation: datasheet curves (left) against the simulated components (right) for the pressure relief valve and the Bosch Rexroth A10VO variable displacement pump.', 'pad')}</div>`,
  },
  {
    slug: 'modular-bench', title: 'Modular Open-Hardware Mechatronics Bench',
    short: 'One shared base with four swappable attachments for teaching control: servo inertia load, Furuta pendulum, 2-DOF arm and wheeled inverted pendulum.',
    status: 'Ongoing', role: 'Electrical and electronics lead', period: '2026 to present',
    stack: ['SolidWorks', 'Embedded electronics', 'Servo control'],
    cover: ['modularopenpendulum.jpeg', 'CAD render of the bench base with the Furuta pendulum attachment mounted', 'contain'],
    body: (r) => `
<h2>What it is</h2>
<p>Control theory is usually taught on paper. This bench gives students hardware to practise it on. A single base platform holds the motor, drive and electronics, and four attachments mount on top of it: a servo inertia load, a Furuta pendulum, a 2-DOF planar arm and a wheeled inverted pendulum.</p>
<h2>What I am doing</h2>
<ul>
<li>Specified the shared base and decomposed it into functions, so each attachment reuses the same power, sensing and drive.</li>
<li>Designed attachment auto-identification: each attachment carries a resistor code that the base reads to know what is mounted.</li>
<li>Leading the electrical and electronics design.</li>
</ul>
<h2>Where it stands</h2>
<p>The bench is in its design phase. A manuscript on the modular architecture is in preparation.</p>`,
    figures: (r) => `
<div class="wide trio">
${fig(r, 'modularopenbase.jpeg', 'CAD render of the base platform: a two-level box with motor, drive board and mounting disc on top', '<b>Fig. 1</b> Shared base platform.', 'contain')}
${fig(r, 'modularopenpendulum.jpeg', 'CAD render of the base with a rotating arm and hanging pendulum mounted on top', '<b>Fig. 2</b> Furuta pendulum attachment.', 'contain')}
${fig(r, 'modularopencart.jpeg', 'CAD render of a two-wheeled body with motor, gears and drive board', '<b>Fig. 3</b> Wheeled inverted pendulum attachment.', 'contain')}
</div>`,
  },
  {
    slug: 'trace', title: 'TRACE: Real-Time PV Characterisation and MPPT',
    short: 'One SEPIC converter sweeps a solar panel’s I/V curve in real time and tracks its maximum power point, without disconnecting the load.',
    status: 'Published', role: 'First author', period: 'Sept 2025 to May 2026',
    stack: ['SEPIC converter', 'IGBT half-bridge', 'ESP32', 'Simulink real-time HIL'],
    cover: ['tracehrdwarelab.jpg', 'Lab bench with oscilloscope, power supplies, the converter board and a resistive load wired to a laptop'],
    body: (r) => `
<h2>The problem</h2>
<p>To check a solar panel's health you measure its I/V curve, and that normally means taking the panel off its load. Tracking its maximum power point is a separate job done by a separate stage. TRACE does both with the same hardware while the load stays connected.</p>
<h2>How it works</h2>
<p>A single SEPIC DC-DC converter is swept across its step-down and step-up duty-cycle regions, so it acts as a programmable input impedance. As the impedance moves, the panel walks along its curve, and the system reconstructs the full I/V curve on the same stage that performs maximum power point tracking (MPPT).</p>
<ul>
<li>Power stage: SEPIC converter driven by an IGBT half-bridge module and gate driver, controlled from a Simulink real-time HIL platform.</li>
<li>Sensing: an ESP32 with 100-sample averaging and auto-zero at startup. Stabilised sampling and calibration routines give repeatable I/V and P/V curves across test sessions.</li>
<li>Operator dashboard: live curves with historical overlays, curve comparison and data export, for trend analysis and maintenance decisions.</li>
</ul>
<h2>Outcome</h2>
<p>I presented the work at IEEE PES/IAS PowerAfrica 2026 in Nairobi on behalf of both authors, and took questions on scale, mass production and efficiency. The paper is forthcoming in the IEEE conference proceedings. A journal extension with hardware improvements and wider validation is in preparation.</p>
<p class="small muted">Co-author and capstone supervisor: Dr. Richard Akparibo. Final-year capstone, Ashesi University.</p>`,
    figures: (r) => `
<div class="wide">${fig(r, 'TRACEcontextDiagram.png', 'System diagram: solar panel feeds a SEPIC converter and resistive load; voltage, current and temperature sensing feed an ESP32 running the MPPT algorithm, which logs to a database and web dashboard', '<b>Fig. 1</b> System context: sensing, control, power stage and data path.', 'pad')}</div>
<div class="wide pair">
${fig(r, 'TRACEmodules.png', 'Module diagram with control and firmware at the centre, linked to power converter, sensing, filtering, protection and data logging modules', '<b>Fig. 2</b> The six modules around control and firmware.', 'pad')}
${fig(r, 'TRACESimulinkSetup.png', 'Simulink model with solar PV, SEPIC converter, MPPT block and measurement displays', '<b>Fig. 3</b> Simulink model used before the hardware build.', 'pad')}
</div>
<div class="wide pair">
${vid(r, 'TRACEMPPTwithout.mp4', 'Simulation clip of the system running without MPPT', '<b>Fig. 4a</b> Without MPPT.')}
${vid(r, 'TRACEMPPTwith.mp4', 'Simulation clip of the system running with MPPT', '<b>Fig. 4b</b> With MPPT.')}
</div>
<div class="wide pair">
${fig(r, 'tracehrdwarelab.jpg', 'The hardware setup on a lab bench with oscilloscope and power supplies', '<b>Fig. 5</b> Hardware under test in the lab.', 'photo')}
${fig(r, 'TRACEHrdwreSetup.png', 'Annotated photo of the test setup: PV panel, PE-RCP box, power supply, current sensor, gate resistors, SPM half-bridge and 40 ohm resistive load', '<b>Fig. 6</b> The setup labelled: PV panel, PE-RCP box, SPM half-bridge and 40 Ω resistive load.', 'photo')}
</div>
<div class="wide" style="max-width:var(--read)">${vid(r, 'TRACESimulinkResults.mp4', 'Screen recording of Simulink results', '<b>Fig. 7</b> Simulink results.')}</div>
<div class="wide">${fig(r, 'pesPresentation.jpg', 'Kaare presenting at IEEE PowerAfrica 2026, standing beside a screen showing the closing slide', '<b>Fig. 8</b> Presenting at IEEE PES/IAS PowerAfrica 2026, Nairobi.', 'photo')}</div>`,
  },
  {
    slug: 'untracked-pv', title: 'The Cost of Untracked Solar PV Operation in Ghana',
    short: 'A simulation study of the energy a solar panel loses when its converter runs at a fixed duty cycle instead of tracking the maximum power point.',
    status: 'Completed', role: 'Author', period: '2026',
    stack: ['MATLAB', 'Simulink'],
    cover: ['aurcposterreallife.jpg', 'The research poster on an easel at the Ashesi Undergraduate Research Conference'],
    body: (r) => `
<h2>The question</h2>
<p>Many small solar installations in Ghana run their converters at a fixed duty cycle chosen for standard test conditions. Real irradiance varies through the day, so the panel drifts away from its maximum power point. How much power does it consistently lose?</p>
<h2>Method</h2>
<p>I connected a Simulink model of a 100 W panel to a SEPIC DC-DC converter and a resistive load, with the converter's duty cycle fixed at the value that gives the maximum power point at standard test conditions. I then stepped irradiance down to levels representative of Ghanaian operating conditions and compared the fixed-duty operating point with the true maximum power available at each level.</p>
<h2>Outcome</h2>
<p>The study argues for active MPPT in Ghanaian installations. I presented it as a poster at the Ashesi Undergraduate Research Conference 2026, an internal university conference.</p>
<p class="small muted">Full title: “Quantifying the Cost of Untracked Solar PV Operation: A Simulation-Based Case for Active MPPT in Ghana.” Supervisor: Dr. Richard Akparibo.</p>`,
    figures: (r) => `<div class="wide" style="max-width:560px">${fig(r, 'aurcposterreallife.jpg', 'The research poster titled Quantifying the Cost of Untracked Solar PV Operation, on an easel', '<b>Fig. 1</b> The poster at the Ashesi Undergraduate Research Conference 2026.', 'photo')}</div>`,
  },
  {
    slug: 'extremum-seeking', title: 'Extremum-Seeking Control for ABS and Traction',
    short: 'Extremum-seeking control on a Pacejka tyre bicycle model, finding the wheel slip that gives the most grip under braking and acceleration.',
    status: 'Completed', role: 'Course project', period: 'April 2026',
    stack: ['MATLAB', 'Simulink', 'Pacejka tyre model'],
    cover: ['escSimulink.png', 'Simulink diagram of the extremum-seeking controller with high-pass and low-pass filters, integrator and throttle saturation', 'contain'],
    body: (r) => `
<h2>What it is</h2>
<p>Tyre grip peaks at a particular wheel slip, and that peak moves with the road surface. Extremum-seeking control (ESC) finds the peak on its own by perturbing the input and following the gradient of a cost signal, without a model of the surface. I applied it to anti-lock braking (ABS) and traction control on a bicycle vehicle model with Pacejka tyre forces.</p>
<h2>What I did</h2>
<ul>
<li>Built the vehicle and tyre model, and the ESC loop, in MATLAB and Simulink.</li>
<li>Ran four scenarios covering hard braking and acceleration, with and without steering input.</li>
<li>Compared front-, rear- and all-wheel drive.</li>
</ul>
<h2>Result</h2>
<p>The controller converged to the optimal wheel slip under varying surface conditions. All-wheel drive outperformed front- and rear-wheel drive, with the clearest margin under combined acceleration and steering.</p>
<p class="small muted">Advanced Control Systems course project, Ashesi University.</p>`,
    figures: (r) => `
<div class="wide">${fig(r, 'escSimulink.png', 'Simulink diagram of the ESC loop: cost calculation, high-pass filter, demodulation, low-pass filter, integrator and saturated throttle output', '<b>Fig. 1</b> The ESC loop in Simulink.', 'pad')}</div>
<div class="wide">${fig(r, 'escResults.png', 'Tables of final velocity and distance for front-, all- and rear-wheel drive under plain acceleration and acceleration with 5 degrees of steering', '<b>Fig. 2</b> Acceleration results by drive mode.', 'pad')}</div>
<div class="wide pair">
${vid(r, 'escTyreTractionvid.mp4', 'Simulation video of tyre traction under the controller', '<b>Fig. 3</b> Tyre traction in simulation.')}
${vid(r, 'escAWDvid.mp4', 'Simulation video of the all-wheel-drive scenario', '<b>Fig. 4</b> All-wheel-drive scenario.')}
</div>`,
  },
  {
    slug: 'embedded-systems', title: 'Remote-Controlled Rover and Smart Water Pump',
    short: 'Two embedded systems on ARM Cortex-M in C, configured at register level: a two-controller rover and a FreeRTOS tank-refill controller.',
    status: 'Completed', role: 'Team of two', period: 'Sept to Dec 2025',
    stack: ['STM32 (ARM Cortex-M)', 'C', 'FreeRTOS'],
    noimg: ['Cortex-M', 'Bare-metal C · FreeRTOS · UART'],
    body: (r) => `
<h2>Remote-controlled rover</h2>
<p>Two microcontrollers talk over UART. The remote has a keypad and LCD for commands and status. The rover drives forward, back, left and right, and holds a move until told otherwise. It lights a headlamp going forward, beeps in reverse, reports its state on its own display, and runs a self-test mode that steps through every feature. A heartbeat LED flashes a fixed pattern while the rover is powered.</p>
<p>I configured GPIO, timers, PWM, ADC, DMA, UART and I2C at register level, and used inline assembly where bit operations had to be exact.</p>
<h2>Smart water pump</h2>
<p>A water-level and controlled-refill system on an STM32F091 under FreeRTOS, with concurrent tasks for control, status updates, the LCD interface, keypad power modes and a buzzer health notifier.</p>
<ul>
<li>An ultrasonic sensor reads the tank level through a moving-average filter with outlier rejection and two-point calibration.</li>
<li>A potentiometer sets the target level. A PWM-driven DC pump slows as the tank approaches it.</li>
<li>High and low thresholds raise alarms. Live telemetry goes out over DMA-backed UART every 300 ms.</li>
<li>A watchdog is serviced only when every critical task checks in, so one stalled task resets the system.</li>
</ul>
<h2>Source code</h2>
<div class="files">
<a class="btn ghost" href="https://github.com/noell-z/stm32-robot-cart" target="_blank" rel="noopener">${ICON_GH} Rover and remote firmware on GitHub</a>
<a class="btn ghost" href="${r}assets/downloads/group16_code_files.zip" download>${ICON_DL} Water pump project (zip)</a>
</div>
<p class="small muted" style="margin-top:14px">Embedded Systems course, Ashesi University.</p>`,
    figures: () => '',
  },
];

// ---------------------------------------------------------------- pages
page({ path: 'index.html', home: true, body: (r) => {
  const [twin, bench, trace] = PROJECTS;
  return `
<section class="wrap front" aria-labelledby="name">
  <h1 id="name"><span class="name-in">Kaare Yirviel<br>Tietaah</span></h1>
  <p class="sub">Robotics · Mechatronics · Control systems</p>
  <hr class="front-rule">
</section>

<section class="wrap section" style="padding-top:40px" aria-label="Introduction">
  <div class="cols">
    <div>
      <p class="lead dropcap">Electrical and electronics engineer and research assistant at Ashesi University, working on digital twins, educational mechatronics hardware, robotics and power electronic technology for energy systems.</p>
      <div class="links">
        <a href="mailto:${SITE.email}">Email me</a>
        <a href="${SITE.linkedin}" rel="noopener">LinkedIn</a>
        <a href="${r}cv.html">Read my CV</a>
        <a href="${r}research.html">Research interests</a>
      </div>
      <h2 id="now-h" class="now-h">Currently</h2>
      <ul class="now" aria-labelledby="now-h">
        <li><span class="meta">Research</span><p>Building a hydraulic test bench <a href="${r}projects/digital-twin.html">digital twin</a> toward HIL control.</p></li>
        <li><span class="meta">Hardware</span><p>Designing a <a href="${r}projects/modular-bench.html">modular teaching bench</a> with four attachments.</p></li>
        <li><span class="meta">Teaching</span><p>Supporting Mechatronics and Introduction to Engineering.</p></li>
      </ul>
    </div>
    <aside class="side">
      <div class="portrait">${img(r, 'profilePicture.jpg', 'Portrait of Kaare Yirviel Tietaah')}</div>
    </aside>
  </div>
</section>

<section class="wrap section" aria-labelledby="work-h">
  <div class="sec-h"><h2 id="work-h">Featured work</h2><a class="aside" href="${r}projects/index.html">All projects</a></div>
  <div class="stories">
    <a class="story lead-story" href="${r}projects/${twin.slug}.html">
      <div class="fig pad zoom">${img(r, 'hydraulictwinpowertraindrivenvehicle.gif', 'Animated simulation of the hydraulic twin driving a vehicle')}</div>
      <h3>${twin.title}</h3>
      <p>${twin.short} Its seventeen component classes were cross-validated against Simscape Fluids and Amesim.</p>
      <div class="tags">${tag(twin.status)}<span class="tag">MATLAB</span><span class="tag">Simulink</span></div>
    </a>
    <div class="stack">
      <a class="story sm" href="${r}projects/${bench.slug}.html">
        <div class="fig zoom">${img(r, 'modularopenpendulum.jpeg', 'CAD render of the bench with the Furuta pendulum attachment')}</div>
        <h3>${bench.title}</h3>
        <p>A shared base with four attachments, for teaching control on real hardware.</p>
        <div class="tags">${tag(bench.status)}</div>
      </a>
      <a class="story sm" href="${r}projects/${trace.slug}.html">
        <div class="fig zoom">${img(r, 'tracehrdwarelab.jpg', 'TRACE hardware on a lab bench')}</div>
        <h3>${trace.title}</h3>
        <p>Presented at IEEE PES/IAS PowerAfrica 2026 in Nairobi.</p>
        <div class="tags">${tag(trace.status)}</div>
      </a>
    </div>
  </div>
</section>`;
}});

page({ path: 'about.html', title: 'About', description: 'About Kaare Yirviel Tietaah: background, education, honours and skills.', body: (r) => `
<section class="wrap page-head">
  <h1>About</h1>
  <hr class="rule">
</section>
<section class="wrap section" style="padding-top:36px" aria-label="Biography">
  <div class="cols">
    <div class="read">
      <p class="lead dropcap">I’m an electrical and electronics engineer from Ashesi University, and I’m currently serving my national service as a research assistant in the Ashesi Engineering Department.</p>
      <p>I work on mechatronic and multidisciplinary systems for problems on the African continent. I like both ends of that work: the early conversations where a problem is still being framed with other people, and the slow, detailed work of making the solution hold up.</p>
      <p>I think about robotics in two ways. Robots are machines that can help society, and trying to build intelligence the way nature did teaches us something about ourselves. I don’t think they replace people. What I care about is the relationship between people and machines, ideally one that makes the relationships between people better.</p>
    </div>
    <aside class="side">
      <div class="portrait">${img(r, 'profilePicture.jpg', 'Portrait of Kaare Yirviel Tietaah')}</div>
      <dl class="facts" style="grid-template-columns:1fr;border:0;margin-top:18px">
        <div style="padding:10px 0;border-bottom:1px solid var(--rule)"><dt>Based in</dt><dd>Accra, Ghana</dd></div>
        <div style="padding:10px 0;border:0;border-bottom:1px solid var(--rule)"><dt>Nationality</dt><dd>Ghanaian</dd></div>
        <div style="padding:10px 0;border:0;border-bottom:1px solid var(--rule)"><dt>Now</dt><dd>Research Assistant, Ashesi University, 2026 to 2027 national service</dd></div>
      </dl>
    </aside>
  </div>
</section>

<section class="wrap section" aria-labelledby="edu-h">
  <div class="sec-h"><h2 id="edu-h">Education</h2></div>
  <div class="entries">
    <div class="entry"><div class="when">2026</div><div>
      <h3>BSc Electrical and Electronics Engineering</h3><p class="org">Ashesi University, Berekuso, Ghana</p>
      <ul><li>Cum laude, First Class Honours.</li><li>Dean’s Honour List, 2024 to 2026.</li><li>Distinctions in Control Systems, Advanced Control Systems, Mechatronics, Embedded Systems and Capstone.</li><li>Relevant coursework: control systems, advanced control systems, mechatronics, embedded systems, power electronics, power systems analysis.</li></ul>
    </div></div>
  </div>
</section>

<section class="wrap section" aria-labelledby="skills-h">
  <div class="sec-h"><h2 id="skills-h">Skills</h2><span class="aside">Linked to the work that used them</span></div>
  <dl class="skills">
    <dt>Modelling and simulation</dt><dd>MATLAB, Simulink, Simscape Fluids, Simcenter Amesim, RK4 and ZOH discretisation, symbolic dynamics <a class="see" href="${r}projects/digital-twin.html">Digital twin</a></dd>
    <dt>Control</dt><dd>Extremum seeking, MPPT, computed torque, sliding mode, internal model control, HIL testing <a class="see" href="${r}projects/extremum-seeking.html">ESC</a> <a class="see" href="${r}projects/trace.html">TRACE</a></dd>
    <dt>Embedded and electronics</dt><dd>ARM Cortex-M in bare-metal C, ESP32, SEPIC converter design, IGBT switching, sensor interfacing and signal conditioning, motor drive control <a class="see" href="${r}projects/embedded-systems.html">Rover and pump</a> <a class="see" href="${r}projects/trace.html">TRACE</a></dd>
    <dt>CAD and electrical design</dt><dd>SolidWorks, Fusion 360, EPLAN, CutViewer Mill <a class="see" href="${r}projects/modular-bench.html">Bench</a> <a class="see" href="${r}experience.html#ibs">IBS</a></dd>
    <dt>Programming</dt><dd>C (register level), C++, MATLAB, Python</dd>
    <dt>Communication</dt><dd>Peer tutoring, mentoring, technical writing, conference presentation <a class="see" href="${r}experience.html#teaching">Teaching</a></dd>
  </dl>
  <aside class="offpitch" aria-label="Off the pitch">
    <span class="meta">Off the pitch</span>
    <p>Outside engineering I watch a lot of films and TV shows, and I co-host a <a href="https://open.spotify.com/show/6iD5cAboH3phczIHTZfHfH?si=1b9eceb233184f0a" target="_blank" rel="noopener">football podcast</a> on occasion.</p>
  </aside>
</section>`});

page({ path: 'research.html', title: 'Research', description: 'Research interests of Kaare Yirviel Tietaah: human-centred robotics, perception and sensing, control, digital twins and engineering education hardware.', body: (r) => `
<section class="wrap page-head">
  <h1>Research</h1>
  <p class="dek">Human-centred robotics, starting with how machines perceive the physical world.</p>
  <hr class="rule">
</section>
<section class="wrap section" style="padding-top:36px" aria-label="Research statement">
  <div class="read">
    <p class="lead dropcap">At the core of my goals is human-centred robotics research, with a current interest in robot perception, sensing and manipulation. I am motivated by robots that can work alongside people, and what makes that possible is their ability to interact intelligently with the physical world. That starts with how they perceive it. I want to explore how to do this efficiently, possibly through different manufacturing techniques, by drawing from nature and by combining technologies, so that their interactions with people are as safe and comfortable as possible.</p>
    <p>I also want to design solutions for the African continent, because many existing platforms are imported and were designed and trained for Western environments.</p>
    <p>Robotics suits me because it punishes shallow foundations. It only works when the mechanics, electronics, control and software are each done properly and integrated well. It is also a good teaching tool: it lets students practise ideas like control theory that they otherwise meet only on paper.</p>
  </div>
</section>
<section class="wrap section" aria-labelledby="topics-h">
  <div class="sec-h"><h2 id="topics-h">Topics</h2></div>
  <ul class="topics">
    <li>Mechatronics and robotics <span><a href="${r}projects/modular-bench.html">Modular bench</a></span></li>
    <li>Control systems <span><a href="${r}projects/extremum-seeking.html">Extremum seeking</a>, <a href="${r}projects/trace.html">MPPT</a></span></li>
    <li>Digital twins <span><a href="${r}projects/digital-twin.html">Hydraulic test bench</a></span></li>
    <li>Embedded and perception hardware <span><a href="${r}projects/embedded-systems.html">Rover and pump</a></span></li>
    <li>Photovoltaic and power electronics <span><a href="${r}projects/trace.html">TRACE</a>, <a href="${r}projects/untracked-pv.html">untracked PV study</a></span></li>
    <li>Engineering education hardware <span><a href="${r}projects/modular-bench.html">Modular bench</a>, <a href="${r}projects/digital-twin.html">twin as teaching platform</a></span></li>
    <li>Bio-inspired and embodied systems <span>A developing interest</span></li>
  </ul>
</section>
<section class="wrap section" aria-labelledby="cur-h">
  <div class="sec-h"><h2 id="cur-h">Current work</h2><span class="aside">Ashesi University, 2026 to 2027</span></div>
  <div class="entries">
    <div class="entry"><div class="when">Ongoing</div><div><h3><a href="${r}projects/digital-twin.html">Hydraulic test bench digital twin</a></h3><p class="muted" style="margin:0">Toward hardware-in-the-loop control. Manuscript in preparation.</p></div></div>
    <div class="entry"><div class="when">Ongoing</div><div><h3><a href="${r}projects/modular-bench.html">Modular open-hardware mechatronics bench</a></h3><p class="muted" style="margin:0">Four attachments on one base. Manuscript in preparation.</p></div></div>
    <div class="entry"><div class="when">Ongoing</div><div><h3><a href="${r}projects/trace.html">TRACE journal extension</a></h3><p class="muted" style="margin:0">Hardware improvements and wider validation, building on the PowerAfrica 2026 paper.</p></div></div>
  </div>
</section>`});

page({ path: 'projects/index.html', title: 'Projects', description: 'Projects by Kaare Yirviel Tietaah: digital twins, teaching hardware, PV power electronics, control and embedded systems.', body: (r) => `
<section class="wrap page-head">
  <h1>Projects</h1>
  <p class="dek">Research, coursework and service projects, newest first.</p>
  <hr class="rule">
</section>
<section class="wrap section" style="padding-top:36px" aria-label="Project list">
  <div class="grid">
  ${PROJECTS.map((p) => `
    <a class="card" href="${r}projects/${p.slug}.html">
      ${p.cover ? `<div class="fig zoom ${p.cover[2] || ''}">${img(r, p.cover[0], p.cover[1])}</div>` : `<div class="noimg" aria-hidden="true"><b>${p.noimg[0]}</b><span>${p.noimg[1]}</span></div>`}
      <div class="row">${tag(p.status)}<span class="meta">${p.role}</span></div>
      <h3>${p.title}</h3>
      <p>${p.short}</p>
      <div class="tags">${p.stack.map((s) => `<span class="tag">${s}</span>`).join('')}</div>
    </a>`).join('')}
  </div>
</section>`});

PROJECTS.forEach((p, i) => {
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  page({ path: `projects/${p.slug}.html`, title: p.title, description: p.short, body: (r) => `
<article>
<section class="wrap page-head">
  <div class="tags" style="margin-bottom:16px">${tag(p.status)}</div>
  <h1>${p.title}</h1>
  <p class="dek">${p.short}</p>
  <hr class="rule">
  <dl class="facts">
    <div><dt>Role</dt><dd>${p.role}</dd></div>
    <div><dt>When</dt><dd>${p.period}</dd></div>
    <div><dt>Status</dt><dd>${p.status}</dd></div>
    <div><dt>Tools</dt><dd>${p.stack.join(', ')}</dd></div>
  </dl>
</section>
<section class="wrap">
  <div class="body">
    <div>${p.body(r)}</div>
    <aside class="margin" aria-label="More">
      <div class="box"><h3>Other projects</h3><ul>${PROJECTS.filter((q) => q !== p).slice(0, 4).map((q) => `<li><a href="${r}projects/${q.slug}.html">${q.title}</a></li>`).join('')}</ul></div>
    </aside>
  </div>
  ${p.figures(r)}
  <nav class="pager" aria-label="Project navigation">
    <a href="${r}projects/${prev.slug}.html"><span class="meta">Previous</span><b>${prev.title}</b></a>
    <a class="next" href="${r}projects/${next.slug}.html"><span class="meta">Next</span><b>${next.title}</b></a>
  </nav>
</section>
</article>`});
});

page({ path: 'experience.html', title: 'Experience', description: 'Research, industry and service experience of Kaare Yirviel Tietaah.', body: (r) => `
<section class="wrap page-head">
  <h1>Experience</h1>
  <p class="dek">Research, industry and service.</p>
  <hr class="rule">
</section>
<section class="wrap section" style="padding-top:36px" aria-labelledby="res-h">
  <div class="sec-h"><h2 id="res-h">Research</h2></div>
  <div class="entries">
    <div class="entry"><div class="when">Jun 2026 to now</div><div>
      <h3>Research Assistant</h3><p class="org">Engineering Department, Ashesi University</p>
      <ul><li>Two research projects: the <a href="${r}projects/digital-twin.html">hydraulic test bench digital twin</a> and the <a href="${r}projects/modular-bench.html">modular open-hardware bench</a>.</li>
      <li>Extending <a href="${r}projects/trace.html">TRACE</a> toward a journal paper.</li>
      <li>Teaching support in Mechatronics and Introduction to Engineering.</li></ul>
    </div></div>
  </div>
</section>
<section class="wrap section" aria-labelledby="ind-h" id="ibs">
  <div class="sec-h"><h2 id="ind-h">Industry</h2></div>
  <div class="entries">
    <div class="entry"><div class="when">Jun to Aug 2025</div><div>
      <h3>Electrical Engineering Intern</h3><p class="org">Intelligent Building Solutions Ltd, Nungua, Ghana</p>
      <ul><li>Commissioned an HMX-SOS3K CNC busbar machine from first power-up to production, including electrical, mechanical and hydraulic checks.</li>
      <li>Wrote the machine’s user manual and standard operating procedures, and trained over 80% of staff in its safe operation.</li>
      <li>Designed and built a busbar system for a 1 kW solar installation in the factory’s hybrid setup: requirements, conductor sizing and clearances, fabrication and QA, delivered client-ready.</li>
      <li>Modelled panels, racks and control-room layouts in EPLAN and SolidWorks to check fit and clearance before building.</li></ul>
    </div></div>
  </div>
  <div class="strip">
    ${fig(r, 'IBSwork0.jpg', 'Interns and staff in hi-vis vests walking between factory buildings', '', 'photo')}
    ${fig(r, 'IBSwork2.jpg', 'Colleagues measuring and marking a panel plate on a workbench', '', 'photo')}
    ${fig(r, 'IBSwork0.5.jpg', 'Kaare crouching beside a row of rooftop solar panels with a tape measure', '', 'photo')}
    ${fig(r, 'IBSwork1.jpg', 'Drawing of a distribution board layout with breakers, surge arresters and changeover switch; client details redacted', '', 'pad contain')}
    ${fig(r, 'IBSwork3.jpg', 'Drawing of a three-phase busbar connection to a moulded-case breaker with dimensions; client details redacted', '', 'pad contain')}
    ${fig(r, 'IBSwork4.jpg', 'Installed copper busbars with colour-coded heat-shrink connected to a breaker in a panel', '', 'photo')}
  </div>
  <p class="small muted" style="margin-top:10px">On site at IBS, workshop layout, rooftop solar work, panel and busbar drawings (client details redacted), and an installed busbar connection.</p>
</section>
<section class="wrap section" aria-labelledby="svc-h">
  <div class="sec-h"><h2 id="svc-h">Leadership and service</h2></div>
  <div class="entries">
    <div class="entry"><div class="when">Sep 2024 to Jun 2025</div><div><h3>Career Peer Advisor</h3><p class="org">Career Services, Ashesi University</p><ul><li>Over 50 one-on-one CV and cover letter reviews for students and alumni.</li><li>Helped organise the career fair and departmental events.</li></ul></div></div>
    <div class="entry"><div class="when">Apr 2024 to Dec 2025</div><div><h3>Data Analyst</h3><p class="org">Ashesi Football and Basketball Associations</p><ul><li>Recorded match data for the men’s and women’s seasons, kept records for performance analysis and awards, and supplied league-wide data.</li><li>Encouraged participation by both boys and girls.</li></ul></div></div>
    <div class="entry"><div class="when">Service project</div><div><h3>Bicycle-powered classroom light</h3><p class="org">Berekuso Primary B school</p><p class="muted" style="margin:0">A pedal-driven generator for lighting during outages.</p></div></div>
  </div>
</section>
<section class="wrap section" aria-labelledby="teach-h" id="teaching">
  <div class="sec-h"><h2 id="teach-h">Teaching and mentoring</h2></div>
  <div class="entries">
    <div class="entry"><div class="when">2026 to 2027</div><div><h3>Teaching support</h3><p class="org">Ashesi University</p><ul><li>Mechatronics: lab facilitation and grading student presentations.</li><li>Introduction to Engineering: advising, grading and mentoring students.</li></ul></div></div>
    <div class="entry"><div class="when">Jan to Jun 2025</div><div><h3>Buddy Up Program volunteer</h3><p class="org">Ashesi University</p><p class="muted" style="margin:0">Mentored first-year students.</p></div></div>
    <div class="entry"><div class="when">Sep to Dec 2024</div><div><h3>CAD Peer Tutor</h3><p class="org">Ashesi University</p><p class="muted" style="margin:0">Taught SolidWorks and CutViewer Mill.</p></div></div>
    <div class="entry"><div class="when">First year</div><div><h3>Volunteer teaching</h3><p class="org">Berekuso high school</p><p class="muted" style="margin:0">Prepared students for the WASSCE while their teachers were largely absent. We handed the work to a new group when it became clear our arrangement was not sustainable. The experience shaped my interest in education reform.</p></div></div>
  </div>
</section>`});

// The CV is shown as page images rendered from the PDF (assets/cv/cv-1.png ...), so there is no PDF to download.
page({ path: 'cv.html', title: 'CV', description: 'Curriculum vitae of Kaare Yirviel Tietaah.', body: (r) => `
<section class="wrap page-head">
  <h1>Curriculum vitae</h1>
  <p class="dek">The full record of education, research, publications and experience.</p>
  <hr class="rule">
</section>
<section class="wrap section" style="padding-top:32px" aria-label="CV pages">
  <div class="cv-pages">
    ${CV_PAGES.map((f, i) => `<img class="cv-page" src="${r}assets/cv/${f}" alt="CV page ${i + 1} of ${CV_PAGES.length}" loading="${i ? 'lazy' : 'eager'}" draggable="false">`).join('\n    ')}
  </div>
</section>`});

page({ path: 'contact.html', title: 'Contact', description: 'Contact Kaare Yirviel Tietaah.', body: (r) => `
<section class="wrap page-head">
  <h1>Contact</h1>
  <p class="dek">For research collaboration or engineering roles.</p>
  <hr class="rule">
</section>
<section class="wrap section" style="padding-top:36px" aria-label="Contact details and form">
  <div class="cols">
    <div>
      <form class="form" id="contact-form" data-to="${SITE.email}" novalidate>
        <div><label for="f-name">Name</label><input id="f-name" name="name" type="text" autocomplete="name" aria-describedby="f-name-err"><p class="err" id="f-name-err" aria-live="polite"></p></div>
        <div><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" aria-describedby="f-email-err"><p class="err" id="f-email-err" aria-live="polite"></p></div>
        <div><label for="f-message">Message</label><textarea id="f-message" name="message" aria-describedby="f-message-err"></textarea><p class="err" id="f-message-err" aria-live="polite"></p></div>
        <div><button class="btn" type="submit">Send message</button></div>
        <p class="note" id="form-status" aria-live="polite">Sending opens your mail app with the message filled in.</p>
      </form>
    </div>
    <aside class="side">
      <h2 style="font:600 12px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;margin:0 0 10px">Email</h2>
      <p><a class="big-mail" href="mailto:${SITE.email}">${SITE.email}</a></p>
      <h2 style="font:600 12px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;margin:28px 0 10px">Elsewhere</h2>
      <p><a href="${SITE.linkedin}" rel="noopener">LinkedIn</a><br><a href="${r}cv.html">CV</a></p>
      <p class="small muted" style="margin-top:24px">Based in Accra, Ghana.</p>
    </aside>
  </div>
</section>`});

// favicon
writeFileSync(join(ROOT, 'assets/img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="6" fill="#1b1916"/><text x="32" y="45" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="34" fill="#f2ede3">KT</text></svg>`);
console.log('Built', 7 + PROJECTS.length, 'pages.');
