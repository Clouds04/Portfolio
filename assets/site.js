// Données du candidat : à modifier ici, elles s'appliquent à tout le site.
const SITE = {
  nom: 'Dicko Daouda Mahama',
  court: 'D. Mahama',
  email: 'dickodaouda2004@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daouda-mahama-dicko-',
  github: '',
  cv: 'assets/docs/CV.pdf',
};

// Sections du portfolio (page unique à défilement) : [ancre, libellé, sections regroupées]
const NAV = [
  ['home', 'Accueil', ['home', 'explorer']],
  ['candidat', 'Profil', ['candidat', 'bts', 'cv', 'ecole']],
  ['stages', 'Stages', ['stages', 'entreprises']],
  ['competences', 'Compétences', ['competences']],
  ['e5', 'E5', ['e5']],
  ['e6', 'E6', ['e6']],
  ['projets', 'Projets', ['projets']],
  ['veille', 'Veille', ['veille']],
  ['certifications', 'Certifications', ['certifications']],
];

(function () {
  const links = NAV.map(([id, label]) =>
    `<a href="#${id}" data-nav="${id}" class="navl px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-blue-50 transition">${label}</a>`
  ).join('');

  document.getElementById('site-header').innerHTML = `
  <header id="hdr" class="bg-white/75 backdrop-blur border-b border-blue-100">
    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <a href="#home" class="font-extrabold text-slate-900 tracking-tight shrink-0">${SITE.court}<span class="text-blue-600"> · SISR</span></a>
      <nav class="hidden md:flex items-center gap-1" aria-label="Navigation principale">${links}</nav>
    </div>
    <nav id="mobile-nav" class="md:hidden flex flex-row gap-1 overflow-x-auto whitespace-nowrap border-t border-blue-100 px-3 py-1.5" style="scrollbar-width:none" aria-label="Sections du portfolio">${links}</nav>
  </header>`;

  document.getElementById('site-footer').innerHTML = `
  <footer class="border-t border-blue-100 mt-24">
    <div class="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-4 justify-between text-sm text-slate-500">
      <p>© 2027 ${SITE.nom} — Portfolio BTS SIO option SISR · Ingétis</p>
      <p class="flex gap-4">
        ${SITE.email ? `<a class="hover:text-blue-700" href="mailto:${SITE.email}">Email</a>` : ''}
        ${SITE.linkedin ? `<a class="hover:text-blue-700" href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ''}
        ${SITE.github ? `<a class="hover:text-blue-700" href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>` : ''}
        <a class="hover:text-blue-700" href="#top">Haut de page ↑</a>
      </p>
    </div>
  </footer>`;

  // Défilement fluide au clic sur une ancre (sans toucher au défilement à la molette)
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (!id) return;
    const target = (id === 'top' || id === 'home') ? null : document.getElementById(id);
    if (id !== 'top' && id !== 'home' && !target) return;
    e.preventDefault();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!target) scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id === 'top' ? location.pathname : '#' + id);
  });

  // Ombre du bandeau + section active dans le menu
  const hdr = document.getElementById('hdr');
  const navLinks = [...document.querySelectorAll('.navl')];
  const spy = () => {
    hdr.classList.toggle('scrolled', scrollY > 8);
    const y = hdr.offsetHeight + 60;
    let cur = 'home';
    const all = NAV.flatMap(([id, , group]) => group.map(g => [g, id]));
    let best = -1e9;
    all.forEach(([sec, navId]) => {
      const el = document.getElementById(sec); if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top <= y && top > best) { best = top; cur = navId; }
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) cur = NAV[NAV.length - 1][0];
    navLinks.forEach(a => {
      const on = a.dataset.nav === cur;
      a.classList.toggle('bg-blue-100', on); a.classList.toggle('text-blue-700', on); a.classList.toggle('font-semibold', on);
    });
    const m = document.getElementById('mobile-nav'); const act = m.querySelector('.font-semibold');
    if (act) { const l = act.offsetLeft - m.clientWidth / 2 + act.clientWidth / 2; if (Math.abs(m.scrollLeft - l) > 30) m.scrollTo({ left: l, behavior: 'smooth' }); }
  };
  addEventListener('scroll', spy, { passive: true }); addEventListener('resize', spy); spy();

  // Apparition en cascade des grilles
  document.querySelectorAll('.stagger').forEach(g => [...g.children].forEach((c, i) => {
    c.classList.add('reveal'); c.style.transitionDelay = (i * 90) + 'ms';
  }));

  // Apparition douce
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(el => rv.observe(el));

  // Images manquantes -> emplacement visuel
  document.querySelectorAll('img[data-ph]').forEach(img => {
    const swap = () => {
      const d = document.createElement('div');
      d.className = 'ph ' + (img.dataset.cls || '');
      d.innerHTML = `<span>🖼️ ${img.alt}<br><code class="text-slate-500">${img.getAttribute('src')}</code></span>`;
      img.replaceWith(d);
    };
    img.addEventListener('error', swap);
    if (img.complete && !img.naturalWidth) swap();
  });

  // Liens de téléchargement dont le fichier n'existe pas encore
  document.querySelectorAll('a[data-dl]').forEach(a => {
    fetch(a.getAttribute('href'), { method: 'HEAD' }).then(r => { if (!r.ok) throw 0; }).catch(() => {
      if (location.protocol === 'file:') return; // HEAD impossible en local
      a.classList.add('opacity-60');
      a.title = 'Fichier à déposer dans ' + a.getAttribute('href');
    });
  });
})();
