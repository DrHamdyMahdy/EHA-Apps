// Home: one day on the Nile. Four photographs share one stage; scrolling moves the camera and the light.
const SCENES = [ // fx, fy: point to keep in view. wl: waterline. amp: strength of the ripples.
  { f: 'day', w: 2400, h: 1597, fx: .52, fy: .5, wl: .575, amp: 1 },
  { f: 'gold', w: 2400, h: 1600, fx: .5, fy: .52, wl: 2, amp: 0 },
  { f: 'sunset', w: 2400, h: 1200, fx: .55, fy: .55, wl: .74, amp: .55 },
  { f: 'night', w: 2200, h: 1467, fx: .4, fy: .5, wl: .655, amp: .9 }];
const FS = `precision highp float;uniform sampler2D A,B;uniform vec4 ra,rb;uniform vec2 wa,wb;uniform float m,T,t,R;varying vec2 v;
vec3 ph(sampler2D s,vec4 r,vec2 w){vec2 u=r.xy+v*r.zw;float d=max(0.,u.y-w.x);if(d>0.){float k=w.y*min(1.,d*9.);float z=1./(d+.06);u.x+=k*.0022*sin(z*7.+T*1.5+sin(u.x*26.+T*.6)*1.4);u.y+=k*.0034*sin(z*11.-T*1.9+u.x*34.+sin(u.x*71.-T)*.8);}return texture2D(s,u).rgb;}
void main(){vec3 a=ph(A,ra,wa),b=ph(B,rb,wb);float l=dot(a,vec3(.3,.59,.11));float q=smoothstep(0.,1.,clamp(m*1.5-(1.-l)*.5,0.,1.));vec3 c=mix(a,b,q);
float x=mix(v.x,1.-v.x,R),day=clamp(1.-t,0.,1.),nt=clamp(t-2.,0.,1.),gd=1.-clamp(abs(t-1.),0.,1.),st=1.-clamp(abs(t-2.),0.,1.);
c=mix(c,vec3(1.),day*.86*(1.-smoothstep(.48,.66,v.y))*(1.-smoothstep(.4,1.,x)*.65));
c*=1.-gd*.6*smoothstep(.6,1.,v.y);c*=1.-st*.5*(1.-smoothstep(0.,.45,v.y));c=mix(c,vec3(.02,.06,.15),nt*.66*(1.-smoothstep(.35,.75,x)));
c*=1.-(1.-nt)*.42*smoothstep(.8,1.,v.y);gl_FragColor=vec4(c,1.);}`;
const small = Math.max(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 1.5) < 1200;
const src = (s) => `img/${s.f}-${small ? 1100 : 2000}.webp`;
let W, H, gl, U, tex, raf = 0, cards = [], mx = 0, my = 0, cx = 0, cy = 0, sp = null, vel = 0;

function initGL(cv) {
  tex = []; gl = cv.getContext('webgl', { antialias: false }); if (!gl) return;
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  U = {}; for (const n of ['A', 'B', 'ra', 'rb', 'wa', 'wb', 'm', 'T', 't', 'R']) U[n] = gl.getUniformLocation(pr, n);
  gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); cv.addEventListener('webglcontextlost', () => { gl = null; cv.style.display = 'none'; });
  const mine = gl;
  $$('.fall img').forEach((im, i) => im.decode().then(() => {
    if (gl !== mine) return;
    const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    tex[i] = x;
  }).catch(() => { gl = null; cv.style.display = 'none'; })); // e.g. opened straight from disk: the plain photographs stay
}
function rect(i, z) {
  const p = SCENES[i], s = Math.max(W / p.w, H / p.h) * z, w = W / (p.w * s), h = H / (p.h * s);
  return [clamp(p.fx - w / 2 + cx * .012, 0, 1 - w), clamp(p.fy - h / 2 + cy * .012, 0, 1 - h), w, h];
}
function size() {
  const st = $('.stage'), cv = $('#c'); if (!st) return; W = st.clientWidth; H = st.clientHeight;
  const d = Math.min(devicePixelRatio || 1, 1.5); cv.width = W * d; cv.height = H * d; gl && gl.viewport(0, 0, cv.width, cv.height);
}
const show = (s, o, dy = 0) => { const e = $(s); e.style.opacity = o; e.style.visibility = o > .01 ? 'visible' : 'hidden'; e.style.transform = `translateY(${dy}px)`; };

