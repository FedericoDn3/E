// Tapa: los tambores bailan en ronda, el logo baila y los nombres bailan.
RA.registrar(20, {
  cuadro(ctx, t, dt, m) {
    const R = 5.2, NOMBRES = [["noelia", 1, 0], ["federico", 1, 1.1], ["juana", .75, 2.3]], compas = Math.abs(Math.sin(t * R / 2));
    for (let k = 1; k <= 8; k++) m.pieza(ctx, "tambor" + k + "_tapa");
    m.pieza(ctx, "emblema_tapa"); for (const [n] of NOMBRES) m.pieza(ctx, n + "_tapa");
    for (let k = 1; k <= 8; k++) { const f = k * Math.PI / 4, ola = .55 + .45 * Math.sin(t * 1.6 - f), c = m.caja("tambor" + k);
      const afuera = 22 * Math.abs(Math.sin(t * R / 2 + f)) * ola, a = Math.atan2(c.y + c.h / 2 - 1690, c.x + c.w / 2 - 1240);       // se alejan y vuelven al centro
      m.pieza(ctx, "tambor" + k, { giro: 9 * Math.sin(t * R + f) * ola, dx: afuera * Math.cos(a), dy: afuera * Math.sin(a), escala: 1 + .04 * ola }); }
    m.pieza(ctx, "emblema", { giro: 3.5 * Math.sin(t * R / 2), escala: 1 + .045 * compas, dy: -8 * compas });
    for (const [n, fuerza, f] of NOMBRES) m.pieza(ctx, n, { giro: 2.4 * fuerza * Math.sin(t * R / 2 + f), dy: -11 * fuerza * Math.abs(Math.sin(t * R / 2 + f)), escala: 1 + .025 * fuerza * Math.abs(Math.sin(t * R / 2 + f)) });
    const TOQUE = "g.aag.a.g.aag.aa", n = m.cual(t, .17) % 16;
    if (m.cada(t, dt, .17) && TOQUE[n] !== ".") m.golpe(TOQUE[n] === "g" ? "grave" : "agudo", TOQUE[n] === "g" ? .7 : .35);
  },
});
