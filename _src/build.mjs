// Builds the site from the files in content/ into dist/.
// Edit text in content/ (by hand or through Pages CMS), then run:  npm run build
// On GitHub, every push runs this automatically and publishes dist/.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import matter from 'gray-matter';
import { marked } from 'marked';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'dist');
const C = (f) => yaml.load(readFileSync(join(ROOT, 'content', f), 'utf8')) || {};

const SITE = C('site.yml');
const HOME = C('home.yml');
const ABOUT = C('about.yml');
const RESEARCH = C('research.yml');
const EXPERIENCE = C('experience.yml');
const PAGES = C('pages.yml');
const PROJECTS = readdirSync(join(ROOT, 'content/projects'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const { data, content } = matter(readFileSync(join(ROOT, 'content/projects', f), 'utf8'));
    return { slug: f.replace(/\.md$/, ''), ...data, body: content };
  })
  .filter((p) => !p.hidden)
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
const BY_SLUG = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));

// ---------------------------------------------------------------- helpers
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = (x) => (Array.isArray(x) ? x : []);
// Site paths in content start with "/" (e.g. /assets/img/a.png); make them relative to the page.
const url = (r, p = '') => (typeof p === 'string' && p.startsWith('/') && !p.startsWith('//') ? r + p.slice(1) : p);
const fixLinks = (r, html) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${r}`);
const isExternal = (u) => /^https?:\/\//.test(u);
const md = (r, s = '') => fixLinks(r, marked.parse(String(s || '')));
const mdi = (r, s = '') => fixLinks(r, marked.parseInline(String(s || '')));
const tag = (s) => `<span class="tag${/ongoing|published/i.test(s) ? ' on' : ''}">${esc(s)}</span>`;
const slugify = (s) => String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const isVideo = (f = '') => ['.mp4', '.webm', '.mov', '.m4v'].includes(extname(f).toLowerCase());

const img = (r, src, alt, cls = '') => `<img src="${url(r, src)}" alt="${esc(alt)}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`;
// Videos play muted on a loop by themselves; js/site.js starts them and respects reduced motion.
const media = (r, f) => isVideo(f.file)
  ? `<video src="${url(r, f.file)}" autoplay muted loop playsinline preload="auto" aria-label="${esc(f.alt)}"></video>`
  : img(r, f.file, f.alt);
const frameClass = (frame) => ({ pad: 'pad', photo: 'photo', contain: 'contain' }[frame] || '');
const figure = (r, f) => `<figure><div class="fig ${frameClass(f.frame)}">${media(r, f)}</div>${f.caption ? `<figcaption>${mdi(r, f.caption)}</figcaption>` : ''}</figure>`;

// Groups figures: consecutive "half" items sit in pairs, "third" items in threes.
function figures(r, items) {
  const out = []; const all = list(items);
  for (let i = 0; i < all.length;) {
    const f = all[i]; const size = f.size || 'full';
    if (size === 'half' || size === 'third') {
      const n = size === 'half' ? 2 : 3; const group = [];
      while (i < all.length && (all[i].size || 'full') === size && group.length < n) group.push(all[i++]);
      out.push(`<div class="wide ${size === 'half' ? 'pair' : 'trio'}">${group.map((g) => figure(r, g)).join('')}</div>`);
    } else {
      out.push(`<div class="wide"${size === 'narrow' ? ' style="max-width:var(--read)"' : ''}>${figure(r, f)}</div>`);
      i++;
    }
  }
  return out.join('\n');
}

const ICON_DL = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M2.5 13.5h11"/></svg>';
const ICON_GH = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
const ICON_OUT = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h7v7M13 3 4 12"/></svg>';
const linkButton = (r, l) => {
  const u = url(r, l.url);
  if (/github\.com/.test(l.url)) return `<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${ICON_GH} ${esc(l.label)}</a>`;
  if (isExternal(l.url) || /\.pdf$/i.test(l.url)) return `<a class="btn ghost" href="${u}" target="_blank" rel="noopener">${ICON_OUT} ${esc(l.label)}</a>`;
  return `<a class="btn ghost" href="${u}" download>${ICON_DL} ${esc(l.label)}</a>`;
};

