// Pagina 9: el tambor que el abuelo tiene en las manos (lo amarillo) suelta notitas musicales.
RA.registrar(9, {
  cuadro(ctx, t, dt, m) {
    const COLORES = ["#ff4fa3", "#2fd3c4", "#b06cff", "#ff8a1f", "#22205f", "#e8452c"], late = Math.exp(-((t % .7) / .7) * 4), X = 1310, Y = 2300;
    m.brillo(ctx, X, Y, 330 + 70 * late, "rgba(255,240,150,.95)", .35 + .3 * late);
    if (m.cada(t, dt, .3)) m.nota(X - 70 + m.azar() * 140, Y - 170 + m.azar() * 120, COLORES[m.cual(t, .3) % 6], { vida: 4.2, tam: 42 + m.azar() * 22, vx: (m.azar() - .5) * 260, vy: -210 - m.azar() * 110 });
    m.mover(ctx, dt);
    if (m.cada(t, dt, .7)) m.golpe(m.cual(t, .7) % 2 ? "agudo" : "grave", .5); if (m.cada(t, dt, 1.4, .35)) m.golpe("agudo", .25);
  },
});
