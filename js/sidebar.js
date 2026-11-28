/* Submenus independentes: abrir e recolher sem navegar. */
(() => {
  const init = () => {
    const groups = [...document.querySelectorAll('.nav-section')];
    let saved = {};
    try { saved = JSON.parse(sessionStorage.getItem('guia-submenus-v4') || '{}') || {}; } catch (_) {}
    if (window.guiaPreviewMenuState) saved = window.guiaPreviewMenuState;
    const apply = (group, expanded) => {
      const button = group.querySelector('.nav-toggle');
      document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', `${expanded ? 'Recolher' : 'Expandir'} subseções de ${button.dataset.sectionTitle}`);
    };
    groups.forEach(group => {
      apply(group, group.classList.contains('section-current') || saved[group.dataset.section] === true);
      group.querySelector('.nav-toggle').addEventListener('click', event => {
        const expanded = event.currentTarget.getAttribute('aria-expanded') !== 'true';
        apply(group, expanded);
        const state = Object.fromEntries(groups.map(g => [g.dataset.section, g.querySelector('.nav-toggle').getAttribute('aria-expanded') === 'true']));
        try { sessionStorage.setItem('guia-submenus-v4', JSON.stringify(state)); } catch (_) {}
        if (window.guiaPreviewMenuState) { window.guiaPreviewMenuState = state; parent.postMessage({type:'guide-menu-state',state},'*'); }
      });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