function entry(r, e) {
  const title = e.link ? `<a href="${url(r, e.link)}">${esc(e.title)}</a>` : esc(e.title);
  return `<div class="entry"><div class="when">${esc(e.when)}</div><div>
      <h3>${title}</h3>${e.org ? `<p class="org">${esc(e.org)}</p>` : ''}
      ${e.text ? `<p class="muted" style="margin:0">${mdi(r, e.text)}</p>` : ''}
      ${list(e.points).length ? `<ul>${list(e.points).map((p) => `<li>${mdi(r, p)}</li>`).join('')}</ul>` : ''}
    </div></div>`;
}
const pageHead = (title, dek) => `<section class="wrap page-head">
  <h1>${esc(title)}</h1>
  ${dek ? `<p class="dek">${esc(dek)}</p>` : ''}
  <hr class="rule">
</section>`;

// ---------------------------------------------------------------- layout
const NAV = [
  ['index.html', 'Home'], ['about.html', 'About'], ['research.html', 'Research'],
  ['projects/index.html', 'Projects'], ['experience.html', 'Experience'], ['cv.html', 'CV'], ['contact.html', 'Contact'],
];
let count = 0;
function page({ path, title, description, body, home = false }) {
  const depth = path.split('/').length - 1;
  const r = depth ? '../'.repeat(depth) : '';
  const navHtml = NAV.map(([href, label]) => {
    const cur = href === path || (href === 'projects/index.html' && path.startsWith('projects/'));
    return `<li><a href="${r}${href}"${cur ? ' aria-current="page"' : ''}>${label}</a></li>`;
  }).join('');
  const fullTitle = home ? `${SITE.name} | ${SITE.title_suffix}` : `${title} | ${SITE.name}`;
  const desc = esc(description || SITE.description);
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${desc}">
<meta name="keywords" content="${esc(SITE.keywords)}">
<meta name="author" content="${esc(SITE.name)}">
<meta name="theme-color" content="#f2ede3">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${url(r, SITE.share_image)}">
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;0,9..144,800;1,9..144,400&family=IBM+Plex+Sans+Condensed:wght@500;600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="wrap">
  <div class="dateline"><span>${esc(SITE.dateline_left)}</span><span>${esc(SITE.dateline_middle)}</span><span>${esc(SITE.dateline_right)}</span></div>
  <div class="bar">
    ${home ? `<span class="brand" aria-hidden="true">${esc(SITE.short_name)}</span>` : `<a class="brand" href="${r}index.html">${esc(SITE.short_name)}</a>`}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="nav" id="site-nav" aria-label="Main"><ul>${navHtml}</ul></nav>
  </div>
</header>
<main id="main">
${body(r)}
</main>
<footer class="foot">
  <div class="wrap">
    <span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span>
    <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
  </div>
  ${SITE.under_construction ? '<p class="wrap wip">[site under construction]</p>' : ''}
</footer>
<script src="${r}js/site.js" defer></script>
</body>
</html>
`;
  const out = join(OUT, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  count++;
}

// ---------------------------------------------------------------- build
// fs.cpSync crashes Node 24 on Windows paths with non-ASCII characters, so copy file by file.
function copyDir(from, to) {
  mkdirSync(to, { recursive: true });
  for (const e of readdirSync(from, { withFileTypes: true })) {
    if (e.isDirectory()) copyDir(join(from, e.name), join(to, e.name));
    else copyFileSync(join(from, e.name), join(to, e.name));
  }
}
if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const d of ['assets', 'css', 'js']) copyDir(join(ROOT, d), join(OUT, d));
writeFileSync(join(OUT, '.nojekyll'), '');
mkdirSync(join(OUT, 'assets/img'), { recursive: true });
writeFileSync(join(OUT, 'assets/img/favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="6" fill="#1b1916"/><text x="32" y="45" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="34" fill="#f2ede3">KT</text></svg>`);

