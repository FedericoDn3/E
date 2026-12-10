// Pagina 8: Tiko mueve sus bracitos para arriba y para abajo; el abuelo entrecierra los suyos, como empezando el abrazo.
RA.registrar(8, {
  cuadro(ctx, t, dt, m) {
    const tiko = 13 * Math.sin(t * 4.2), abuelo = 30 * (.5 - .5 * Math.cos(t * 2));
    for (const n of ["abuelo_izq", "abuelo_der", "tiko_izq", "tiko_der"]) m.pieza(ctx, n + "_tapa");
    m.pieza(ctx, "abuelo_izq", { ejeX: .96, ejeY: .28, giro: -abuelo });
    m.pieza(ctx, "abuelo_der", { ejeX: .04, ejeY: .7, giro: abuelo });
    m.pieza(ctx, "tiko_izq", { ejeX: .96, ejeY: .2, giro: -tiko });
    m.pieza(ctx, "tiko_der", { ejeX: .04, ejeY: .23, giro: tiko });
    if (m.cada(t, dt, 1.05)) { m.golpe("grave", .5); m.golpe("suave", .3, .25); }
  },
});
