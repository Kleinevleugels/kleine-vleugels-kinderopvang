'use strict';
document.documentElement.classList.add('js');
const header = document.querySelector('header');
const nav = header.querySelector('nav');
const toggle = header.querySelector('.toggle');
const mobile = window.matchMedia('(max-width:63rem)');
const drops = Array.from(nav.querySelectorAll('details'));
function hideDrops(except) {
  drops.forEach(item => { if (item !== except) item.open = false; });
}
function menu(show) {
  toggle.setAttribute('aria-expanded', String(show));
  const label = show ? 'Menu sluiten' : 'Menu openen';
  toggle.setAttribute('aria-label', label);
  toggle.querySelector('.toggle-text').textContent = show ? 'Sluiten' : 'Menu';
  if (!show) hideDrops();
}
const expanded = () => toggle.getAttribute('aria-expanded') === 'true';
menu(false);
toggle.addEventListener('click', () => menu(!expanded()));
drops.forEach(item => {
  item.addEventListener('toggle', () => { if (item.open) hideDrops(item); });
  item.querySelector('summary').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      item.open = true;
      item.querySelector('a').focus();
    }
  });
  item.addEventListener('focusout', e => {
    if (e.relatedTarget && !item.contains(e.relatedTarget)) item.open = false;
  });
});
header.addEventListener('focusout', e => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) menu(false);
});
document.addEventListener('click', e => {
  if (!header.contains(e.target) || e.target.closest('a')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const drop = drops.find(item => item.open);
  if (drop) { drop.open = false; drop.querySelector('summary').focus(); }
  else if (expanded()) { menu(false); toggle.focus(); }
});
mobile.addEventListener?.('change', () => menu(false));

const fold = str => str.toLocaleLowerCase('nl-NL').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g,'');
document.querySelectorAll('.library').forEach(section => {
  const toolbar = section.querySelector('.tools');
  const input = section.querySelector('[type=search]');
  const choices = [...section.querySelectorAll('.filters button')];
  const count = section.querySelector('.count');
  const entries = [...section.querySelectorAll('[data-category]')].map(el => ({
    el, text:fold(Array.from(el.children).map(child=>child.textContent+' '+(child.dataset.extra||'')).join(' '))
  }));
  function filter() {
    const active = choices.find(btn => btn.getAttribute('aria-pressed') === 'true');
    const words = fold(input.value).trim().split(/\s+/);
    let shown = 0;
    for (const {el,text} of entries) {
      el.hidden = !(words.every(w => text.includes(w)) && (active === choices[0] || active.textContent === el.dataset.category));
      if (!el.hidden) shown++;
 
      else if (el.tagName === 'DETAILS') el.open = false;
    }
    section.querySelectorAll('.rubriek').forEach(group => { group.hidden = !group.querySelector('.topic:not([hidden])'); });
    const kind = section.dataset.kind;
    count.textContent = shown ? shown + ' ' + (shown === 1 ? kind === 'vragen' ? 'vraag' : 'onderwerp' : kind) : 'Geen resultaten. Kies ‘Alles’ of probeer een ander zoekwoord.';
  }
  input.addEventListener('input', filter);
  choices.forEach(btn => btn.addEventListener('click', () => {
    choices.forEach(choice => choice.setAttribute('aria-pressed',String(choice===btn)));
    if (btn===choices[0]) input.value='';
    filter();
  }));
  filter();
  count.hidden = toolbar.hidden = false;
});
const subject = document.getElementById('contact-subject');
if (subject) {
  const heading = document.querySelector('.formbox h2');
  const message = document.querySelector('#contact-message');
  const hint = message.placeholder;
  function showSubject() {
    const meeting = subject.value === 'Kennismaken';
    heading.textContent = meeting ? 'Kennismaking aanvragen' : 'Stuur een bericht';
    message.placeholder = meeting ? 'Wanneer kunnen we je bereiken? Wat wil je graag bespreken?' : hint;
  }
  if (new URLSearchParams(location.search).get('onderwerp') === 'kennismaken') {
    subject.value = 'Kennismaken';
  }
  showSubject();
  subject.addEventListener('change', showSubject);
  window.addEventListener('pageshow', showSubject);
}
function followMoment() {
  const id = location.hash.slice(1);
  if (/^day-(panel|tab)-[0-5]$/.test(id)) {
    const el = document.getElementById(id)?.closest('details');
    if (el) el.open = true;
  }
}
window.addEventListener('hashchange', followMoment);
followMoment();

