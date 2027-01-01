// One app page. The shell (lab.html, roster.html, ...) names the app in <body data-app>.
const app = APPS.find((a) => a.id === document.body.dataset.app);
let file = 0;

function ringHTML() {
  const n = APPS.indexOf(app), side = lang === 'ar' ? 0 : 180, d = lang === 'ar' ? -1 : 1;
  const ticks = Array.from({ length: 180 }, (_, i) => { const a = i / 180 * 6.28319, b = i % 30 ? .8 : 2.2; return `M${100 + 82 * Math.cos(a)} ${100 + 82 * Math.sin(a)}L${100 + (82 - b) * Math.cos(a)} ${100 + (82 - b) * Math.sin(a)}`; }).join('');
  return `<nav class="ring" aria-label="${t('menu')}"><svg class="lines" viewBox="0 0 200 200" fill="none" stroke="#8C6A4A" stroke-width=".45" aria-hidden="true"><circle cx="100" cy="100" r="99"/><circle cx="100" cy="100" r="66"/><path stroke-width=".3" d="${ticks}"/></svg><div class="core ${app.glyph}">${glyph(app.glyph).replace(/<(path|rect) /g, '<$1 pathLength="1" ')}</div>${APPS.map((a, i) => {
    const r = (side + (i - n) * 60 * d) * Math.PI / 180;
    return `<a class="stn" href="${page(a)}" title="${a.name}" aria-label="${a.name}"${a === app ? ' aria-current="page"' : ''} style="left:${50 + 41.25 * Math.cos(r)}%;top:${50 + 41.25 * Math.sin(r)}%">${glyph(a.glyph)}</a>`;
  }).join('')}</nav>`;
}
const fileHTML = () => {
  const f = app.files[file], ios = f.kind === 'ios';
  return `<dl>${ios ? '' : `<div><dt>${t('size')}</dt><dd><bdi>${f.mb} MB</bdi></dd></div><div><dt>${t('version')}</dt><dd>${app.version || '2.0.0'}</dd></div>`}<div><dt>${t('system')}</dt><dd>${t(f.kind)}</dd></div></dl>
  <span class="magnet"><a class="btn light${ios ? '" target="_blank" rel="noopener' : ' dl'}" href="${f.url}">${ios ? '' : ICON.down}<span>${t(ios ? 'openIos' : 'getIt')}</span></a></span>${ios ? `<p>${t('noDl')}</p>` : ''}`;
};
const steps = ([h, list]) => `<h3>${h}</h3><ol>${list.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const helpHTML = () => ({ ios: () => t('iosHelp').map(steps).join(''), apk: () => steps([t('apkH'), t('apkSteps')]) }[app.files[file].kind] || (() => ''))();
const glide = () => { const b = $('.seg [aria-pressed=true]'); if (b) { const i = $('.seg i'); i.style.width = `${b.offsetWidth}px`; i.style.transform = `translateX(${b.offsetLeft}px)`; } };

function start() {
  setLang(`${app.name} | ${t('title')}`); const x = app[lang], y = scrollY;
  const getIt = app.files ? `<section class="sec get" id="download"><div class="in"><div><h2>${t('getIt')} <bdi>${app.name}</bdi></h2><div class="seg" role="group" aria-label="${t('getIt')}"><i></i>${app.files.map((f, i) => `<button type="button" data-file="${i}" aria-pressed="${i === file}">${f[lang]}</button>`).join('')}</div><div id="file" aria-live="polite">${fileHTML()}</div></div>
    <div id="help">${helpHTML()}</div></div></section>` : '';
  document.body.innerHTML = `${headerHTML(app.id)}<main id="main"><section class="hero"><div class="txt"><h1><bdi>${app.name}</bdi></h1><p class="tag">${x.tag}</p>${status(app)}
    ${app.files ? `<div class="cta"><span class="magnet"><a class="btn" href="#download">${ICON.down}${t('getIt')}</a></span>${app.web ? `<a class="btn line" href="${app.web}" target="_blank" rel="noopener">${t('openWeb')}</a>` : ''}</div>` : `<p class="note">${t('progress')}</p>`}</div>${ringHTML()}</section>
    ${x.features ? `<section class="sec feat"><h2>${t('does')}</h2><ul>${x.features.map((f) => `<li>${ICON.ok}<span>${f}</span></li>`).join('')}</ul></section>` : `<section class="sec all"><h2>${t('planned')}</h2><ol class="flow">${x.steps.map((s) => `<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></section>`}
    ${app.shots ? `<section class="sec"><h2>${t(app.files ? 'inside' : 'billH')}</h2><p class="note">${t('sample')}</p><div class="shots">${app.shots.map((s) => `<figure><button type="button" aria-label="${t('zoom')}: ${s[lang]}"><img src="img/${s.src}.webp" width="${s.w}" height="${s.h}" loading="lazy" alt="${s[lang]}"></button><figcaption>${s[lang]}</figcaption></figure>`).join('')}</div></section>` : ''}
    ${getIt}</main>${footerHTML()}<dialog class="zoom"><img alt=""><button class="btn light" type="button">${t('close')}</button></dialog>`;
  $('.top').classList.add('solid');
  $$('.shots img').forEach((im) => { const ok = () => im.parentNode.classList.add('ok'); im.complete ? ok() : (im.onload = im.onerror = ok); });
  glide(); document.fonts?.ready.then(glide); scrollTo(0, y);
}
document.addEventListener('click', (e) => {
  const z = $('dialog.zoom'), s = e.target.closest('.shots button'), f = e.target.closest('[data-file]'), d = e.target.closest('.dl');
  if (s) { const a = $('img', s), b = $('img', z); b.src = a.src; b.alt = a.alt; z.showModal(); }
  else if (z.open && (e.target === z || e.target.closest('.zoom button'))) z.close();
  if (f) { file = +f.dataset.file; $$('[data-file]').forEach((b, i) => b.setAttribute('aria-pressed', i === file)); glide(); $('#file').innerHTML = fileHTML(); $('#help').innerHTML = helpHTML(); }
  if (d) { d.classList.add('done'); d.innerHTML = `${ICON.ok}<span>${t('started')}</span>`; setTimeout(() => { if (d.isConnected) { d.classList.remove('done'); d.innerHTML = `${ICON.down}<span>${t('getIt')}</span>`; } }, 5000); }
});
addEventListener('resize', glide);
start(); if (location.hash) $(location.hash)?.scrollIntoView();
