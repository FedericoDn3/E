// Pagina 10: destellos de colores rondan el tambor que dibujo el chico y la torre de puntitos.
RA.registrar(10, {
  cuadro(ctx, t, dt, m) {
    const COLORES = ["#ff4fa3", "#8a4fd8", "#1fa56a", "#ff3b3b", "#ff8a1f", "#28b4ff", "#ffd23c"];
    const ronda = (X, Y, rx, ry, cuantos, vel, f0) => {
      for (let i = 0; i < cuantos; i++) {
        const a = t * vel + i * 6.283 / cuantos + f0, hondo = Math.sin(a), x = X + rx * Math.cos(a), y = Y + ry * .16 * Math.sin(a) + ry * Math.sin(t * .5 + i * 2.4) * .85;
        const tam = (66 + 30 * hondo) * (.75 + .25 * Math.sin(t * 7 + i)), color = COLORES[i % 7];
        m.brillo(ctx, x, y, tam * 2.6, color, .35 + .2 * hondo); m.forma(ctx, "chispa", x, y, tam, "#ffffff", t * 60 + i * 20, .95); m.forma(ctx, "chispa", x, y, tam * .6, color, t * 60 + i * 20, 1);
        if (m.cada(t, dt, .09, i * .01)) m.soltar({ tipo: "punto", x, y, vida: .8, tam: 16, color, alfa: .8 });
      }
    };
    m.mover(ctx, dt);
    ronda(795, 2040, 330, 900, 8, 1.5, 0); ronda(1805, 2560, 410, 470, 8, -1.8, 1);
    if (m.cada(t, dt, 1.1)) m.golpe("campana", .12); if (m.cada(t, dt, 2.2, .5)) m.golpe("suave", .35);
  },
});
