/* Arranque: intro del sobre y render de todos los módulos */
(function boot() {
  if (/[?&]reset\b/.test(location.search)) {                // abre la web con ?reset para volver a empezar
    store.clear();
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* file:// */ }   // quita ?reset para que no se borre en cada recarga
  }

  initShell();
  FX.init();
  renderHeader();
  applyTheme();
  renderTimeline();
  if (typeof renderMore === 'function') renderMore();
  if (typeof renderPlay === 'function') renderPlay();
  if (typeof renderQuiz === 'function') renderQuiz();
  if (typeof renderGame === 'function') renderGame();
  renderScratch();
  renderSecret();
  observeReveals();
  const h0 = location.hash.slice(1); if (h0 && TABS.includes(h0)) showTab(h0);
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1) || 'home'; if (TABS.includes(h) && !document.getElementById('tab-' + h).classList.contains('active')) showTab(h); });
  setInterval(applyTheme, 10 * 60 * 1000);

  /* Intro */
  const intro = $('#intro');
  $('#intro-to').textContent = 'Para ti, ' + CONFIG.pareja.nombreElla + ' ❤️';
  if (store.get('introSeen', false)) { intro.remove(); return; }
  let opened = false;
  const open = () => {
    if (opened) return; opened = true;
    $('#envelope').classList.add('open');
    setTimeout(() => FX.burst({ origin: { x: 0.5, y: 0.5 } }), 700);
    setTimeout(() => intro.classList.add('leaving'), 1900);
    setTimeout(() => { intro.remove(); store.set('introSeen', true); }, 2700);
  };
  $('#seal').addEventListener('click', open);
  $('#envelope').addEventListener('click', open);
})();
