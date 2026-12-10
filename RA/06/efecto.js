// Pagina 6: desde atras del armario que dibujo el chico salen "pum", "pum" y notitas.
RA.registrar(6, {
  cuadro(ctx, t, dt, m) {
    const COLORES = ["#ff4fa3", "#2fd3c4", "#ffd23c", "#b06cff", "#ff8a1f", "#59c24a"], PASO = .55, v = (t % PASO) / PASO;
    if (m.cada(t, dt, PASO)) { const k = m.cual(t, PASO), x = 1900 + m.azar() * 430, color = COLORES[k % 6];
      if (k % 2 === 0) m.soltar({ tipo: "palabra", texto: ["pum", "Pum!", "PUM"][k / 2 % 3], x, y: 1500, vx: (m.azar() - .5) * 80, vy: -210, vida: 3.2, tam: 95 + m.azar() * 40, color, giro: (m.azar() - .5) * 26, vaiven: 30, ritmo: 2 });
      else for (let i = 0; i < 2; i++) m.nota(1880 + m.azar() * 470, 1500, COLORES[(k + i) % 6], { tam: 40 + m.azar() * 22 });
      m.golpe(k % 2 ? "agudo" : "grave", k % 2 ? .4 : .8); }
    m.mover(ctx, dt);
    m.pieza(ctx, "estante", { ejeY: 1, escalaY: 1 + .022 * Math.exp(-v * 5) * Math.cos(v * 18), escalaX: 1 - .008 * Math.exp(-v * 5) * Math.cos(v * 18) });
  },
});
