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

  // ---------- el borde magico de las paginas 14 y 15 ----------
  // Nada de lineas: brillantina que titila alrededor del dibujo, un resplandor que respira, cometas que dan la vuelta dejando estela,
  // polvo de luz que sube desde el tambor y, cada tanto, un estallido de estrellas y rayos.
  RA.bordeIniciar = m => { m.estado.brillantina = Array.from({ length: 150 }, () => ({ a: m.azar() * 6.283, d: (m.azar() - .5) * 190, f: m.azar() * 6.283, r: 16 + m.azar() * 34, v: 1.6 + m.azar() * 2.6, c: Math.floor(m.azar() * 97) })); };
  RA.borde = (ctx, t, dt, m, o) => {
    const C = 5, u = t % C, estalla = u < 1.1 && t > C - .01 ? u / 1.1 : -1, late = .5 + .5 * Math.sin(t * 2.4), crece = 1 + .018 * Math.sin(t * 2.4) + (estalla >= 0 ? .05 * Math.sin(Math.PI * estalla) : 0);
    const punto = (a, d) => { const c = Math.cos(a), s = Math.sin(a), e = 2 / 2.8, k = crece + (d || 0) / o.rx;                 // ovalo "cuadradito", como el dibujo
      return [o.cx + o.rx * k * Math.sign(c) * Math.pow(Math.abs(c), e), o.cy + o.ry * (crece + (d || 0) / o.ry) * Math.sign(s) * Math.pow(Math.abs(s), e)]; };
    const color = (x, n) => { const lista = o.coloresIzq && x < o.cx ? o.coloresIzq : o.colores; return lista[n % lista.length]; };
    // el resplandor que respira
    for (let i = 0; i < 44; i++) { const [x, y] = punto(i / 44 * 6.283); m.brillo(ctx, x, y, 210 + 60 * late, color(x, i % 2 ? 0 : 2), .13 + .12 * late + (estalla >= 0 ? .3 * (1 - estalla) : 0)); }
    // polvo de luz que sube desde el tambor hasta el dibujo
    if (m.cada(t, dt, .06)) m.soltar({ tipo: "chispa", x: o.tambor[0] + (m.azar() - .5) * 260, y: o.tambor[1], vx: (m.azar() - .5) * 120, vy: -330 - m.azar() * 220, vida: 1.5 + m.azar() * .8, tam: 14 + m.azar() * 22, color: o.colores[Math.floor(m.azar() * o.colores.length)], vaiven: 60, ritmo: 3, fase: m.azar() * 6, vgiro: 200 });
    // la brillantina
    for (const b of m.estado.brillantina) { const a = Math.pow(Math.max(0, Math.sin(t * b.v + b.f)), 3), [x, y] = punto(b.a + t * .05, b.d);
      if (a > .02) { m.brillo(ctx, x, y, b.r * 2.2, color(x, b.c), .5 * a); m.forma(ctx, "chispa", x, y, b.r * (.6 + .6 * a), "#ffffff", t * 40 + b.f * 50, a); } }
    // los cometas que dan la vuelta
    for (let k = 0; k < 3; k++) { const a = t * 1.25 + k * 2.094, [x, y] = punto(a);
      if (m.cada(t, dt, .025, k * .008)) m.soltar({ tipo: "chispa", x: x + (m.azar() - .5) * 70, y: y + (m.azar() - .5) * 70, vx: (m.azar() - .5) * 60, vy: 40 + m.azar() * 60, vida: .9 + m.azar() * .5, tam: 20 + m.azar() * 26, color: color(x, k + Math.floor(m.azar() * 3)), vgiro: 240 });
      m.brillo(ctx, x, y, 230, "rgba(255,252,225,1)", .85); m.forma(ctx, "chispa", x, y, 95 + 20 * Math.sin(t * 9 + k), "#ffffff", t * 120, 1); m.forma(ctx, "estrella", x, y, 34, color(x, k + 1), t * 200, 1); }
    // el estallido
    if (m.cada(t, dt, C)) {
      for (let i = 0; i < 90; i++) { const a = m.azar() * 6.283, [x, y] = punto(a), v = 260 + m.azar() * 620, dir = Math.atan2(y - o.cy, x - o.cx) + (m.azar() - .5) * .9;
        m.soltar({ tipo: i % 3 ? "chispa" : "estrella", x, y, vx: v * Math.cos(dir), vy: v * Math.sin(dir), freno: 1.7, peso: 120, vida: 1.3 + m.azar() * 1.1, tam: i % 3 ? 26 + m.azar() * 34 : 22 + m.azar() * 16, color: color(x, i), vgiro: 260 }); }
      m.golpe("grave", .8); m.golpe("campana", .3); m.golpe("campana", .22, .12); m.golpe("chispa", .2, .25);
    }
    if (estalla >= 0) {
      m.brillo(ctx, o.cx, o.cy, o.rx * (1 + .6 * estalla), "rgba(255,252,225,.95)", .5 * (1 - estalla));
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#fff8c4"; ctx.shadowColor = "#ffe45c"; ctx.shadowBlur = 20; ctx.globalAlpha = Math.max(0, 1 - estalla);
      for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283, p0 = punto(a, 40 + 300 * estalla), p1 = punto(a, 150 + 300 * estalla + (i % 2 ? 260 : 130) * Math.sin(Math.PI * Math.min(1, estalla * 1.4)));
        ctx.lineWidth = i % 2 ? 20 : 12; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }
      ctx.restore();
    }
    m.mover(ctx, dt);
    if (m.cada(t, dt, .62)) m.golpe("suave", .3); if (m.cada(t, dt, .31, .1)) m.golpe("chispa", .05);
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
