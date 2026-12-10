// Pagina 15: lo mismo que la 14, con los colores de este dibujo: azul del lado del mar y amarillo del otro.
RA.registrar(15, {
  cuadro(ctx, t, dt, m) {
    const color = ctx.createLinearGradient(260, 0, 2280, 0); color.addColorStop(0, "#39c3ff"); color.addColorStop(.5, "#8fe0ff"); color.addColorStop(.62, "#ffe45c"); color.addColorStop(1, "#ffd21f");
    RA.borde(ctx, t, dt, m, [[300, 1500], [700, 1375], [1400, 1365], [2100, 1415], [2290, 1800], [2190, 2210], [1500, 2340], [1300, 2430], [700, 2430], [330, 2260], [245, 1850]], color, x => x < 1320 ? "#6fd4ff" : "#ffe45c");
  },
});
