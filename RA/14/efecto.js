// Pagina 14: todo el borde del dibujo del chico se enciende de magia: brillantina, cometas que lo recorren, polvo de luz y estallidos.
RA.registrar(14, {
  iniciar(m) { RA.bordeIniciar(m); },
  cuadro(ctx, t, dt, m) { RA.borde(ctx, t, dt, m, { cx: 1280, cy: 1500, rx: 1090, ry: 545, tambor: [1215, 2570], colores: ["#fff3a0", "#ffffff", "#ffd23c", "#ff9ad5", "#8fe3ff", "#b8f58a"] }); },
});
