// Pagina 16: todos los tambores de la ronda bailan (en ola, despues todos juntos, alguno gira como trompo) y el fuego fueguea.
RA.registrar(16, {
  iniciar(m) { m.estado.trompo = { cual: -1, t0: 0 }; },
  cuadro(ctx, t, dt, m) {
    const N = 20, FX = 1090, FY = 2060, ciclo = t % 14, juntos = m.suave((ciclo - 8.5) / 1.2) * m.suave((13.6 - ciclo) / .5), R = 6.2, e = m.estado;
    for (let i = 1; i <= N; i++) m.pieza(ctx, "t" + i + "_tapa");
    // el fuego
    const late = .5 + .5 * Math.sin(t * 7) * Math.sin(t * 3.1);
    m.brillo(ctx, FX, FY - 120, 620 + 90 * late, "rgba(255,225,110,.95)", .5 + .2 * late);
    for (const [ancho, alto, color, f] of [[230, 520, "#ff6a1a", 0], [170, 400, "#ffae1a", 1.7], [105, 270, "#fff1a0", 3.1]]) {
      ctx.fillStyle = color; ctx.globalAlpha = .8; ctx.shadowColor = color; ctx.shadowBlur = 26;
      for (let k = -1; k <= 1; k++) { const h = alto * (k ? .68 : 1) * (.82 + .18 * Math.sin(t * 8.3 + f + k * 2.2)), x = FX + k * ancho * .62, tuerce = 40 * Math.sin(t * 5.1 + f + k);
        ctx.beginPath(); ctx.moveTo(x - ancho / 2, FY); ctx.bezierCurveTo(x - ancho * .75, FY - h * .5, x - ancho * .1 + tuerce, FY - h * .7, x + tuerce, FY - h);
        ctx.bezierCurveTo(x + ancho * .15 + tuerce * .4, FY - h * .65, x + ancho * .75, FY - h * .45, x + ancho / 2, FY); ctx.closePath(); ctx.fill(); }
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    if (m.cada(t, dt, .07)) m.soltar({ tipo: "chispa", x: FX + (m.azar() - .5) * 320, y: FY - 250 - m.azar() * 150, vx: (m.azar() - .5) * 140, vy: -260 - m.azar() * 260, vida: 1.6 + m.azar(), tam: 12 + m.azar() * 16, color: m.azar() > .4 ? "#ffd23c" : "#ff7a1a", vaiven: 40, ritmo: 4, fase: m.azar() * 6 });
    m.mover(ctx, dt);
    // los tambores
    if (m.cada(t, dt, 2.3, 1)) { e.trompo = { cual: 1 + Math.floor(m.azar() * N), t0: t }; m.golpe("madera", .5); }
    for (let i = 1; i <= N; i++) {
      const ola = Math.pow(Math.max(0, Math.sin(t * 1.9 - i * 6.283 / N)), 2), fuerza = Math.max(ola * (1 - juntos), juntos), fase = juntos > .5 ? 0 : i * .7;
      const vuelta = e.trompo.cual === i ? m.suave((t - e.trompo.t0) / .7) * 360 : 0, c = m.caja("t" + i);
      m.brillo(ctx, c.x + c.w / 2, c.y + c.h / 2, c.w * .9, "rgba(255,225,120,.9)", .28 * fuerza + .08 * late);
      m.pieza(ctx, "t" + i, { giro: 10 * Math.sin(t * R + fase) * fuerza + vuelta, dy: -22 * Math.abs(Math.sin(t * R + fase)) * fuerza, escala: 1 + .06 * fuerza });
    }
    // el toque: arranca un tambor solo y se va sumando la cuerda
    const TOQUE = "g.aag.a.g.aag.aa", n = m.cual(t, .17) % 16, voces = Math.min(3, 1 + Math.floor(ciclo / 3));
    if (m.cada(t, dt, .17) && TOQUE[n] !== ".") { const g = TOQUE[n] === "g"; if (g || voces > 1) m.golpe(g ? "grave" : "agudo", g ? .5 + .15 * voces : .2 * voces); if (voces > 2 && n % 4 === 2) m.golpe("madera", .3); }
  },
});
