// Pagina 1: Tikito camina como pinguinito.
RA.registrar(1, {
  cuadro(ctx, t, dt, m) {
    const paso = .42, k = t / paso * Math.PI;          // un pasito cada .42 s
    m.pieza(ctx, "tikito_tapa");                       // tapa al Tikito de papel para que no se vea doble
    m.pieza(ctx, "tikito", { ejeX: .5, ejeY: 1, giro: 9 * Math.sin(k), dx: 30 * Math.sin(t * .6), dy: -12 * Math.abs(Math.sin(k)) });
    if (m.cada(t, dt, paso)) m.golpe("madera", .22);
  },
});
