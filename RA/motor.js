// Motor de la realidad aumentada de "Mi abuelo Eloy".
// Cada pagina tiene su efecto en NN/efecto.js, que se anota con RA.registrar(numero, {piezas, iniciar, cuadro}).
// Todo se dibuja sobre un lienzo transparente del tamano de la hoja, en las medidas de la hoja impresa (2480 x 3508).
(function () {
  const ANCHO = 2480, ALTO = 3508, LIENZO = 1024;
  const RA = window.RA = { efectos: {}, ANCHO, ALTO, LIENZO, alto: Math.round(LIENZO * ALTO / ANCHO) };
  RA.registrar = (n, efecto) => { RA.efectos[n] = efecto; };

  // ---------- sonido: todo fabricado en el momento, sin archivos ----------
  let audio = null;
  RA.prenderSonido = async () => { try { audio = new (window.AudioContext || window.webkitAudioContext)(); await audio.resume(); } catch (e) { audio = null; } };
  const SONIDOS = {                       // frecuencia inicial, final, duracion, forma
    grave: [150, 62, .34, "sine"], agudo: [310, 170, .16, "sine"], madera: [900, 700, .05, "triangle"],
    campana: [1320, 1320, .5, "sine"], chispa: [2100, 1500, .12, "sine"], pajaro: [2400, 3300, .09, "sine"], suave: [220, 120, .22, "sine"],
  };
  function golpe(tipo, fuerza, demora) {
    if (!audio || RA.mudo) return;
    const [f0, f1, dur, forma] = SONIDOS[tipo] || SONIDOS.agudo;
    const cuando = audio.currentTime + .02 + (demora || 0);
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = forma; o.frequency.setValueAtTime(f0, cuando); o.frequency.exponentialRampToValueAtTime(f1, cuando + dur * .6);
    g.gain.setValueAtTime(Math.min(1, fuerza == null ? .6 : fuerza), cuando); g.gain.exponentialRampToValueAtTime(.001, cuando + dur);
    o.connect(g).connect(audio.destination); o.start(cuando); o.stop(cuando + dur + .05);
  }

  // ---------- formas ----------
  function camino(ctx, tipo, r, semilla) {
    ctx.beginPath();
    if (tipo === "estrella") { for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, q = k % 2 ? r * .45 : r; ctx.lineTo(q * Math.cos(a), q * Math.sin(a)); } ctx.closePath(); }
    else if (tipo === "chispa") { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 - Math.PI / 2, q = k % 2 ? r * .22 : r; ctx.lineTo(q * Math.cos(a), q * Math.sin(a)); } ctx.closePath(); }
    else if (tipo === "corazon") { ctx.moveTo(0, r * .9); ctx.bezierCurveTo(-r * 1.5, -r * .2, -r * .7, -r * 1.2, 0, -r * .4); ctx.bezierCurveTo(r * .7, -r * 1.2, r * 1.5, -r * .2, 0, r * .9); }
    else if (tipo === "petalo") { ctx.ellipse(0, 0, r, r * .45, 0, 0, Math.PI * 2); }
    else if (tipo === "nota") { ctx.ellipse(0, 0, r * .55, r * .4, -.35, 0, Math.PI * 2); ctx.rect(r * .38, -r * 1.7, r * .16, r * 1.7); ctx.moveTo(r * .46, -r * 1.7); ctx.quadraticCurveTo(r * 1.3, -r * 1.4, r * 1.1, -r * .7); ctx.quadraticCurveTo(r * 1.05, -r * 1.2, r * .46, -r * 1.25); }
    else ctx.arc(0, 0, r, 0, Math.PI * 2);
  }
  function forma(ctx, tipo, x, y, tam, color, giro, alfa, borde) {
    if (alfa != null && alfa <= 0) return;
    ctx.save(); ctx.translate(x, y); if (giro) ctx.rotate(giro * Math.PI / 180); ctx.globalAlpha *= alfa == null ? 1 : Math.min(1, alfa);
    if (tipo === "anillo") { ctx.beginPath(); ctx.arc(0, 0, tam, 0, Math.PI * 2); ctx.lineWidth = borde || tam * .12; ctx.strokeStyle = color; ctx.stroke(); }
    else if (tipo === "garabato") {           // rayitas y rulitos de historieta
      const az = sembrar(Math.round(tam * 7 + (borde || 1) * 131)); ctx.beginPath(); ctx.lineWidth = tam * .16; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = color;
      let px = -tam; ctx.moveTo(px, 0);
      for (let k = 0; k < 5; k++) { const nx = px + tam * .4, alto = (az() - .5) * tam * 1.3; ctx.quadraticCurveTo(px + tam * .2, alto, nx, (az() - .5) * tam * .3); if (az() > .6) ctx.arc(nx, 0, tam * .13, 0, Math.PI * 2); px = nx; }
      ctx.stroke();
    } else { camino(ctx, tipo, tam); ctx.fillStyle = color; ctx.fill(); if (borde) { ctx.lineWidth = borde; ctx.strokeStyle = "#22205f"; ctx.stroke(); } }
    ctx.restore();
  }
  function brillo(ctx, x, y, r, color, alfa) {     // mancha de luz que se esfuma
    if (alfa <= 0 || r <= 0) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.save(); ctx.globalAlpha *= Math.min(1, alfa); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  function palabra(ctx, texto, x, y, tam, color, giro, alfa) {
    if (alfa != null && alfa <= 0) return;
    ctx.save(); ctx.translate(x, y); if (giro) ctx.rotate(giro * Math.PI / 180); ctx.globalAlpha *= alfa == null ? 1 : Math.min(1, alfa);
    ctx.font = `${tam}px Chewy, "Comic Sans MS", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round"; ctx.lineWidth = tam * .16; ctx.strokeStyle = "#22205f"; ctx.strokeText(texto, 0, 0);
    ctx.fillStyle = color; ctx.fillText(texto, 0, 0); ctx.restore();
  }
  function sembrar(s) { let a = (s >>> 0) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // ---------- lo que recibe cada efecto ----------
  function herramientas(n, datos, imagenes) {
    const m = {
      n, ANCHO, ALTO, forma, brillo, palabra, golpe, estado: {}, particulas: [],
      azar: sembrar(1000 + n),
      suave: x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); },
      rebote: x => x >= 1 ? 1 : x <= 0 ? 0 : 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2),
      // true cuando en este paso se cruza un multiplo del periodo (para golpes y cosas que pasan cada tanto)
      cada: (t, dt, periodo, desfase) => { const d = desfase || 0; return t - d >= 0 && Math.floor((t - d) / periodo) !== Math.floor((t - d - dt) / periodo); },
      cual: (t, periodo, desfase) => Math.floor((t - (desfase || 0)) / periodo),
      caja: nombre => datos.piezas.find(p => p.nombre === nombre),
      // dibuja un recorte de la hoja movido: dx, dy, giro (grados), escala, y el punto fijo (ejeX, ejeY de 0 a 1 dentro del recorte)
      pieza(ctx, nombre, o) {
        const c = m.caja(nombre), im = imagenes[nombre]; if (!c || !im) return; o = o || {};
        const ex = c.x + c.w * (o.ejeX == null ? .5 : o.ejeX), ey = c.y + c.h * (o.ejeY == null ? .5 : o.ejeY);
        ctx.save(); ctx.translate(ex + (o.dx || 0), ey + (o.dy || 0)); if (o.giro) ctx.rotate(o.giro * Math.PI / 180);
        const sx = (o.escala == null ? 1 : o.escala) * (o.escalaX == null ? 1 : o.escalaX), sy = (o.escala == null ? 1 : o.escala) * (o.escalaY == null ? 1 : o.escalaY);
        ctx.scale(sx, sy); if (o.alfa != null) ctx.globalAlpha *= Math.max(0, Math.min(1, o.alfa));
        ctx.drawImage(im, c.x - ex, c.y - ey, c.w, c.h); ctx.restore();
      },
      // aura: anillos de luz que se abren alrededor de algo
      aura(ctx, x, y, rx, ry, color, t, fuerza) {
        ctx.save(); ctx.shadowColor = color; ctx.strokeStyle = color; ctx.shadowBlur = 22;
        for (let i = 0; i < 4; i++) { const u = (t * .45 + i / 4) % 1; ctx.globalAlpha = (1 - u) * (fuerza == null ? .8 : fuerza); ctx.lineWidth = 30 * (1 - u) + 6;
          ctx.beginPath(); ctx.ellipse(x, y, rx * (1 + .4 * u), ry * (1 + .4 * u), 0, 0, 6.3); ctx.stroke(); }
        ctx.restore();
      },
      nota(x, y, color, mas) { m.soltar(Object.assign({ tipo: "nota", x, y, vx: (m.azar() - .5) * 140, vy: -200 - m.azar() * 90, vida: 3.6, tam: 34 + m.azar() * 18, color, borde: 4, vaiven: 45, ritmo: 2.4, fase: m.azar() * 6, giro: (m.azar() - .5) * 30 }, mas || {})); },
      // camino cerrado y redondeado que pasa cerca de los puntos
      curva(ctx, pts) {
        const n = pts.length, medio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], p0 = medio(pts[n - 1], pts[0]);
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
        for (let i = 0; i < n; i++) { const q = medio(pts[i], pts[(i + 1) % n]); ctx.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); }
        ctx.closePath();
      },
      // particulas: m.soltar({x, y, vx, vy, vida, tam, color, tipo, ...}) y despues m.mover(ctx, dt) en el lugar del dibujo que corresponda
      soltar(p) { m.particulas.push(Object.assign({ edad: 0, vida: 1, vx: 0, vy: 0, peso: 0, tam: 20, tipo: "punto", color: "#fff", giro: 0, vgiro: 0, crece: 0, vaiven: 0, ritmo: 3, fase: 0, freno: 0 }, p)); },
      mover(ctx, dt, capa) {
        for (const p of m.particulas) {
          if (capa != null && p.capa !== capa) continue;
          p.edad += dt; p.vy += p.peso * dt; if (p.freno) { p.vx *= Math.exp(-p.freno * dt); p.vy *= Math.exp(-p.freno * dt); }
          p.x += p.vx * dt; p.y += p.vy * dt; p.giro += p.vgiro * dt;
          const u = p.edad / p.vida; if (u >= 1) continue;
          const alfa = Math.min(1, u * 8) * Math.min(1, (1 - u) * (p.apaga || 3)) * (p.alfa == null ? 1 : p.alfa);
          const x = p.x + p.vaiven * Math.sin(p.edad * p.ritmo + p.fase), tam = p.tam * (1 + p.crece * u);
          if (p.tipo === "palabra") palabra(ctx, p.texto, x, p.y, tam, p.color, p.giro, alfa);
          else if (p.tipo === "brillo") brillo(ctx, x, p.y, tam, p.color, alfa);
          else forma(ctx, p.tipo, x, p.y, tam, p.color, p.giro, alfa, p.borde);
        }
        m.particulas = m.particulas.filter(p => p.edad < p.vida);
      },
    };
    return m;
  }

  // ---------- el borde magico de las paginas 14 y 15: ondula, lo recorre una luz, late y remata con un destello ----------
  RA.borde = (ctx, t, dt, m, PTS, color, colorDe) => {
    const C = 9, u = t % C, cx = PTS.reduce((a, p) => a + p[0], 0) / PTS.length, cy = PTS.reduce((a, p) => a + p[1], 0) / PTS.length;
    const onda = 10 + 16 * m.suave(1 - Math.abs(u - 1.5) / 1.5), late = u > 5 && u < 7.6 ? .5 + .5 * Math.sin((u - 5) * (u - 5) * 5) : 0;
    const estalla = u >= 7.6 && u < 8.6 ? (u - 7.6) : -1;
    const pts = PTS.map((p, i) => { const d = Math.hypot(p[0] - cx, p[1] - cy), r = 1 + (onda * Math.sin(t * 2.3 + i * 1.7) + 26 * late + (estalla >= 0 ? 40 * Math.sin(Math.PI * estalla) : 0)) / d; return [cx + (p[0] - cx) * r, cy + (p[1] - cy) * r]; });
    let largo = 0; for (let i = 0; i < pts.length; i++) { const q = pts[(i + 1) % pts.length]; largo += Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]); }
    ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.strokeStyle = color; ctx.shadowColor = color;
    m.curva(ctx, pts); ctx.shadowBlur = 26 + 30 * late; ctx.globalAlpha = .45 + .5 * late; ctx.lineWidth = 26 + 44 * late; ctx.stroke();
    ctx.shadowBlur = 0; ctx.globalAlpha = .9; ctx.lineWidth = 7; ctx.strokeStyle = "#fffbe0"; ctx.stroke();
    if (u > 2.4 && u < 5.6) {                                   // la luz que da la vuelta
      const v = (u - 2.4) / 3.2; ctx.setLineDash([largo * .16, largo]); ctx.lineDashOffset = -largo * v * 1.9; ctx.shadowColor = "#ffffff"; ctx.shadowBlur = 30;
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 34; ctx.globalAlpha = Math.min(1, v * 8, (1 - v) * 8); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.restore();
    if (estalla >= 0) {                                          // el destello "taran"
      const e = estalla; m.brillo(ctx, cx, cy, 900 + 900 * e, "rgba(255,252,220,.95)", .55 * (1 - e));
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#fff6b0"; ctx.lineWidth = 16; ctx.globalAlpha = Math.max(0, 1 - e);
      for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283 + .1, p = pts[Math.floor(i / 28 * pts.length)], d = Math.hypot(p[0] - cx, p[1] - cy) * 1.02, l0 = d + 30 + 260 * e, l1 = l0 + 90 + 220 * e * (i % 2 ? 1 : .6);
        const ex = (cx + Math.cos(a) * d * 1.25 - cx), ey = (cy + Math.sin(a) * d * .8 - cy), n = Math.hypot(ex, ey);
        ctx.beginPath(); ctx.moveTo(cx + ex / n * l0 * (Math.abs(Math.cos(a)) * .35 + .85), cy + ey / n * l0 * .62); ctx.lineTo(cx + ex / n * l1 * (Math.abs(Math.cos(a)) * .35 + .85), cy + ey / n * l1 * .62); ctx.stroke(); }
      ctx.restore();
    }
    if (m.cada(u, dt, C, 7.6) || (u >= 7.6 && u - dt < 7.6)) {
      for (let i = 0; i < 46; i++) { const p = pts[i % pts.length], a = Math.atan2(p[1] - cy, p[0] - cx) + (m.azar() - .5) * .8, v = 300 + m.azar() * 500;
        m.soltar({ tipo: "chispa", x: p[0], y: p[1], vx: v * Math.cos(a), vy: v * Math.sin(a), freno: 1.8, vida: 1.2 + m.azar(), tam: 26 + m.azar() * 26, color: colorDe ? colorDe(p[0]) : color, vgiro: 180 }); }
      m.golpe("grave", .8); m.golpe("campana", .3); m.golpe("campana", .2, .12);
    }
    if (m.cada(t, dt, .22)) { const p = pts[Math.floor(m.azar() * pts.length)]; m.soltar({ tipo: "chispa", x: p[0] + (m.azar() - .5) * 120, y: p[1] + (m.azar() - .5) * 120, vy: -30, vida: 1.1, tam: 16 + m.azar() * 18, color: colorDe ? colorDe(p[0]) : color }); }
    if (late && m.cada(u, dt, .5, 5)) m.golpe("suave", .45);
    if (u > 2.4 && u < 5.6 && m.cada(u, dt, .4, 2.4)) m.golpe("chispa", .08);
    m.mover(ctx, dt);
  };

  // ---------- cargar y hacer andar una pagina ----------
  const cargadas = {};
  function guion(src) { return new Promise((ok, mal) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s); }); }
  function imagen(src) { return new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src; }); }
  RA.cargar = n => cargadas[n] || (cargadas[n] = (async () => {
    const dos = String(n).padStart(2, "0");
    if (!RA.efectos[n]) await guion(`${dos}/efecto.js`);
    const datos = await (await fetch(`${dos}/piezas.json`)).json();
    const imagenes = {};
    await Promise.all(datos.piezas.map(async p => { imagenes[p.nombre] = await imagen(`${dos}/pieza_${p.nombre}.png`); }));
    return { n, efecto: RA.efectos[n], datos, imagenes };
  })());

  // Devuelve una funcion pintar(ahora_en_segundos) que dibuja la pagina n en el lienzo. empezar() la pone en cero.
  RA.animacion = (pagina, lienzo) => {
    const ctx = lienzo.getContext("2d"), k = lienzo.width / ANCHO, PASO = 1 / 30;
    let m, t, inicio = null;
    const empezar = () => { m = herramientas(pagina.n, pagina.datos, pagina.imagenes); t = 0; inicio = null; if (pagina.efecto.iniciar) pagina.efecto.iniciar(m); };
    const hasta = tiempo => {                  // avanza de a pasos fijos, asi siempre sale igual
      let pasos = 0;
      while (t + PASO <= tiempo && pasos < 600) { t += PASO; pasos++; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, lienzo.width, lienzo.height); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.globalAlpha = 1; pagina.efecto.cuadro(ctx, t, PASO, m); }
    };
    empezar();
    return { empezar, hasta, pintar(ahora) { if (inicio == null) inicio = ahora; const falta = ahora - inicio - t; if (falta > 1) inicio = ahora - t - PASO; hasta(ahora - inicio); } };
  };
})();
