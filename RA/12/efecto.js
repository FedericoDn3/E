// Pagina 12: las manos suben y bajan tocando el tambor; salen "tum", "pam" y notitas de colores, con sonido.
RA.registrar(12, {
  cuadro(ctx, t, dt, m) {
    const COLORES = ["#ff4fa3", "#2fd3c4", "#ffd23c", "#b06cff", "#ff8a1f", "#59c24a"], PASO = .46, k = m.cual(t, PASO), v = (t % PASO) / PASO;
    const sube = Math.pow(Math.sin(Math.PI * v), .8);                 // 0 en el golpe, 1 arriba
    m.pieza(ctx, "brazo_izq_tapa"); m.pieza(ctx, "brazo_der_tapa");
    m.pieza(ctx, "brazo_izq", { ejeX: .98, ejeY: .1, giro: 3.6 * (k % 2 ? sube : .15) });
    m.pieza(ctx, "brazo_der", { ejeX: .03, ejeY: .1, giro: -3.6 * (k % 2 ? .15 : sube) });
    if (m.cada(t, dt, PASO)) { const tum = k % 2 === 0, x = 1250 + m.azar() * 330;
      m.soltar({ tipo: "palabra", texto: tum ? "TUM" : "PAM", x, y: 2620, vx: (m.azar() - .5) * 260, vy: -330, peso: 90, vida: 2.2, tam: 120, color: COLORES[k % 6], giro: (m.azar() - .5) * 30 });
      for (let i = 0; i < 2; i++) m.nota(1180 + m.azar() * 470, 2640, COLORES[(k + i + 2) % 6], { vy: -260 - m.azar() * 120, vida: 3 });
      m.golpe(tum ? "grave" : "agudo", tum ? .9 : .6); }
    m.mover(ctx, dt);
  },
});
