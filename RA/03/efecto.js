// Pagina 3: las cosas del armario salen como pequenos fuegos artificiales y explotan en el aire.
RA.registrar(3, {
  iniciar(m) { m.estado.cohetes = []; m.estado.turno = 0; },
  cuadro(ctx, t, dt, m) {
    const COSAS = ["sombrero", "atado", "camisa", "jarra"], COLORES = ["#ff4fa3", "#ff8a1f", "#ffd23c", "#b06cff", "#2fd3c4", "#ffffff"], e = m.estado;
    if (m.cada(t, dt, .8, .3)) {
      const nombre = COSAS[e.turno++ % 4], c = m.caja(nombre);
      e.cohetes.push({ nombre, t0: t, dur: .85 + m.azar() * .25, x0: c.x + c.w / 2, y0: c.y + c.h / 2, x1: 330 + m.azar() * 1350, y1: 1250 + m.azar() * 620, giro: (m.azar() - .5) * 700 });
      m.golpe("chispa", .15);
    }
    for (const k of e.cohetes) {
      const u = (t - k.t0) / k.dur; if (u >= 1) continue;
      const v = 1 - Math.pow(1 - u, 2.2), x = k.x0 + (k.x1 - k.x0) * v, y = k.y0 + (k.y1 - k.y0) * v - 260 * Math.sin(Math.PI * v) * (1 - v);
      k.x = x; k.y = y;
      m.soltar({ tipo: "chispa", x, y, vx: (m.azar() - .5) * 90, vy: 60 + m.azar() * 80, vida: .55, tam: 24 + m.azar() * 16, color: COLORES[2 + Math.floor(m.azar() * 2) * 3], capa: 0 });
    }
    m.mover(ctx, dt);
    for (const k of e.cohetes) {
      const u = (t - k.t0) / k.dur;
      if (u < 1) { const c = m.caja(k.nombre); m.pieza(ctx, k.nombre, { dx: k.x - (c.x + c.w / 2), dy: k.y - (c.y + c.h / 2), giro: k.giro * u, escala: .25 + .5 * m.suave(u * 3), alfa: u * 6 }); }
      else if (!k.listo) {                                  // llego arriba: explota
        k.listo = true; const color = COLORES[Math.floor(m.azar() * 5)], otro = COLORES[Math.floor(m.azar() * 6)];
        m.soltar({ tipo: "brillo", x: k.x1, y: k.y1, vida: .45, tam: 150, crece: 2.2, color: "rgba(255,250,210,1)" });
        m.soltar({ tipo: "anillo", x: k.x1, y: k.y1, vida: .6, tam: 40, crece: 6, color, borde: 10 });
        for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283 + m.azar() * .2, vel = (i % 2 ? 420 : 760) * (.75 + m.azar() * .4);
          m.soltar({ tipo: i % 3 ? "chispa" : "punto", x: k.x1, y: k.y1, vx: vel * Math.cos(a), vy: vel * Math.sin(a), freno: 2.4, peso: 330, vida: 1.1 + m.azar() * .7, tam: i % 3 ? 42 + m.azar() * 24 : 18, color: i % 2 ? color : otro, vgiro: 200 }); }
        m.golpe("grave", .8); m.golpe("chispa", .25, .05); m.golpe("chispa", .18, .16);
      }
    }
    e.cohetes = e.cohetes.filter(k => !k.listo);
  },
});
