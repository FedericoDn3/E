// Pagina 1: Tikito camina como pinguinito: se balancea de un lado al otro y avanza con pasitos cortos, sin saltar.
RA.registrar(1, {
  cuadro(ctx, t, dt, m) {
    const paso = .4, k = t / paso * Math.PI;                       // un pasito cada .4 s
    const ida = Math.sin(t * .5), viaje = 46 * ida + 5 * Math.sin(k * 2) ;   // va y vuelve entre el armario y la mesa
    m.pieza(ctx, "tikito_tapa");                                   // tapa al Tikito de papel para que no se vea doble
    m.pieza(ctx, "tikito", { ejeX: .5, ejeY: 1, giro: 12 * Math.sin(k), dx: viaje, escalaX: Math.cos(t * .5) >= 0 ? 1 : -1 });
    if (m.cada(t, dt, paso)) m.golpe("madera", .2);
  },
});
