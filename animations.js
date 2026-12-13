(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 1020px)');
  const header = document.querySelector('.site-header');
  const menu = header.querySelector('.menu-toggle');
  const backTop = document.querySelector('.back-top');
  const progress = header.querySelector('.reading-progress');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
  }

  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
  mobile.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
  });
  header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) setMenu(false);
  });

  // Tous les motifs sont purement décoratifs. Les anneaux restent vides.
  function ornament(host, name, viewBox, artwork) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('class', 'filigree ' + name);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = artwork;
    for (const path of svg.querySelectorAll('path')) path.setAttribute('pathLength', '1');
    host.append(svg);
    return svg;
  }

  function ring(x, y, radius) {
    return `<g class="ring" transform="translate(${x} ${y})">
      <circle r="${radius}"/><circle r="${radius - 3}"/>
    </g>`;
  }

  function pair(branch) {
    return `<g>${branch}</g><g transform="scale(-1 1)">${branch}</g>`;
  }

  function leaf(x, y, angle, scale) {
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">
      <path class="blade" d="M0 0Q-16 -21 5 -51Q13 -16 0 0Z"/>
      <path d="M0 0Q-4 -21 5 -51"/>
    </g>`;
  }

  // Branches et nervures placées à la main autour du cadre du portrait.
  const sprig = `
    <path d="M148 432C260 380 154 256 260 155Q288 127 288 90"/>
    <path d="M184 398C266 317 156 243 222 132Q234 112 233 76"/>
    <path d="M199 359C219 282 305 313 313 202"/>
    <path d="M198 360Q207 318 263 290Q288 277 289 240"/>
    <path d="M207 260C236 197 325 229 333 136"/>
    <path d="M220 218C229 179 207 161 257 104"/>
    <path d="M246 207Q309 175 309 140"/>
    <path d="M196 309C156 235 215 174 195 118Q184 86 200 59"/>
    <path d="M203 357C201 413 301 364 310 308"/>
    <path class="hairline" d="M163 428C270 384 280 322 255 269S224 190 288 142"/>
    <path class="hairline" d="M170 341C169 221 357 294 354 151M160 261C220 126 116 102 189 15"/>
    ${leaf(219, 217, 39, .87)}${leaf(231, 184, 20, .58)}
    ${leaf(262, 153, 1, .84)}${leaf(281, 126, 41, .67)}
    ${leaf(198, 155, -11, .65)}${leaf(216, 144, 1, .65)}
    ${leaf(233, 86, -24, .81)}${leaf(217, 120, 27, .7)}
    ${leaf(285, 193, 21, .5)}${leaf(311, 180, 51, .87)}
    ${leaf(229, 313, 12, 1.12)}${leaf(253, 297, 32, .76)}
    ${leaf(289, 270, 7, .83)}${leaf(307, 245, 33, .85)}
    ${leaf(201, 364, 33, 1.2)}${leaf(226, 383, 46, .95)}
    ${leaf(270, 367, 24, .58)}${leaf(292, 347, 54, .93)}
    ${ring(288, 84, 6)}${ring(313, 196, 6)}
    <g class="buds">
      <circle cx="200" cy="59" r="2"/><circle cx="333" cy="136" r="2.4"/>
      <circle cx="310" cy="308" r="2"/><circle cx="257" cy="104" r="1.8"/>
      <circle cx="289" cy="240" r="1.7"/><circle cx="309" cy="140" r="1.6"/>
    </g>`;

  const portrait = document.querySelector('.hero-portrait-card');
  if (portrait) {
    const halo = `<path d="M177 389V168A177 177 0 0 0 0 -9"/>
      <path class="hairline" d="M189 267V168A189 189 0 0 0 11 -21"/>
      <path d="M12 -21Q84 -22 131 20Q160 46 159 84"/>
      <path d="M64 -14Q105 -5 144 -8T211 19"/>
      ${leaf(114,-8,64,.55)}${leaf(154,-8,76,.58)}
      <g class="buds"><circle cx="211" cy="19" r="2"/></g>`;
    ornament(portrait, 'canopy', '-370 -55 740 555',
      pair(halo + '<g class="bough">' + sprig + '</g>') + ring(0, -21, 10));
  } else {
    ornament(document.querySelector('.page-hero'), 'canopy-small', '142 20 235 420', sprig);
  }

  const flourish = `
    <path d="M12 0C48 0 48 -22 77 -22C99 -22 98 1 82 1C70 1 71 -12 80 -12"/>
    <path d="M12 0C57 0 62 25 103 10S161 0 220 0"/>
    <path d="M63 9C108 32 115 -15 158 -8T228 0"/>
    <path class="hairline" d="M92 -10Q126 9 179 0H330"/>
    ${leaf(40,-6,57,.48)}${leaf(110,6,92,.42)}
    <g class="buds"><circle cx="165" cy="0" r="1.7"/><circle cx="230" r="1.6"/></g>`;
  document.querySelectorAll('.ornament-divider').forEach(divider => {
    ornament(divider, 'scrollwork', '-335 -32 670 64', pair(flourish) + ring(0, 0, 9));
  });

  const root = `
    <path d="M14 0H68L95 27H185L200 12H264L286 34H380"/>
    <path d="M33 8H63L94 39H147L162 54H240"/>
    <path d="M89 9L111 17H181L198 0H312L322 10H420"/>
    <path d="M14 0L42 28H65L104 67H160"/>
    ${ring(387,34,6)}${ring(247,54,6)}${ring(167,67,6)}`;
  ornament(document.querySelector('.site-footer'), 'roots', '-420 -15 840 95',
    pair(root) + ring(0, 0, 11));
  const skills = document.querySelector('.skills-section');
  if (skills) {
    for (const side of ['left', 'right']) {
      ornament(skills, 'roots-side ' + side, '0 -15 420 95', root);
    }
  }

  // Un segment par section pour suivre la hauteur réelle du contenu.
  const sections = document.querySelectorAll('.profile > section');
  const threadShapes = [
    '<path d="M0 93Q0 68 -17 51T-25 8M0 73Q3 51 18 42T24 12M-12 57L-11 20"/>',
    '<path d="M0 14C0 56 24 33 24 61C24 82 3 71 16 60M0 94C0 53 -24 69 -24 43C-24 23 0 29 -15 40"/>',
    '<path d="M0 14C0 58 -24 42 -24 66Q-24 92 0 94M0 94L21 73V48L8 35V14"/>',
    '<path d="M0 14L18 32V74L0 94M0 14L-12 26V56L-24 68V88"/>'
  ];
  sections.forEach((section, index) => {
    const rail = document.createElement('div');
    rail.className = 'thread';
    rail.setAttribute('aria-hidden', 'true');
    section.append(rail);
    const line = ornament(rail, 'thread-line', '0 0 2 100', '<path d="M1 0V100"/>');
    line.setAttribute('preserveAspectRatio', 'none');
    ornament(rail, 'thread-node', '-30 0 60 108', threadShapes[index] + ring(0, 104, 8));
  });

  const cards = document.querySelectorAll('.card, .skill-box, .legal-card, .feed-panel, .competence-item');
  cards.forEach(card => {
    const index = Array.from(card.parentElement.children).indexOf(card);
    card.style.setProperty('--delay', index * 70 + 'ms');
  });

  const targets = document.querySelectorAll(
    '.filigree, .card, .skill-box, .legal-card, .feed-panel, .competence-item, .synthesis-banner, .section-header, .quick-stat'
  );
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        reveal.unobserve(entry.target);
      }
    });
    targets.forEach(target => {
      target.classList.add('reveal');
      reveal.observe(target);
    });
    reduced.addEventListener('change', () => {
      reveal.disconnect();
      targets.forEach(target => target.classList.remove('reveal'));
    }, { once: true });
  }

  if (sections.length && 'IntersectionObserver' in window) {
    const highlight = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('in-view', entry.isIntersecting);
      }
    }, { rootMargin: '-10% 0px -15%' });
    sections.forEach(section => highlight.observe(section));
  }

  document.querySelectorAll('.card, .skill-box').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (reduced.matches || event.pointerType !== 'mouse') return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (event.clientX - bounds.left) + 'px');
      card.style.setProperty('--mouse-y', (event.clientY - bounds.top) + 'px');
    });
  });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
    header.querySelector('.brand').focus({ preventScroll: true });
  });

  let pending = false;
  function updateScroll() {
    pending = false;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    progress.style.transform = 'scaleX(' + ratio + ')';
    backTop.hidden = window.scrollY < 380;
  }
  function queueScroll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll);
  if ('ResizeObserver' in window) new ResizeObserver(queueScroll).observe(document.body);
  updateScroll();
})();
