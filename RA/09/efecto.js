// Pagina 9: el tambor suelta notitas musicales.
RA.registrar(9, {
  cuadro(ctx, t, dt, m) {
    const COLORES = ["#ff4fa3", "#2fd3c4", "#ffd23c", "#b06cff", "#ff8a1f", "#22205f"], late = Math.exp(-((t % .7) / .7) * 4);
    m.brillo(ctx, 2185, 2820, 240 + 60 * late, "rgba(255,240,170,.95)", .3 + .3 * late);
    if (m.cada(t, dt, .35)) m.nota(2060 + m.azar() * 250, 2800, COLORES[m.cual(t, .35) % 6], { vida: 4.5 });
    m.mover(ctx, dt);
    if (m.cada(t, dt, .7)) m.golpe(m.cual(t, .7) % 2 ? "agudo" : "grave", .5); if (m.cada(t, dt, 1.4, .35)) m.golpe("agudo", .25);
  },
});
