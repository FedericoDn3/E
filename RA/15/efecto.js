// Pagina 15: lo mismo que la 14, con los colores de este dibujo: azules del lado del mar y amarillos del otro.
RA.registrar(15, {
  iniciar(m) { RA.bordeIniciar(m); },
  cuadro(ctx, t, dt, m) { RA.borde(ctx, t, dt, m, { cx: 1270, cy: 1890, rx: 1050, ry: 560, tambor: [1110, 2650], colores: ["#ffffff", "#fff3a0", "#ffd23c"], coloresIzq: ["#ffffff", "#8fe3ff", "#39c3ff", "#c9f2ff"] }); },
});
