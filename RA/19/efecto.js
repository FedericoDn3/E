// Pagina final (Pequenos grandes ilustradores): los tres tamborcitos de la isla bailan y el fuego se mueve, con chispas y notitas.
RA.registrar(19, {
  cuadro(ctx, t, dt, m) {
    const R = 5.2, late = .5 + .5 * Math.sin(t * 7) * Math.sin(t * 3.1), COLORES = ["#ff8ad0", "#5fe0d8", "#ffd23c", "#b98cff", "#ffffff"];
    m.brillo(ctx, 2130, 1950, 430 + 70 * late, "rgba(255,190,90,.95)", .32 + .18 * late);                 // el calor del fuego sobre la isla
    [["centro", 1.2], ["izq", 0], ["der", 2.4]].forEach(([n, f]) => { const b = Math.abs(Math.sin(t * R / 2 + f));
      m.pieza(ctx, "tambor_" + n, { ejeY: 1, giro: 6 * Math.sin(t * R + f), dy: -16 * b, escala: 1.05, escalaY: 1 + .05 * b }); });
    m.pieza(ctx, "fuego", { ejeY: .96, escalaY: 1.14 + .2 * Math.sin(t * 9) * Math.sin(t * 3.3), escalaX: 1.06 - .09 * Math.sin(t * 9), giro: 6 * Math.sin(t * 5.3) });
    m.brillo(ctx, 2130, 1960, 130 + 40 * late, "rgba(255,245,170,1)", .35 + .25 * late);
    if (m.cada(t, dt, .07)) m.soltar({ tipo: "chispa", x: 2070 + m.azar() * 120, y: 1900 + m.azar() * 60, vx: (m.azar() - .5) * 110, vy: -190 - m.azar() * 200, vida: 1.3 + m.azar(), tam: 9 + m.azar() * 13, color: m.azar() > .4 ? "#ffd23c" : "#ff7a1a", vaiven: 26, ritmo: 4, fase: m.azar() * 6 });
    if (m.cada(t, dt, .55)) { const k = m.cual(t, .55), x = [1990, 2145, 2290][k % 3], y = [1700, 1590, 1715][k % 3]; m.nota(x, y, COLORES[k % 5], { tam: 26 + m.azar() * 12, vida: 3, vy: -150 - m.azar() * 70, borde: 3 }); }
    m.mover(ctx, dt);
    const TOQUE = "g.aag.a.g.aag.aa", n = m.cual(t, .17) % 16;
    if (m.cada(t, dt, .17) && TOQUE[n] !== ".") m.golpe(TOQUE[n] === "g" ? "grave" : "agudo", TOQUE[n] === "g" ? .7 : .35);
  },
});
