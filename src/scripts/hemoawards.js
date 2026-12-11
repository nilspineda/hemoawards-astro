import { C, GANADORES, FOTOS, PHOTO, FOTOS_CATEGORIA } from '../data/hemoawards.js';
const T = C.length + 2;
    // true = ganador al instante (revisión), sin sobre, medalla animada ni confeti.
    // false = animación completa (por defecto).
    const MODO_RAPIDO = false;
    const _finalPreview = new URLSearchParams(location.search).get('slide') === 'final';
    let i = _finalPreview ? T - 1 : 0, phase = 0, win = {}, busy = false, revealCall = null, lockCall = null;
    const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    const fotoMap = {}; Object.keys(FOTOS).forEach(k => fotoMap[norm(k)] = FOTOS[k]);
    const foto = n => fotoMap[norm(n)] || PHOTO;
    // Solo se revelan los ganadores configurados en GANADORES (sin azar).
    C.forEach((c, k) => { const j = c[4].findIndex(x => norm(x) === norm(GANADORES[k + 1] || '')); win[k + 1] = j >= 0 ? j : null; });
    const st = document.getElementById('stage'), hint = document.getElementById('hint');
    const sc = (h) => { st.innerHTML = h };
    const clearTimers = () => { if (revealCall) { revealCall.kill(); revealCall = null; } if (lockCall) { lockCall.kill(); lockCall = null; } };
    // Bloquea el avance mientras dura la animación (segundos).
    const lock = s => { busy = true; if (lockCall) lockCall.kill(); lockCall = gsap.delayedCall(s, () => { busy = false; lockCall = null; }); };
    function render() {
      clearTimers(); busy = false; gsap.killTweensOf('*'); setDuck(i === 0); duck.visible = i !== T - 1; document.getElementById('stars').style.display = i === T - 1 ? 'none' : ''; st.className = i === 0 ? 'intro' : i === T - 1 ? 'final' : '';
      if (i > 0) gsap.fromTo('#wipe', { xPercent: -150, skewX: -20 }, { xPercent: 200, skewX: -20, duration: 1.2, ease: 'power2.inOut' });
      gsap.fromTo('#frame', { scale: .96, opacity: 0 }, { scale: 1, opacity: i > 0 ? 1 : 0, duration: 1.2, ease: 'power3.out' }); document.getElementById('bar').style.width = (i / (T - 1) * 100) + '%';
      if (i === 0) {
        sc(`<div class="the"><i></i>HEMODINAMIA PRESENTA<i></i></div><div class="ol">HEMOAWARDS</div><div class="yr">2026 · El lado oscuro de hemodinamia</div><p class="sub">Porque en hemodinamia no solo tenemos talento para destapar coronarias e instalar dispositivos, también tenemos personalidades que merecen reconocimiento. Humor, cariño y recocha. Y recuerden: la excelencia también tiene su lado oscuro.</p>`);
        gsap.from('#stage>*', { y: 24, stagger: .12, duration: .45, ease: 'power3.out' });
        hint.textContent = '→ ESPACIO PARA COMENZAR';
        lock(1.2);
      } else if (i === T - 1) {
        const winners = C.map((c, k) => {
          const name = GANADORES[k + 1] || '';
          return `<div class="wcard"><img class="ph" src="${foto(name)}" alt=""><div class="wname">${name}</div><div class="wcat">${c[0]} ${c[1]}</div></div>`;
        }).join('');
        sc(`<div class="tag">Ganadores</div><h2 class="gold">¡FELICITACIONES!</h2><p class="sub">Gracias por ser el equipo más único, talentoso y, sí, un poquito oscuro. Nos vemos en los HemoAwards 2027.</p><div class="winners-grid">${winners}</div>`);
        if (MODO_RAPIDO) {
          // TEMPORAL: sin animación de entrada para revisar todos los ganadores al instante.
          hint.textContent = 'FIN · ← VOLVER';
          lock(.3);
        } else {
          gsap.from('#stage>*:not(.winners-grid)', { y: 18, stagger: .1, duration: .45, ease: 'back.out(1.7)' });
          gsap.from('.wcard', { y: 24, opacity: 0, stagger: .04, duration: .4, ease: 'back.out(1.5)' });
          boom(); hint.textContent = ''; lock(1.5);
        }
      } else {
        const [e, t, s, d, n] = C[i - 1];
        const catImg = FOTOS_CATEGORIA[i];
        const visual = catImg
          ? `<img class="cat-img" src="${catImg}" alt="${t}">`
          : `<div class="emoji">${e}</div>`;
        if (phase === 0) {
          sc(`<div class="tag">Categoría ${i} de ${C.length} · Nominados</div>${visual}<h2 class="gold">${t}</h2><div class="env" style="font-size:1rem">${s}</div><p class="desc">${d}</p><div class="grid">${n.map((x, k) => `<div class="card" data-k="${k}"><img class="ph" src="${foto(x)}" alt=""><span class="n">${k + 1}</span>${x}</div>`).join('')}</div>`);
          gsap.from('#stage>*:not(.grid)', { y: 18, stagger: .08, duration: .4, ease: 'power3.out' });
          gsap.from('.card', { y: 30, rotationX: -12, stagger: .08, delay: .15, duration: .4, ease: 'back.out(1.6)' });
          gsap.to('.card', { y: -7, repeat: -1, yoyo: true, duration: 2, stagger: .25, ease: 'sine.inOut', delay: 2.4 });
          document.querySelectorAll('.card').forEach(c => c.onclick = () => gsap.fromTo(c, { scale: 1.06 }, { scale: 1, duration: .4 }));
          hint.textContent = 'ESPACIO PARA REVELAR AL GANADOR/A · ← VOLVER';
          lock(1.0);
        } else if (MODO_RAPIDO) {
          // TEMPORAL: muestra al ganador de inmediato y sin animaciones.
          sc(`<div class="tag">${e} ${t}</div><img class="ph big" src="${foto(n[win[i]])}" alt=""><div class="winner-name gold">${n[win[i]]}</div><p class="sub">${s}</p>`);
          hint.textContent = 'ESPACIO PARA CONTINUAR';
          lock(.3);
        } else {
          sc(`<div class="env" id="e1">And the winner is…</div><div class="emoji" id="e2">✉️</div>`);
          gsap.from('#e1', { y: 18, duration: .4 });
          gsap.to('#e2', { rotation: 12, repeat: 5, yoyo: true, duration: .15, delay: .8 });
          hint.textContent = '';
          lock(4.4);
          revealCall = gsap.delayedCall(2.4, () => {
            revealCall = null;
            sc(`<div class="tag">${e} ${t}</div><img class="ph big" src="${foto(n[win[i]])}" alt=""><div class="winner-name gold">${n[win[i]]}</div><p class="sub">${s}</p><div id="medal"><svg viewBox='0 0 200 260'><defs><linearGradient id='mg' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fff3b0'/><stop offset='.5' stop-color='#d4af37'/><stop offset='1' stop-color='#7a5c10'/></linearGradient></defs><path d='M66 0h68l8 122h-84z' fill='#b3202a'/><path d='M86 0h6l2 122h-8zM108 0h6l4 122h-8z' fill='#fff'/><polygon points='100,90 118.8,144.1 176.1,145.3 130.4,179.9 147,234.7 100,202 53,234.7 69.6,179.9 23.9,145.3 81.2,144.1' fill='url(#mg)' stroke='#f6e27a' stroke-width='2'/><text x='100' y='178' text-anchor='middle' font-family='DM Serif Display,serif' font-size='17' fill='#2a1d05'>WINNER</text></svg></div>`);
            gsap.from('#stage>*:not(#medal)', { y: 18, stagger: .12, duration: .45, ease: 'elastic.out(1,.6)' });
            gsap.fromTo('#medal', { y: -320 }, { y: 0, duration: 1.5, ease: 'bounce.out', delay: .2 });
            gsap.to('#medal', { rotation: 5, transformOrigin: '50% 0', repeat: -1, yoyo: true, duration: 2.2, ease: 'sine.inOut', delay: 1.8 });
            boom(); hint.textContent = 'ESPACIO PARA CONTINUAR';
          });
        }
      }
    }
    function next() {
      if (busy) return;
      if (i > 0 && i < T - 1) {
        if (phase === 0) { if (win[i] == null) { gsap.fromTo('.grid', { x: -12 }, { x: 0, duration: .6, ease: 'elastic.out(2,.3)' }); return; } phase = 1; render(); return; }
        phase = 0;
      }
      if (i < T - 1) { i++; render(); }
    }
    function prev() { if (busy) return; if (phase === 1) { phase = 0; render(); return; } if (i > 0) { i--; phase = 0; render(); } }
    addEventListener('keydown', e => {
      if (['ArrowRight', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); if (!e.repeat) next(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); if (!e.repeat) prev(); }
    });
    let sx = 0; addEventListener('touchstart', e => sx = e.touches[0].clientX); addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (d < -60) next(); if (d > 60) prev(); });
    st.addEventListener('dblclick', next);

    /* confetti */
    const fx = document.getElementById('fx'), cx = fx.getContext('2d'); let P = [];
    function sz() { fx.width = innerWidth; fx.height = innerHeight } sz();
    function boom() { const cols = ['#f6e27a', '#d4af37', '#fff', '#b8860b']; for (let k = 0; k < 180; k++)P.push({ x: innerWidth / 2, y: innerHeight * .45, vx: (Math.random() - .5) * 22, vy: -Math.random() * 20 - 4, r: Math.random() * 6 + 3, c: cols[k % 4], a: 1, rot: Math.random() * 6 }) }
    (function loop() { cx.clearRect(0, 0, fx.width, fx.height); P = P.filter(p => p.a > 0); P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .99; p.a -= .006; p.rot += .2; cx.globalAlpha = Math.max(p.a, 0); cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); cx.restore() }); requestAnimationFrame(loop) })();

    /* three.js: golden particles + rotating star */
    const cv = document.getElementById('bg');
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const S = new THREE.Scene(), Cam = new THREE.PerspectiveCamera(60, 1, .1, 100); Cam.position.z = 8;
    const pg = new THREE.BufferGeometry(), N = 900, pos = new Float32Array(N * 3);
    for (let k = 0; k < N * 3; k++)pos[k] = (Math.random() - .5) * 30;
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xf6e27a, size: .06, transparent: true, opacity: .8 })); S.add(pts);
    const sh = new THREE.Shape(), o = 2.2, inn = .9;
    for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + Math.PI / 2, r = k % 2 ? inn : o; k ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r) }
    const star = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .5, bevelEnabled: true, bevelSize: .1, bevelThickness: .1 }), new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 1, roughness: .25, transparent: true, opacity: .22 }));
    star.visible = false; S.add(star);
    S.add(new THREE.AmbientLight(0xffffff, .6)); const dl = new THREE.DirectionalLight(0xfff0b0, 2); dl.position.set(3, 4, 5); S.add(dl);
    const pm = new THREE.PMREMGenerator(R), es = new THREE.Scene(); es.background = new THREE.Color(0x1a1006);
    [[0, 6, 0, 8, .2, 8, 0xffffff], [-6, 1, 2, .2, 6, 3, 0xffd27a], [6, 0, -2, .2, 6, 3, 0xff9a3c], [0, -4, 4, 6, .2, 2, 0xffe9a8], [0, 2, -6, 8, 4, .2, 0xfff4d0]].forEach(([x, y, z, w, h, d, c]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); es.add(m) });
    S.environment = pm.fromScene(es).texture;
    const gm = new THREE.MeshStandardMaterial({ color: 0xe8b830, metalness: 1, roughness: .16, envMapIntensity: 1.5 }), dk = new THREE.MeshStandardMaterial({ color: 0x1a1206, metalness: .6, roughness: .3 });
    const duck = new THREE.Group(), sp = new THREE.SphereGeometry(1, 48, 32);
    const add = (g, x, y, z, sx, sy, sz, rz, m) => { const o = new THREE.Mesh(g, m || gm); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.z = rz || 0; duck.add(o) };
    add(sp, 0, 0, 0, 1.5, 1.05, 1.05); add(sp, 1.0, .9, 0, .75, .95, .7); add(sp, 1.15, 1.7, 0, .62, .62, .58); add(sp, 1.95, 1.55, 0, .5, .14, .32, -.1);
    add(new THREE.ConeGeometry(.5, 1.3, 32), -1.7, .5, 0, .7, 1, .7, Math.PI / 2 - .4);
    add(sp, -.1, .15, .78, 1, .55, .25, .2); add(sp, -.1, .15, -.78, 1, .55, .25, .2);
    add(sp, 1.5, 1.85, .36, .08, .08, .08, 0, dk); add(sp, 1.5, 1.85, -.36, .08, .08, .08, 0, dk);
    add(new THREE.CylinderGeometry(1.7, 1.9, .3, 64), 0, -1.35, 0, 1, 1, 1);
    duck.position.set(4.6, -.6, 0); duck.scale.setScalar(1.35); S.add(duck);
    let dt = { x: 4.6, y: -.6, s: 1.35 };
    const cn = 1600, cp = new Float32Array(cn * 3); for (let k = 0; k < cn;) { const x = (Math.random() - .5) * 6, y = (Math.random() - .5) * 6; if (x * x + y * y < 9 && (x - 1) * (x - 1) + (y - .7) * (y - .7) > 7) { cp[k * 3] = x; cp[k * 3 + 1] = y; cp[k * 3 + 2] = (Math.random() - .5) * .5; k++ } }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(cp, 3));
    const cres = new THREE.Points(cg, new THREE.PointsMaterial({ color: 0xf6e27a, size: .05, transparent: true, opacity: .9 })); cres.position.set(-5.5, 2.8, -3); S.add(cres);
    function setDuck(big) { const w = innerWidth > innerHeight * 1.1; dt = big ? (w ? { x: 4.6, y: -.4, s: 1.35 } : { x: 0, y: -3.1, s: .8 }) : (w ? { x: 6.6, y: -2.6, s: .5 } : { x: 2.8, y: -4, s: .35 }) }
    function rs() { R.setSize(innerWidth, innerHeight); Cam.aspect = innerWidth / innerHeight; Cam.updateProjectionMatrix(); sz() } rs(); addEventListener('resize', rs);
    let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5 });
    (function a(t) { pts.rotation.y += .0007; pts.rotation.x += .0003; cres.rotation.z += .002; cres.material.size = .05 + Math.sin(t / 300) * .015; duck.rotation.y = Math.PI + Math.sin(t / 1400) * .55; duck.position.x += (dt.x - duck.position.x) * .05; duck.position.y += (dt.y + Math.sin(t / 900) * .08 - duck.position.y) * .05; duck.scale.setScalar(duck.scale.x + (dt.s - duck.scale.x) * .05); Cam.position.x += (mx * 2 - Cam.position.x) * .03; Cam.position.y += (-my * 2 - Cam.position.y) * .03; Cam.lookAt(0, 0, 0); R.render(S, Cam); requestAnimationFrame(a) })(0);
    (() => { let p = ''; for (let k = 0; k < 16; k++) { p += `<path d="M0 ${290 + k * 6} Q 380 ${470 + k * 7} 780 760" stroke="url(#sg)" stroke-width="1"/><path d="M1280 ${350 + k * 5} Q 1000 ${440 + k * 6} 640 730" stroke="url(#sg)" stroke-width="1"/>` } document.getElementById('str').insertAdjacentHTML('beforeend', p) })();
    (() => { let h = ''; for (let k = 0; k < 22; k++) { const s = 6 + Math.random() * 26; h += `<i class="bk" style="left:${Math.random() * 100}%;bottom:-40px;width:${s}px;height:${s}px;animation-duration:${9 + Math.random() * 14}s;animation-delay:-${Math.random() * 20}s"></i>` } for (let k = 0; k < 18; k++) { h += `<i class="sk" style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-duration:${2 + Math.random() * 3}s;animation-delay:-${Math.random() * 4}s"></i>` } document.getElementById('amb').innerHTML = h })();
    render();
