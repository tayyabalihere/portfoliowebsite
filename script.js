const content = window.portfolioContent;
const $ = (selector) => document.querySelector(selector);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const safeURL = (value) => {
  if (!value) return null;
  try { const url = new URL(value, location.href); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; }
};
document.querySelectorAll('[data-profile]').forEach((element) => { element.textContent = content.profile[element.dataset.profile] || 'To be provided'; });
document.title = `${content.profile.name} — Software Engineering Portfolio`;
$('#year').textContent = new Date().getFullYear();
const initials = content.profile.name === 'Your Name' ? 'YN' : content.profile.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('');
const initialsElement = $('.avatar-placeholder > span');
if (initialsElement) initialsElement.textContent = initials;

$('#skill-grid').innerHTML = content.skills.map((skill) => `<article class="skill-card"><span class="skill-icon" aria-hidden="true">${escapeHTML(skill.icon)}</span><h3>${escapeHTML(skill.title)}</h3><p>${escapeHTML(skill.text)}</p><ul class="skill-tags" aria-label="Proposed technologies">${(skill.tags || []).map((tag) => `<li>${escapeHTML(tag)}</li>`).join('')}</ul><span class="small-label">${escapeHTML(skill.label || 'FOCUS AREA')}</span></article>`).join('');
const artwork = {
  systems: '<div class="system-node node-a"></div><div class="system-node node-b"></div><div class="system-node node-c"></div><div class="system-center">{ }</div><span class="system-line line-a"></span><span class="system-line line-b"></span>',
  interface: '<div class="mock-window"><div class="mock-toolbar"><i></i><i></i><i></i></div><div class="mock-sidebar"></div><div class="mock-content"><div></div><div></div><div></div></div></div>',
  data: '<div class="data-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="data-line"></div>'
};
function renderProjects(filter = 'all') {
  const projects = content.projects.filter((project) => filter === 'all' || project.category === filter);
  $('#project-grid').innerHTML = projects.map((project) => `<article class="project-card">${project.image && safeURL(project.image) ? `<div class="project-art project-cover"><img src="${escapeHTML(safeURL(project.image))}" alt="${escapeHTML(project.imageAlt || project.title)}" loading="lazy"></div>` : `<div class="project-art art-${escapeHTML(project.art)}" aria-hidden="true">${artwork[project.art] || artwork.systems}<span class="art-disclaimer">ILLUSTRATIVE ARTWORK</span></div>`}<div class="project-body"><span class="small-label">${escapeHTML(project.label)}${project.image ? '' : ' · CONTENT PENDING'}</span><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.subtitle)}</p><div class="project-card-bottom"><span>${escapeHTML(project.status || 'Details to be added')}</span>${safeURL(project.github) ? `<a class="project-open" href="${escapeHTML(safeURL(project.github))}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHTML(project.title)} on GitHub">GitHub</a>` : ''}${safeURL(project.demo) ? `<a class="project-open" href="${escapeHTML(safeURL(project.demo))}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${escapeHTML(project.title)} live website">Live Website</a>` : ''}<button class="project-open" data-project="${escapeHTML(project.id)}" aria-label="View details for ${escapeHTML(project.title)}">View details</button></div></div></article>`).join('');
  $('#filter-status').textContent = `${projects.length} project ${projects.length === 1 ? 'space' : 'spaces'} shown.`;
}
renderProjects();
document.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach((item) => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  renderProjects(button.dataset.filter);
}));
$('#case-details').innerHTML = content.caseStudy.map(([title, text]) => `<div><h4>${escapeHTML(title)}</h4><p>${escapeHTML(text)}</p></div>`).join('');
$('#explore-grid').innerHTML = content.explore.map(([title, text, label, url, linkText]) => `<details><summary>${escapeHTML(title)}<span class="plus"></span></summary><div class="detail-content"><p>${escapeHTML(text)}</p><span class="small-label explore-status">${escapeHTML(label || 'FURTHER EXPLORATION')}</span>${safeURL(url) ? `<a class="explore-link" href="${escapeHTML(url.startsWith('#') ? url : safeURL(url))}"${url.startsWith('#') ? '' : ' target="_blank" rel="noopener noreferrer"'}>${escapeHTML(linkText || 'Learn more')}</a>` : ''}</div></details>`).join('');

