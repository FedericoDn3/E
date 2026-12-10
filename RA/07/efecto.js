// Pagina 7: el objeto azul (el bulto redondo tapado) irradia un aura magica.
RA.registrar(7, {
  cuadro(ctx, t, dt, m) {
    const X = 1450, Y = 2710, late = .5 + .5 * Math.sin(t * 2.4);
    m.brillo(ctx, X, Y, 430 + 80 * late, "rgba(120,190,255,.95)", .35 + .25 * late);
    m.aura(ctx, X, Y, 225, 250, "#4fb0ff", t, .9); m.aura(ctx, X, Y, 225, 250, "#ffd84a", t + 1.1, .7);
    if (m.cada(t, dt, .12)) { const a = m.azar() * 6.283; m.soltar({ tipo: "chispa", x: X + 240 * Math.cos(a), y: Y + 250 * Math.sin(a), vx: 60 * Math.cos(a), vy: -120 - m.azar() * 120, vida: 1.8, tam: 18 + m.azar() * 22, color: m.azar() > .5 ? "#ffe680" : "#bfe4ff", vaiven: 30, ritmo: 3, fase: a }); }
    m.mover(ctx, dt);
    if (m.cada(t, dt, 2.6)) { m.golpe("campana", .18); m.golpe("campana", .12, .2); } if (m.cada(t, dt, 1.3, .2)) m.golpe("suave", .3);
  },
});
