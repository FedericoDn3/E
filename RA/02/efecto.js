// Pagina 2: magia de primavera. El sol late, una luz recorre el cielo, el pasto brilla en ondas con rocio,
// y cruzan petalos, semillitas y una mariposa.
RA.registrar(2, {
  iniciar(m) {
    m.estado.rocio = Array.from({ length: 54 }, () => ({ x: 80 + m.azar() * 2320, y: 2720 + m.azar() * 640, f: m.azar() * 6.28, r: 14 + m.azar() * 16 }));
  },
  cuadro(ctx, t, dt, m) {
    const SOL = [2290, 1075], late = .5 + .5 * Math.sin(t * 2.1);
    // el sol
    m.brillo(ctx, SOL[0], SOL[1], 380 + 70 * late, "rgba(255,238,130,.95)", .5 + .3 * late);
    ctx.save(); ctx.translate(SOL[0], SOL[1]); ctx.rotate(t * .12); ctx.lineCap = "round"; ctx.strokeStyle = "#ffe866"; ctx.lineWidth = 16; ctx.globalAlpha = .75;
    for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7, largo = 300 + 85 * (.5 + .5 * Math.sin(t * 2.1 + (k % 2) * Math.PI)); ctx.beginPath(); ctx.moveTo(235 * Math.cos(a), 235 * Math.sin(a)); ctx.lineTo(largo * Math.cos(a), largo * Math.sin(a)); ctx.stroke(); }
    ctx.restore();
    // la luz que recorre el cielo
    const u = (t % 6) / 6;
    m.brillo(ctx, -300 + u * 2800, 1060 + 60 * Math.sin(u * 6.28), 480, "rgba(255,255,235,.95)", .42 * Math.sin(Math.PI * u));
    // ondas de brillo sobre el pasto
    for (let i = 0; i < 3; i++) { const x = ((t * 340 + i * 1050) % 3200) - 350; m.brillo(ctx, x, 2800 + i * 190, 330, "rgba(244,255,150,.95)", .34); }
    for (const g of m.estado.rocio) { const a = Math.pow(Math.max(0, Math.sin(t * 2.2 + g.f)), 4); m.forma(ctx, "chispa", g.x, g.y, g.r, "#ffffff", 0, a * .95); }
    // petalos y semillitas que cruzan con el viento
    if (m.cada(t, dt, .4)) m.soltar({ tipo: "petalo", x: -60, y: 1450 + m.azar() * 1500, vx: 170 + m.azar() * 130, vy: 15 + m.azar() * 45, vida: 15, tam: 20 + m.azar() * 14,
      color: ["#ffb3cf", "#fff3a6", "#ffffff", "#ffc9a3", "#d9b8ff"][Math.floor(m.azar() * 5)], vgiro: 160 * (m.azar() - .5), vaiven: 50, ritmo: 1.4, fase: m.azar() * 6, apaga: 8 });
    if (m.cada(t, dt, .7)) m.soltar({ tipo: "punto", x: 100 + m.azar() * 2200, y: 3150 + m.azar() * 300, vx: 60 + m.azar() * 60, vy: -70 - m.azar() * 50, vida: 9, tam: 7, color: "#ffffff", vaiven: 35, ritmo: 2, fase: m.azar() * 6, alfa: .9 });
    m.mover(ctx, dt);
    // la mariposa
    const mx = 1350 + 620 * Math.sin(t * .37), my = 2300 + 240 * Math.sin(t * .83) + 40 * Math.sin(t * 5), ala = .25 + .75 * Math.abs(Math.sin(t * 11));
    ctx.save(); ctx.translate(mx, my); ctx.rotate(.5 * Math.cos(t * .37));
    for (const lado of [-1, 1]) { ctx.save(); ctx.scale(lado * ala, 1); ctx.fillStyle = "#ff9a3c"; ctx.beginPath(); ctx.ellipse(26, -14, 30, 24, -.4, 0, 6.3); ctx.fill(); ctx.fillStyle = "#ffd24d"; ctx.beginPath(); ctx.ellipse(20, 18, 20, 16, .4, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = "#4a2a14"; ctx.beginPath(); ctx.ellipse(0, 0, 5, 24, 0, 0, 6.3); ctx.fill(); ctx.restore();
    // sonido: pajaritos y un tambor muy suave
    if (m.cada(t, dt, 2.7, .6)) { m.golpe("pajaro", .1); m.golpe("pajaro", .08, .13); m.golpe("pajaro", .09, .3); }
    if (m.cada(t, dt, 1.2)) m.golpe("suave", .2);
  },
});
