// Pagina 4: el abuelo, metido en el armario, se mueve de un lado al otro y las cosas se mueven con el.
RA.registrar(4, {
  cuadro(ctx, t, dt, m) {
    const COSAS = [["caja1", 0], ["caja2", 1.3], ["sombrero", 2.1], ["atado", 3.3], ["violeta", .7], ["rosa", 1.9], ["naranja", 2.7], ["roja", 4]], vaiven = Math.sin(t * 2.6);
    for (const [n] of COSAS) m.pieza(ctx, n + "_tapa");
    m.pieza(ctx, "abuelo_tapa");
    for (const [n, f] of COSAS) { const fuerza = .45 + .55 * Math.sin(t * 2.6 + f);
      m.pieza(ctx, n, { ejeY: 1, giro: 6 * Math.sin(t * 9 + f) * fuerza, dx: 9 * Math.sin(t * 7 + f * 2) * fuerza, dy: -8 * Math.abs(Math.sin(t * 5.2 + f)) * fuerza }); }
    m.pieza(ctx, "abuelo", { ejeX: .2, ejeY: .25, giro: 3 * vaiven, dx: 18 * vaiven });
    if (m.cada(t, dt, .22)) m.soltar({ tipo: "brillo", x: 1300 + m.azar() * 650, y: 1500 + m.azar() * 800, vx: (m.azar() - .5) * 60, vy: -50 - m.azar() * 40, vida: 1.6, tam: 45, crece: 1.6, color: "rgba(250,232,200,.9)", alfa: .5 });
    m.mover(ctx, dt);
    if (m.cada(t, dt, .6)) m.golpe("madera", .3); if (m.cada(t, dt, 1.2, .3)) m.golpe("suave", .3);
  },
});
