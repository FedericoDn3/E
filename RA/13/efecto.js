// Pagina 13: las estrellas bailan, el fueguito baila y el tamborcito baila.
RA.registrar(13, {
  cuadro(ctx, t, dt, m) {
    const R = 4.6;                                                   // ritmo de comparsa
    for (let i = 1; i <= 7; i++) m.pieza(ctx, "estrella" + i + "_tapa");
    m.pieza(ctx, "fuego_tapa"); m.pieza(ctx, "tambor_tapa");
    for (let i = 1; i <= 7; i++) m.pieza(ctx, "estrella" + i, { giro: 16 * Math.sin(t * R + i * 1.3), dy: -16 * Math.abs(Math.sin(t * R + i * .9)), escala: 1 + .1 * Math.sin(t * R * 2 + i) });
    m.pieza(ctx, "fuego", { ejeY: 1, escalaY: 1 + .22 * Math.sin(t * 9), escalaX: 1 - .1 * Math.sin(t * 9), giro: 7 * Math.sin(t * 5.3) });
    if (m.cada(t, dt, .15)) m.soltar({ tipo: "chispa", x: 240 + m.azar() * 130, y: 3060, vx: (m.azar() - .5) * 90, vy: -200 - m.azar() * 160, vida: 1.1, tam: 14 + m.azar() * 14, color: m.azar() > .5 ? "#ffd23c" : "#ff6a1a" });
    m.pieza(ctx, "tambor", { ejeY: 1, giro: 5 * Math.sin(t * R), dy: -16 * Math.abs(Math.sin(t * R)), escalaY: 1 + .02 * Math.sin(t * R * 2) });
    m.mover(ctx, dt);
    const TOQUE = "g.aag.a.g.aag.aa", n = m.cual(t, .17) % 16;      // g = grave, a = agudo
    if (m.cada(t, dt, .17) && TOQUE[n] !== ".") m.golpe(TOQUE[n] === "g" ? "grave" : "agudo", TOQUE[n] === "g" ? .8 : .4);
  },
});
