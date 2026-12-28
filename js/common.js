const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LANG_KEY = 'eha-apps-lang';
let lang = new URLSearchParams(location.search).get('lang');
if (lang !== 'ar' && lang !== 'en') { try { lang = localStorage.getItem(LANG_KEY); } catch {} }
if (lang !== 'ar') lang = 'en';
const t = (k) => T[lang][k];
const page = (a) => `${a.id}.html`;
const status = (a) => `<span class="st ${a.status}">${STATUS[a.status][lang]}</span>`;
const ICON = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0 4.500-4.500M12 15l-4.500-4.500M5 20h14"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>',
};

const headerHTML = (current) => `<a class="skip" href="#main">${t('skip')}</a><header class="top"><div class="bar">
  <a class="brand" href="index.html" aria-label="${t('home')}"><img src="img/seal.webp" width="46" height="46" alt=""><span>${t('title')}</span></a>
  <a class="link hide" href="index.html#about">${t('about')}</a><a class="link hide" href="index.html#downloads">${t('downloads')}</a>
  <div class="pop"><button class="link" type="button" aria-expanded="false" aria-controls="apps-menu">${t('apps')}</button><nav class="panel" id="apps-menu" aria-label="${t('menu')}">${APPS.map((a) =>
    `<a href="${page(a)}"${a.id === current ? ' aria-current="page"' : ''}>${glyph(a.glyph)}<span><bdi>${a.name}</bdi><small>${STATUS[a.status][lang]}</small></span></a>`).join('')}</nav></div>
  <button class="sw" type="button" data-on="${lang}" lang="${lang === 'en' ? 'ar' : 'en'}" aria-label="${t('langLabel')}"><i></i><span>EN</span><span>ع</span></button>
</div></header>`;

const footerHTML = () => `<footer><div class="f1">
  <div class="org"><img src="img/seal.webp" width="72" height="72" loading="lazy" alt=""><p><b>${t('eha')}</b><span>${t('country')}</span></p></div>
  <section><h2>${t('siteH')}</h2><ul><li><a href="index.html">${t('homeLink')}</a></li><li><a href="index.html#about">${t('about')}</a></li><li><a href="index.html#apps">${t('apps')}</a></li><li><a href="index.html#downloads">${t('downloads')}</a></li></ul></section>
  <section><h2>${t('credit')}</h2><ul><li><b>${t('creditName')}</b></li><li>${t('creditDept')}</li><li>${t('creditPlace')}</li></ul></section>
  <section><h2>${t('contact')}</h2><ul><li><a href="mailto:${LINKS.mail}"><bdi>${LINKS.mail}</bdi></a></li><li><a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li></ul></section></div>
  <div class="f2"><span>${t('rights')}</span><strong>${t('trial')}</strong></div></footer>`;

function closeMenu(focus) {
  const p = $('.pop.open'); if (!p) return;
  p.classList.remove('open'); const b = $('button', p); b.setAttribute('aria-expanded', 'false'); if (focus) b.focus();
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('.pop > button');
  if (b) { const open = !b.parentNode.classList.contains('open'); closeMenu(); if (open) { b.parentNode.classList.add('open'); b.setAttribute('aria-expanded', 'true'); } return; }
  if (!e.target.closest('.panel') || e.target.closest('.panel a')) closeMenu();
  if (e.target.closest('.sw')) {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    const sw = $('.sw'); sw.dataset.on = lang;
    setTimeout(() => { start(); $('.sw').focus({ preventScroll: true }); }, RM ? 0 : 260); // let the thumb finish its glide
  }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(true); });
document.addEventListener('focusin', (e) => { if (!e.target.closest('.pop')) closeMenu(); });

// Magnetic buttons lean a few pixels towards the pointer (mouse only).
document.addEventListener('pointermove', (e) => {
  if (RM || e.pointerType !== 'mouse') return;
  $$('.magnet').forEach((m) => {
    const b = m.firstElementChild, r = m.getBoundingClientRect(), on = m.matches(':hover');
    b.style.transform = on ? `translate(${(e.clientX - r.left - r.width / 2) * .16}px,${(e.clientY - r.top - r.height / 2) * .24}px)` : '';
  });
});

function setLang(title) {
  const h = document.documentElement; h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = title;
}