// Home
page({ path: 'index.html', home: true, body: (r) => {
  const feats = list(HOME.featured).filter((f) => BY_SLUG[f.project]);
  const story = (f, lead) => {
    const p = BY_SLUG[f.project];
    return `<a class="story${lead ? ' lead-story' : ' sm'}" href="${r}projects/${p.slug}.html">
      <div class="fig zoom${lead ? ' pad' : ''}">${f.image ? img(r, f.image, f.image_alt) : ''}</div>
      <h3>${esc(p.title)}</h3>
      <p>${mdi(r, f.text || p.short)}</p>
      <div class="tags">${tag(p.status)}${lead ? list(p.tools).slice(0, 2).map((t) => `<span class="tag">${esc(t)}</span>`).join('') : ''}</div>
    </a>`;
  };
  const [lead, ...rest] = feats;
  return `
<section class="wrap front" aria-labelledby="name">
  <h1 id="name"><span class="name-in">${esc(SITE.name).replace(/ (\S+)$/, '<br>$1')}</span></h1>
  <p class="sub">${esc(HOME.tagline)}</p>
  <hr class="front-rule">
</section>
<section class="wrap section" style="padding-top:40px" aria-label="Introduction">
  <div class="cols">
    <div>
      <p class="lead dropcap">${mdi(r, HOME.intro)}</p>
      <div class="links">${list(HOME.links).map((l) => `<a href="${url(r, l.url)}"${isExternal(l.url) ? ' rel="noopener"' : ''}>${esc(l.label)}</a>`).join('')}</div>
      ${list(HOME.currently).length ? `<h2 id="now-h" class="now-h">Currently</h2>
      <ul class="now" aria-labelledby="now-h">${list(HOME.currently).map((c) => `<li><span class="meta">${esc(c.label)}</span><p>${mdi(r, c.text)}</p></li>`).join('')}</ul>` : ''}
    </div>
    <aside class="side"><div class="portrait">${img(r, HOME.portrait, HOME.portrait_alt)}</div></aside>
  </div>
</section>
${lead ? `<section class="wrap section" aria-labelledby="work-h">
  <div class="sec-h"><h2 id="work-h">${esc(HOME.featured_heading || 'Featured work')}</h2><a class="aside" href="${r}projects/index.html">All projects</a></div>
  <div class="stories">
    ${story(lead, true)}
    <div class="stack">${rest.map((f) => story(f, false)).join('')}</div>
  </div>
</section>` : ''}`;
}});