function frame(time) {
  raf = requestAnimationFrame(frame);
  const story = $('.story'), len = story.offsetHeight - H, past = scrollY > len + H * .85, top = $('.top');
  top.classList.toggle('solid', past); if (past && sp !== null) return;
  const raw = clamp(scrollY / len), prev = sp; sp = sp === null || RM ? raw : sp + (raw - sp) * .1;
  vel += (((sp - (prev ?? sp)) * 900) - vel) * .12; const p = sp, dir = lang === 'ar' ? -1 : 1;
  cx += (mx - cx) * .04; cy += (my - cy) * .04;
  const k = ease(inv(.1, .22, p)) + ease(inv(.4, .5, p)) + ease(inv(.74, .86, p)), i = Math.min(2, Math.floor(k)), span = [[0, .24], [.1, .5], [.4, .86], [.74, 1]];
  const z = (n) => (RM ? 1.06 : 1.05 + .26 * inv(...span[n], p)), a = rect(i, z(i)), b = rect(i + 1, z(i + 1));
  if (gl && tex[i] && (tex[i + 1] || k === i)) {
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[i + 1] || tex[i]);
    gl.uniform4f(U.ra, ...a); gl.uniform4f(U.rb, ...b); gl.uniform2f(U.wa, SCENES[i].wl, SCENES[i].amp); gl.uniform2f(U.wb, SCENES[i + 1].wl, SCENES[i + 1].amp);
    gl.uniform1f(U.m, k - i); gl.uniform1f(U.t, k); gl.uniform1f(U.R, dir < 0 ? 1 : 0); gl.uniform1f(U.T, RM ? 0 : time / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); $('#c').style.opacity = 1;
  } else $$('.fall img').forEach((im, n) => { im.style.opacity = n === 0 ? 1 : clamp(k - n + 1); });
  const r = document.documentElement.style; r.setProperty('--ink', k < 1.35 ? '#0B2350' : '#fff'); r.setProperty('--m1', k < 1 ? '#16B4C0' : '#3BE0EA'); r.setProperty('--m2', k < 1 ? '#7CCB55' : '#7BEBC0');
  show('#s1', 1 - inv(.06, .13, p), RM ? 0 : -110 * inv(.03, .13, p)); show('#s2', Math.min(inv(.22, .28, p), 1 - inv(.37, .42, p)));
  show('#s3', Math.min(inv(.46, .52, p), 1 - inv(.7, .75, p))); show('#s4', inv(.86, .92, p), RM ? 0 : 40 * (1 - inv(.86, .92, p))); $('#hint').style.opacity = 1 - inv(.02, .07, p);
  // The goal stands above the pyramids and comes closer as the camera moves in.
  const r1 = rect(1, z(1)), g1 = $('#g1'); g1.style.left = `${(.497 - r1[0]) / r1[2] * W}px`; g1.style.top = `${(.44 - r1[1]) / r1[3] * H}px`; g1.style.opacity = Math.min(inv(.15, .23, p), 1 - inv(.4, .46, p)); g1.style.transform = `translate(-50%,-100%) scale(${RM ? 1 : lerp(.45, 1.15, inv(.13, .4, p))})`;
  $('#g2').style.opacity = inv(.88, .95, p);
  const m = $('.mark'), hide = inv(.07, .16, p), back = inv(.8, .9, p);
  m.style.transform = `translate(${W < 820 ? 0 : -back * 10 * dir}vw,${lerp(0, -115, hide) * (1 - back) * H / 100}px)`; m.style.filter = back > 0 ? `drop-shadow(0 6px ${26 * back}px rgb(35 202 214/${.8 * back}))` : '';
  const inn = inv(.46, .6, p), out = inv(.7, .8, p), turn = (inv(.54, .71, p) - .5) * 2, cw = cards[0].offsetWidth, R = Math.max(W * 1.15, 900), step = cw * 1.02 / R;
  const reach = Math.max(.02, (2.5 * step * R + cw * .62 - W / 2) / R); // on narrow screens the fan turns far enough to show every card
  const tilt = RM ? 0 : clamp(vel, -9, 9);
  cards.forEach((c, n) => {
    const q = RM ? (inn > .1 ? 1 : 0) : 1 - Math.pow(1 - clamp(inn * 1.9 - n * .18), 3), o = RM ? (out > .1 ? 1 : 0) : ease(out), an = ((n - 2.5) * step - turn * reach) * dir, yy = H * .33 + R - Math.cos(an) * R;
    c.style.visibility = q > 0 && o < 1 ? 'visible' : 'hidden';
    c.style.transform = `translate(${Math.sin(an) * R}px,${lerp(H * 1.15, yy, q) - o * H * 1.3 * (1 + n % 3 * .12)}px) rotate(${an * 57.3 + (1 - q) * (n % 2 ? 14 : -14) - tilt * dir}deg)`;
  });
}