let lastProjectButton;
$('#project-grid').addEventListener('click', (event) => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  const project = content.projects.find((item) => item.id === button.dataset.project);
  lastProjectButton = button;
  const links = [['GitHub repository', project.github], ['Live Website', project.demo]].map(([label, url]) => safeURL(url) ? `<a class="button secondary" href="${escapeHTML(safeURL(url))}" target="_blank" rel="noopener noreferrer">${label}</a>` : '').join('');
  const media = (project.screenshots || []).filter((item) => safeURL(item.src)).map((item) => `<figure class="project-media"><img src="${escapeHTML(safeURL(item.src))}" alt="${escapeHTML(item.caption || project.title)}"><figcaption>${escapeHTML(item.caption || '')}</figcaption></figure>`).join('');
  $('#dialog-content').innerHTML = `<p class="eyebrow">${escapeHTML(project.label)}</p><h2>${escapeHTML(project.title)}</h2>${project.description ? `<p class="project-tagline">${escapeHTML(project.tagline || '')}</p><p>${escapeHTML(project.description)}</p>` : '<p class="draft-note">Project content has not yet been provided. This is a reserved portfolio space.</p>'}<h3>Problem</h3><p>${escapeHTML(project.problem || 'The problem or need this project addresses will be added here.')}</p><h3>Solution</h3><p>${escapeHTML(project.solution || 'The approach, features, and implementation will be added here.')}</p><h3>Technology stack</h3><p>${escapeHTML(project.stack.length ? project.stack.join(' · ') : 'Technology details will be added after confirmation.')}</p><h3>Project media</h3>${media || '<p>Original screenshots and captions will be added with your project material.</p>'}<div class="button-row">${links}</div>`;
  $('#project-dialog').showModal();
});
$('.dialog-close').addEventListener('click', () => $('#project-dialog').close());
$('#project-dialog').addEventListener('click', (event) => { if (event.target === $('#project-dialog')) { const rect = event.target.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.target.close(); } });
$('#project-dialog').addEventListener('close', () => lastProjectButton?.focus());

let toastTimer;
function notify(message) { clearTimeout(toastTimer); $('#toast').textContent = message; $('#toast').hidden = false; toastTimer = setTimeout(() => { $('#toast').hidden = true; }, 5000); }
function openResume() { const url = safeURL(content.resume); if (url) window.open(url, '_blank', 'noopener,noreferrer'); else notify('Your CV PDF has not been provided yet. It will be connected when available.'); }
$('#hero-cv').addEventListener('click', openResume);
$('#nav-cv').addEventListener('click', openResume);
$('#resume-button').addEventListener('click', openResume);
if (content.resume) { $('#resume-button').textContent = 'View / download resume PDF'; $('.footer-resume-action').hidden = false; }
if (!safeURL(content.resume)) { $('#nav-cv').hidden = true; $('#hero-cv').hidden = true; }
const emailIsValid = typeof content.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.email);
if (emailIsValid) { $('#contact-button').textContent = 'Send an email'; $('.footer-contact-action').hidden = false; }
$('#contact-button').addEventListener('click', () => { if (emailIsValid) location.href = `mailto:${encodeURIComponent(content.email)}`; else notify('A professional email address will be added when you provide your contact details.'); });
$('#social-links').innerHTML = [['GitHub', content.github], ['LinkedIn', content.linkedin]].filter(([, url]) => safeURL(url)).map(([label, url]) => safeURL(url) ? `<a href="${escapeHTML(safeURL(url))}" target="_blank" rel="noopener noreferrer">${label}</a>` : `<span>${label} <small>· pending</small></span>`).join('');

const menuButton = $('.menu-toggle');
function closeMenu() { menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open menu'); $('#navigation').classList.remove('is-open'); }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); $('#navigation').classList.toggle('is-open', open); });
document.querySelectorAll('#navigation a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', (event) => { if (!event.target.closest('.site-header')) closeMenu(); });
matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
const sectionObserver = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) document.querySelectorAll('#navigation a').forEach((link) => { const active = link.hash === `#${entry.target.id}`; if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }); }); }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

// Fine-pointer hover previews; native click and keyboard interaction stay usable.
const hoverPanels = matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.skill-details details').forEach((panel) => {
  let transient = false;
  panel.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse' || !hoverPanels.matches || panel.open) return;
    transient = true;
    panel.open = true;
  });
  panel.addEventListener('pointerleave', () => {
    if (transient && !panel.contains(document.activeElement)) {
      panel.open = false;
      transient = false;
    }
  });
  panel.querySelector('summary').addEventListener('click', (event) => {
    if (transient) {
      // Clicking a hover-open panel pins it instead of immediately closing it.
      event.preventDefault();
      transient = false;
    }
  });
  panel.addEventListener('focusout', (event) => {
    if (transient && !panel.contains(event.relatedTarget) && !panel.matches(':hover')) {
      panel.open = false;
      transient = false;
    }
  });
  hoverPanels.addEventListener('change', () => {
    if (transient) panel.open = false;
    transient = false;
  });
});
