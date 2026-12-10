// Pagina 11: la mano del chico (la rayita) sube y baja tocando el tambor, y aparece "TUM".
RA.registrar(11, {
  cuadro(ctx, t, dt, m) {
    const PASO = .75, v = (t % PASO) / PASO;
    m.pieza(ctx, "mano_tapa");
    m.pieza(ctx, "mano", { ejeX: .04, ejeY: .2, giro: -17 * Math.pow(Math.sin(Math.PI * v), .8) });
    if (m.cada(t, dt, PASO)) { const k = m.cual(t, PASO), lugar = [[1830, 3000], [1330, 3010], [1760, 2300]][k % 3];
      m.soltar({ tipo: "palabra", texto: "TUM", x: lugar[0], y: lugar[1], vy: -70, vida: .72, tam: 130, crece: .35, color: ["#ffd23c", "#ff4fa3", "#2fd3c4"][k % 3], giro: (k % 2 ? 1 : -1) * 9, apaga: 5 });
      m.soltar({ tipo: "anillo", x: 1510, y: 2640, vida: .5, tam: 120, crece: 1.6, color: "#fff3b0", borde: 10 });
      m.golpe("grave", .9); }
    m.mover(ctx, dt);
  },
});
