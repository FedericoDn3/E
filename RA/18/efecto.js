// Pagina 18 (sorpresa): el tambor que abraza Tiko late como un corazon, el retrato del abuelo se enciende
// y le manda notitas doradas, y titilan las lunas del ropero.
RA.registrar(18, {
  iniciar(m) { m.estado.notas = []; },
  cuadro(ctx, t, dt, m) {
    const TX = 1435, TY = 2045, RX = 2075, RY = 1940, v = t % 1.1, e = m.estado;
    const latido = Math.exp(-v * 9) + .7 * Math.exp(-Math.max(0, v - .28) * 9) * (v > .28 ? 1 : 0);      // pum-pum
    const luz = .5 + .5 * Math.sin(t * 1.3);
    m.brillo(ctx, RX, RY, 330 + 60 * luz, "rgba(255,226,120,.95)", .35 + .25 * luz);
    ctx.save(); ctx.strokeStyle = "#ffe680"; ctx.shadowColor = "#ffd23c"; ctx.shadowBlur = 24; ctx.lineWidth = 10; ctx.globalAlpha = .5 + .4 * luz; ctx.strokeRect(1962, 1805, 232, 280); ctx.restore();
    [[455, 1280], [812, 1272], [352, 1612], [812, 2042]].forEach(([x, y], i) => { const a = Math.pow(Math.max(0, Math.sin(t * 1.8 + i * 1.5)), 3); m.brillo(ctx, x, y, 110, "rgba(255,240,150,.95)", .5 * a); m.forma(ctx, "chispa", x + 30, y - 30, 46, "#fffbe0", t * 40, a); });
    if (m.cada(t, dt, .8, .4)) e.notas.push({ t0: t, alto: 280 + m.azar() * 260 });
    for (const n of e.notas) { const u = (t - n.t0) / 2.4; if (u >= 1) { if (!n.llego) { n.llego = true; m.golpe("campana", .12); m.soltar({ tipo: "anillo", x: TX, y: TY, vida: .5, tam: 60, crece: 2, color: "#ffe680", borde: 8 }); } continue; }
      const w = m.suave(u), x = RX + (TX - RX) * w - 60, y = RY + (TY - RY) * w - n.alto * Math.sin(Math.PI * w);
      m.brillo(ctx, x, y, 80, "rgba(255,230,120,.95)", .5); m.forma(ctx, "nota", x, y, 36, "#ffd23c", 12 * Math.sin(t * 5 + n.t0), Math.min(1, u * 6), 4); }
    e.notas = e.notas.filter(n => !n.llego);
    m.brillo(ctx, TX, TY, 230 + 120 * latido, "rgba(255,150,140,.95)", .25 + .45 * latido);
    m.mover(ctx, dt);
    m.pieza(ctx, "tambor", { escala: 1 + .16 * latido });
    if (m.cada(t, dt, 1.1)) m.golpe("grave", .7); if (m.cada(t, dt, 1.1, .28)) m.golpe("grave", .4);
  },
});