function listHTML(q = '') {
  const s = q.trim().toLowerCase(), hit = APPS.filter((a) => !s || [a.name, a.en.tag, a.ar.tag, STATUS[a.status].en, STATUS[a.status].ar].join(' ').toLowerCase().includes(s));
  return hit.map((a) => `<li><a href="${page(a)}">${glyph(a.glyph)}<div><h3><bdi>${a.name}</bdi></h3><p>${a[lang].tag}</p></div>${status(a)}</a></li>`).join('') || `<li class="none">${t('noMatch')}</li>`;
}

function start() {
  cancelAnimationFrame(raf); setLang(t('metaTitle')); const y = scrollY;
  document.body.innerHTML = `${headerHTML()}<main id="main"><div class="story"><span class="anchor" id="apps" style="top:59%"></span><span class="anchor" id="downloads" style="top:85%"></span><div class="stage">
    <div class="fall" aria-hidden="true">${SCENES.map((s, i) => `<img src="${src(s)}" alt="" style="opacity:${i ? 0 : 1}"${i ? '' : ' fetchpriority="high"'}>`).join('')}</div><canvas id="c" aria-hidden="true" style="opacity:0"></canvas>
    <img class="goal" id="g1" src="img/vision2030.webp" alt="${t('goalAlt')}"><img class="goal" id="g2" src="img/vision2030-light.webp" alt="">${emblem('mark')}
    <section class="scene" id="s1"><h1>${t('h1')}</h1><p>${t('lead')}</p></section><section class="scene" id="s2"><h2>${t('goal')}</h2></section><section class="scene" id="s3"><h2>${t('fan')}</h2></section>
    ${APPS.map((a, i) => `<a class="card c${i}" href="${page(a)}">${glyph(a.glyph)}<strong><bdi>${a.name}</bdi></strong><small>${STATUS[a.status][lang]}</small></a>`).join('')}
    <section class="scene" id="s4"><h2>${t('night')}</h2><ul>${APPS.filter((a) => a.status === 'stable').map((a) => `<li>${glyph(a.glyph)}<strong><bdi>${a.name}</bdi></strong>${status(a)}<span class="magnet"><a class="btn light" href="${page(a)}#download">${ICON.down}${t('getIt')}<span class="vh"> ${a.name}</span></a></span></li>`).join('')}</ul></section>
    <div class="strip"><span id="hint">${t('hint')}</span><span>${t('trial')}</span></div></div></div>
    <section class="sec about" id="about"><div><h2>${t('aboutH')}</h2><p>${t('about1')}</p><p>${t('about2')}</p></div><figure><img src="img/vision2030.webp" width="388" height="428" loading="lazy" alt="${t('goalAlt')}"></figure></section>
    <section class="sec all"><div class="head"><h2>${t('allH')}</h2><label class="find"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16.500 16.500 4 4"/></svg><span class="vh">${t('search')}</span><input type="search" placeholder="${t('search')}" autocomplete="off"></label></div><ul class="rows" aria-live="polite">${listHTML()}</ul></section></main>${footerHTML()}`;
  cards = $$('.card'); $('.find input').addEventListener('input', (e) => { $('.find').classList.toggle('has', !!e.target.value); $('.rows').innerHTML = listHTML(e.target.value); });
  initGL($('#c')); size(); scrollTo(0, y); raf = requestAnimationFrame(frame);
}
addEventListener('resize', size); addEventListener('pointermove', (e) => { mx = e.clientX / W - .5; my = e.clientY / H - .5; });
start(); if (location.hash) $(location.hash)?.scrollIntoView();
