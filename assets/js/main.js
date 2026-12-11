// Componentes interativos: abas com teclado, sincronizadas com o visual.
function tabs(root, tabSel, panelSel, extraSel) {
  const tabsEls = [...root.querySelectorAll(tabSel)];
  const panels = [...root.querySelectorAll(panelSel)];
  const extras = extraSel ? [...root.querySelectorAll(extraSel)] : [];
  function select(key, focus) {
    tabsEls.forEach(t => {
      const on = t.dataset.key === key;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    panels.forEach(p => { p.hidden = p.dataset.key !== key; });
    extras.forEach(e => e.classList.toggle('active', e.dataset.key === key));
    root.dataset.active = key;
  }
  tabsEls.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.key));
    t.addEventListener('keydown', e => {
      const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (dir === undefined) return;
      e.preventDefault();
      const n = tabsEls[(i + dir + tabsEls.length) % tabsEls.length];
      select(n.dataset.key, true);
    });
  });
  extras.forEach(e => {
    e.addEventListener('click', () => select(e.dataset.key));
    e.addEventListener('mouseenter', () => root.classList.add('hovering-' + e.dataset.key));
    e.addEventListener('mouseleave', () => root.classList.remove('hovering-' + e.dataset.key));
  });
  const start = tabsEls.find(t => t.getAttribute('aria-selected') === 'true') || tabsEls[0];
  select(start.dataset.key);
}

document.querySelectorAll('[data-pillars]').forEach(r =>
  tabs(r, '.pillar-tab', '.pillar-panel', '.node, .tri-label'));
document.querySelectorAll('[data-timeline]').forEach(r =>
  tabs(r, '.tl-stop', '.tl-panel', '.tl-bar'));

// Troca de idioma mantém a seção atual (#âncora).
document.querySelectorAll('[data-lang-switch]').forEach(a => {
  a.addEventListener('click', () => { if (location.hash) a.href = a.href.split('#')[0] + location.hash; });
});