// About
page({ path: 'about.html', title: ABOUT.heading, description: `About ${SITE.name}: background, education and skills.`, body: (r) => `
${pageHead(ABOUT.heading)}
<section class="wrap section" style="padding-top:36px" aria-label="Biography">
  <div class="cols">
    <div class="read bio">${md(r, ABOUT.bio)}</div>
    <aside class="side">
      <div class="portrait">${img(r, ABOUT.portrait, ABOUT.portrait_alt)}</div>
      <dl class="facts" style="grid-template-columns:1fr;border:0;margin-top:18px">
        ${list(ABOUT.facts).map((f) => `<div style="padding:10px 0;border:0;border-bottom:1px solid var(--rule)"><dt>${esc(f.label)}</dt><dd>${mdi(r, f.value)}</dd></div>`).join('')}
      </dl>
    </aside>
  </div>
</section>
<section class="wrap section" aria-labelledby="edu-h">
  <div class="sec-h"><h2 id="edu-h">${esc(ABOUT.education_heading)}</h2></div>
  <div class="entries">${list(ABOUT.education).map((e) => entry(r, e)).join('')}</div>
</section>
<section class="wrap section" aria-labelledby="skills-h">
  <div class="sec-h"><h2 id="skills-h">${esc(ABOUT.skills_heading)}</h2>${ABOUT.skills_aside ? `<span class="aside">${esc(ABOUT.skills_aside)}</span>` : ''}</div>
  <dl class="skills">
    ${list(ABOUT.skills).map((s) => `<dt>${esc(s.label)}</dt><dd>${mdi(r, s.text)} ${list(s.links).map((l) => `<a class="see" href="${url(r, l.url)}">${esc(l.label)}</a>`).join(' ')}</dd>`).join('\n    ')}
  </dl>
  ${ABOUT.offpitch ? `<aside class="offpitch" aria-label="${esc(ABOUT.offpitch_label)}">
    <span class="meta">${esc(ABOUT.offpitch_label)}</span>
    <p>${mdi(r, ABOUT.offpitch).replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"')}</p>
  </aside>` : ''}
</section>`});

// Research
page({ path: 'research.html', title: RESEARCH.heading, description: `Research interests of ${SITE.name}.`, body: (r) => `
${pageHead(RESEARCH.heading, RESEARCH.dek)}
<section class="wrap section" style="padding-top:36px" aria-label="Research statement">
  <div class="read bio">${md(r, RESEARCH.statement)}</div>
</section>
<section class="wrap section" aria-labelledby="topics-h">
  <div class="sec-h"><h2 id="topics-h">${esc(RESEARCH.topics_heading)}</h2></div>
  <ul class="topics">${list(RESEARCH.topics).map((t) => `<li>${esc(t.name)} <span>${mdi(r, t.note)}</span></li>`).join('')}</ul>
</section>
<section class="wrap section" aria-labelledby="cur-h">
  <div class="sec-h"><h2 id="cur-h">${esc(RESEARCH.current_heading)}</h2>${RESEARCH.current_aside ? `<span class="aside">${esc(RESEARCH.current_aside)}</span>` : ''}</div>
  <div class="entries">${list(RESEARCH.current).map((e) => entry(r, e)).join('')}</div>
</section>`});

// Projects index
page({ path: 'projects/index.html', title: PAGES.projects_heading, description: `Projects by ${SITE.name}.`, body: (r) => `
${pageHead(PAGES.projects_heading, PAGES.projects_dek)}
<section class="wrap section" style="padding-top:36px" aria-label="Project list">
  <div class="grid">
  ${PROJECTS.map((p) => `
    <a class="card" href="${r}projects/${p.slug}.html">
      ${p.cover ? `<div class="fig zoom ${p.cover_fit === 'contain' ? 'contain' : ''}">${img(r, p.cover, p.cover_alt)}</div>` : `<div class="noimg" aria-hidden="true"><b>${esc(p.badge_big || p.title)}</b><span>${esc(p.badge_small || '')}</span></div>`}
      <div class="row">${tag(p.status)}<span class="meta">${esc(p.role)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${mdi(r, p.short)}</p>
      <div class="tags">${list(p.tools).map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
    </a>`).join('')}
  </div>
</section>`});

// Project pages
PROJECTS.forEach((p, i) => {
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  page({ path: `projects/${p.slug}.html`, title: p.title, description: p.short, body: (r) => `
<article>
<section class="wrap page-head">
  <div class="tags" style="margin-bottom:16px">${tag(p.status)}</div>
  <h1>${esc(p.title)}</h1>
  <p class="dek">${mdi(r, p.short)}</p>
  <hr class="rule">
  <dl class="facts">
    <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
    <div><dt>When</dt><dd>${esc(p.period)}</dd></div>
    <div><dt>Status</dt><dd>${esc(p.status)}</dd></div>
    <div><dt>Tools</dt><dd>${esc(list(p.tools).join(', '))}</dd></div>
  </dl>
</section>
<section class="wrap">
  <div class="body">
    <div>
      ${md(r, p.body)}
      ${list(p.links).length ? `<div class="files">${list(p.links).map((l) => linkButton(r, l)).join('')}</div>` : ''}
      ${p.note ? `<p class="small muted" style="margin-top:14px">${mdi(r, p.note)}</p>` : ''}
    </div>
    <aside class="margin" aria-label="More">
      <div class="box"><h3>Other projects</h3><ul>${PROJECTS.filter((q) => q !== p).slice(0, 4).map((q) => `<li><a href="${r}projects/${q.slug}.html">${esc(q.title)}</a></li>`).join('')}</ul></div>
    </aside>
  </div>
  ${figures(r, p.figures)}
  ${PROJECTS.length > 1 ? `<nav class="pager" aria-label="Project navigation">
    <a href="${r}projects/${prev.slug}.html"><span class="meta">Previous</span><b>${esc(prev.title)}</b></a>
    <a class="next" href="${r}projects/${next.slug}.html"><span class="meta">Next</span><b>${esc(next.title)}</b></a>
  </nav>` : ''}
</section>
</article>`});
});

// Experience
page({ path: 'experience.html', title: EXPERIENCE.heading, description: `Research, industry and service experience of ${SITE.name}.`, body: (r) => `
${pageHead(EXPERIENCE.heading, EXPERIENCE.dek)}
${list(EXPERIENCE.sections).map((s, i) => {
  const id = slugify(s.title);
  return `<section class="wrap section"${i === 0 ? ' style="padding-top:36px"' : ''} aria-labelledby="${id}-h" id="${id}">
  <div class="sec-h"><h2 id="${id}-h">${esc(s.title)}</h2></div>
  <div class="entries">${list(s.entries).map((e) => entry(r, e)).join('')}</div>
  ${list(s.gallery).length ? `<div class="strip">${list(s.gallery).map((g) => `<figure><div class="fig ${g.fit === 'contain' ? 'pad contain' : 'photo'}">${img(r, g.image, g.alt)}</div></figure>`).join('')}</div>` : ''}
  ${s.gallery_note ? `<p class="small muted" style="margin-top:10px">${mdi(r, s.gallery_note)}</p>` : ''}
</section>`;
}).join('\n')}`});

// CV: shown as page images, so there is no PDF to download.
page({ path: 'cv.html', title: 'CV', description: `Curriculum vitae of ${SITE.name}.`, body: (r) => `
${pageHead(PAGES.cv_heading, PAGES.cv_dek)}
<section class="wrap section" style="padding-top:32px" aria-label="CV pages">
  <div class="cv-pages">
    ${list(PAGES.cv_pages).map((f, i, a) => `<img class="cv-page" src="${url(r, f)}" alt="CV page ${i + 1} of ${a.length}" loading="${i ? 'lazy' : 'eager'}" draggable="false">`).join('\n    ')}
  </div>
</section>`});

// Contact
page({ path: 'contact.html', title: PAGES.contact_heading, description: `Contact ${SITE.name}.`, body: (r) => `
${pageHead(PAGES.contact_heading, PAGES.contact_dek)}
<section class="wrap section" style="padding-top:36px" aria-label="Contact details and form">
  <div class="cols">
    <div>
      <form class="form" id="contact-form" data-to="${esc(SITE.email)}" novalidate>
        <div><label for="f-name">Name</label><input id="f-name" name="name" type="text" autocomplete="name" aria-describedby="f-name-err"><p class="err" id="f-name-err" aria-live="polite"></p></div>
        <div><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" aria-describedby="f-email-err"><p class="err" id="f-email-err" aria-live="polite"></p></div>
        <div><label for="f-message">Message</label><textarea id="f-message" name="message" aria-describedby="f-message-err"></textarea><p class="err" id="f-message-err" aria-live="polite"></p></div>
        <div><button class="btn" type="submit">Send message</button></div>
        <p class="note" id="form-status" aria-live="polite">Sending opens your mail app with the message filled in.</p>
      </form>
    </div>
    <aside class="side">
      <h2 style="font:600 12px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;margin:0 0 10px">Email</h2>
      <p><a class="big-mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></p>
      <h2 style="font:600 12px/1 var(--sans);letter-spacing:.08em;text-transform:uppercase;margin:28px 0 10px">Elsewhere</h2>
      <p><a href="${esc(SITE.linkedin)}" rel="noopener">LinkedIn</a><br><a href="${r}cv.html">CV</a></p>
      ${PAGES.contact_note ? `<p class="small muted" style="margin-top:24px">${mdi(r, PAGES.contact_note)}</p>` : ''}
    </aside>
  </div>
</section>`});

console.log(`Built ${count} pages into dist/.`);
