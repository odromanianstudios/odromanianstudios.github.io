{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const texts = [...document.querySelectorAll('[data-en]')].map(el => ({ el, ro: el.textContent, en: el.dataset.en }));
  const UI = { ro: { play: 'Joacă pe Roblox', shots: 'Capturi din', copy: 'Copiază adresa', ok: 'Copiat', no: 'Selectează adresa' },
               en: { play: 'Play on Roblox', shots: 'Screenshots from', copy: 'Copy address', ok: 'Copied', no: 'Select the address' } };
  let lang = 'ro';

  const show = l => {
    lang = l;
    document.documentElement.lang = l;
    texts.forEach(t => t.el.textContent = t[l]);
    for (const k of ['ro', 'en']) $('lang-' + k).setAttribute('aria-pressed', k === l);
    $('copy').textContent = UI[l].copy;
    $('list').innerHTML = SITE.projects.map(p => {
      const t = esc(p.title);
      const media = p.videos
        ? p.videos.map(([v, img], i) => `<video controls playsinline preload="none" poster="${esc(img)}" src="${esc(v)}" aria-label="${t}, trailer ${i + 1}"></video>`).join('')
        : p.images.map((s, i) => `<img src="${esc(s)}" alt="${i ? '' : t}" width="768" height="432" loading="lazy">`).join('');
      return `<article id="${esc(p.id)}" style="--c:${esc(p.color)};--i:${esc(p.ink)}"><div class="wrap game">
        <div class="info">${p.logo ? `<img src="${esc(p.logo)}" alt="" loading="lazy">` : ''}
          <h3>${t}</h3><p>${esc(p.text[l])}</p>
          ${p.points ? `<ul>${p.points[l].map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          ${p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">${UI[l].play}</a>` : `<p class="status">${esc(p.status[l])}</p>`}</div>
        <div class="${p.videos ? 'videos' : 'shots'}">${media}</div>
        ${p.gallery ? `<div class="strip" tabindex="0" role="region" aria-label="${UI[l].shots} ${t}"><img src="${esc(p.gallery)}" alt="${UI[l].shots} ${t}" loading="lazy"></div>` : ''}
      </div></article>`;
    }).join('');
  };
  const pick = l => { show(l); try { localStorage.setItem('od-lang', l); } catch {} };
  $('lang-ro').onclick = () => pick('ro');
  $('lang-en').onclick = () => pick('en');

  $('hero-art').innerHTML = SCENES.hero;
  // pe ecrane înguste cadrul se mută spre dreapta, ca logoul să rămână întreg
  const small = matchMedia('(max-width:900px)');
  const frame = () => $('hero-art').firstElementChild.setAttribute('viewBox', small.matches ? '270 0 1330 900' : '0 0 1600 900');
  small.addEventListener('change', frame); frame();
  $('year').textContent = new Date().getFullYear();
  $('mail').textContent = SITE.email;
  $('mail').href = 'mailto:' + SITE.email;
  $('social').innerHTML = Object.entries(SITE.social).filter(s => s[1]).map(([n, u]) => `<a href="${esc(u)}">${esc(n)}</a>`).join('');
  $('copy').onclick = async () => {
    let r = 'ok';
    try { await navigator.clipboard.writeText(SITE.email); } catch { r = 'no'; }
    $('copy').textContent = UI[lang][r];
    setTimeout(() => $('copy').textContent = UI[lang].copy, 1800);
  };

  // bandă cusută: motiv geometric în cruciulițe
  const rows = ['1000001000000', '0100010001000', '0010100011100', '0001000110110', '0010100011100', '0100010001000', '1000001000000'];
  const px = rows.flatMap((r, y) => [...r].map((v, x) => v === '1' ? `<path d="M${x * 8} ${y * 8}h7v7h-7z"/>` : '')).join('');
  const url = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="104" height="56" fill="#0b5fc4">${px}</svg>`)}")`;
  document.querySelectorAll('.stitch').forEach(e => e.style.backgroundImage = url);

  // straturile peisajului se mișcă ușor după cursor
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    const layers = document.querySelectorAll('#hero-art [data-d]');
    document.querySelector('.hero').addEventListener('pointermove', e => {
      const k = .5 - e.clientX / innerWidth;
      layers.forEach(g => g.style.transform = `translateX(${k * g.dataset.d}px)`);
    });
  }

  let saved = null;
  try { saved = localStorage.getItem('od-lang'); } catch {}
  show(saved === 'en' ? 'en' : 'ro');
}
