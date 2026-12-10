// Pagina 14: todo el borde del dibujo del chico brilla fuerte: ondula, lo recorre una luz, late y remata con un destello.
RA.registrar(14, {
  cuadro(ctx, t, dt, m) {
    RA.borde(ctx, t, dt, m, [[330, 1090], [900, 975], [1700, 985], [2250, 1075], [2330, 1500], [2250, 1900], [1500, 2010], [700, 2000], [300, 1890], [225, 1480]], "#ffe45c");
  },
});
