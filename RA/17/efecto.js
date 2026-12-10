// Pagina 17: la luna brilla, el pelo de la madre se mueve y de su boca salen garabatos (no palabras de verdad).
RA.registrar(17, {
  iniciar(m) { m.estado.n = 0; },
  cuadro(ctx, t, dt, m) {
    const late = .5 + .5 * Math.sin(t * 1.6);
    m.brillo(ctx, 2020, 1240, 300 + 70 * late, "rgba(255,238,150,.95)", .45 + .3 * late);
    m.forma(ctx, "anillo", 2020, 1240, 150 + 40 * late, "#fff3b0", 0, .5 * (1 - late), 8);
    [[1810, 1255], [1710, 1455], [1800, 1545], [2090, 1465]].forEach(([x, y], i) => m.forma(ctx, "chispa", x, y, 60, "#fffbe0", t * 30, Math.pow(Math.max(0, Math.sin(t * 2 + i * 1.6)), 3) * .9));
    m.pieza(ctx, "trenza_izq_tapa"); m.pieza(ctx, "trenza_der_tapa");
    m.pieza(ctx, "trenza_izq", { ejeX: .82, ejeY: .05, giro: 6 * Math.sin(t * 1.7) });
    m.pieza(ctx, "trenza_der", { ejeX: .05, ejeY: .15, giro: 5 * Math.sin(t * 1.7 + .9) });
    if (m.cada(t, dt, .75, .3)) m.soltar({ tipo: "garabato", x: 1030, y: 1850, vx: 95 + m.azar() * 50, vy: -45 - m.azar() * 50, vida: 3.2, tam: 55 + m.azar() * 25, color: ["#22205f", "#9c104e", "#5a3fb8"][m.estado.n % 3], borde: ++m.estado.n, crece: .5, vaiven: 18, ritmo: 2 });
    m.mover(ctx, dt);
    if (m.cada(t, dt, 1.5)) m.golpe("suave", .16);
  },
});
