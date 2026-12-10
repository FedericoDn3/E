// Pagina 5: cada ovalo se agranda con un destello y vuelve a su lugar; al tambor le sale un aura.
RA.registrar(5, {
  cuadro(ctx, t, dt, m) {
    const COLOR = ["#ffe23c", "#ff8ad0", "#ff4a2a", "#ffe23c", "#6b6b6b", "#6b6b6b", "#ff4a2a", "#ff8ad0", "#6b6b6b", "#b9b0a6", "#ffe23c", "#6b6b6b", "#b9b0a6", "#b9b0a6", "#ffa25a", "#ff8ad0"];
    const PASO = .34, DURA = .7, u = t % (16 * PASO + 1.4);
    m.aura(ctx, 2178, 3105, 250, 370, "#ffd23c", t, .85); m.aura(ctx, 2178, 3105, 250, 370, "#c084ff", t + 1.1, .5);
    m.mover(ctx, dt);
    for (let k = 0; k < 16; k++) {
      const v = (u - k * PASO) / DURA; if (v <= 0 || v >= 1) continue;
      const c = m.caja("o" + (k + 1)), s = Math.sin(Math.PI * v);
      m.brillo(ctx, c.x + c.w / 2, c.y + c.h / 2, c.w * (.6 + .5 * s), COLOR[k], .7 * s);
      m.pieza(ctx, "o" + (k + 1), { escala: 1 + .55 * s, giro: 5 * Math.sin(v * 9) });
    }
    if (u < 16 * PASO && m.cada(u, dt, PASO)) { const k = m.cual(u, PASO), c = m.caja("o" + (k + 1));
      m.soltar({ tipo: "anillo", x: c.x + c.w / 2, y: c.y + c.h / 2, vida: .6, tam: c.w * .4, crece: 1.6, color: COLOR[k], borde: 9 });
      m.golpe(k % 4 ? "agudo" : "grave", k % 4 ? .35 : .7); }
  },
});
