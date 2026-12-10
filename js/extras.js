/* Utilidad: ráfaga de confeti centrada en un elemento de la pantalla */
function burstAt(el, opts) {
  const r = el.getBoundingClientRect();
  FX.burst(Object.assign({ particleCount: 70, origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight } }, opts));
}

/* ---------- Botón del amor: mensajes rápidos por WhatsApp ---------- */
