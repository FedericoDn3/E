// Pagina 7: el objeto azul (el bulto redondo tapado) irradia un aura magica: luz que respira, rayos que giran y chispas que suben.
RA.registrar(7, {
  cuadro(ctx, t, dt, m) {
    const X = 1450, Y = 2700, late = .5 + .5 * Math.sin(t * 2.2);
    // rayos de luz que salen desde atras y giran despacio
    ctx.save(); ctx.translate(X, Y);
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + t * .25, largo = 520 + 170 * Math.sin(t * 1.7 + i * 2.1), ancho = .09 + .03 * Math.sin(t * 2 + i);
      const g = ctx.createRadialGradient(0, 0, 150, 0, 0, largo); g.addColorStop(0, i % 2 ? "rgba(140,205,255,.75)" : "rgba(255,232,140,.75)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(150 * Math.cos(a - ancho), 150 * Math.sin(a - ancho)); ctx.lineTo(largo * Math.cos(a - ancho * .5), largo * Math.sin(a - ancho * .5));
      ctx.lineTo(largo * Math.cos(a + ancho * .5), largo * Math.sin(a + ancho * .5)); ctx.lineTo(150 * Math.cos(a + ancho), 150 * Math.sin(a + ancho)); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    // la luz que respira, en capas (sin anillos)
    m.brillo(ctx, X, Y, 620 + 110 * late, "rgba(110,185,255,.9)", .30 + .2 * late);
    m.brillo(ctx, X, Y, 380 + 70 * late, "rgba(190,230,255,.95)", .35 + .25 * late);
    m.brillo(ctx, X, Y - 40, 190 + 50 * late, "rgba(255,250,220,1)", .25 + .3 * late);
    // chispas y polvo de luz que suben
    if (m.cada(t, dt, .05)) { const a = m.azar() * 6.283, r = 120 + m.azar() * 190;
      m.soltar({ tipo: m.azar() > .35 ? "chispa" : "punto", x: X + r * Math.cos(a), y: Y + r * .9 * Math.sin(a), vx: 70 * Math.cos(a), vy: -130 - m.azar() * 170, vida: 1.7 + m.azar(), tam: 16 + m.azar() * 30,
        color: ["#fff3a8", "#bfe4ff", "#ffffff", "#ffd84a"][Math.floor(m.azar() * 4)], vaiven: 34, ritmo: 3, fase: a, vgiro: 120 }); }
    m.mover(ctx, dt);
    for (let i = 0; i < 5; i++) { const a = t * 1.3 + i * 1.257, x = X + 300 * Math.cos(a), y = Y + 110 * Math.sin(a) - 60 * Math.sin(t + i);      // lucecitas que lo rondan
      m.brillo(ctx, x, y, 90, "rgba(255,240,170,.95)", .6); m.forma(ctx, "chispa", x, y, 40 + 12 * Math.sin(t * 6 + i), "#ffffff", t * 90, .95); }
    if (m.cada(t, dt, 2.6)) { m.golpe("campana", .18); m.golpe("campana", .12, .2); } if (m.cada(t, dt, 1.3, .2)) m.golpe("suave", .3);
  },
});
