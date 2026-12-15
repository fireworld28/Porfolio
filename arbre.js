// Une seule moitié de chaque motif est dessinée. Le SVG reflète l’autre moitié.
const motifs = [
  {
    nom: 'limbus',
    traits: `
      <path d="M0 245L9 187L47 142L93 62L134 -8L159 -102L218 -169L237 -264L316 -371"/>
      <path d="M40 151L123 79L158 21L267 -73L350 -118L448 -212L537 -379"/>
      <path d="M112 88L237 42L312 -7L418 -37L538 -126L705 -182L832 -264"/>
      <path d="M3 216L46 171L155 117L218 73L382 38L506 -10L633 -32L825 -112"/>
      <path d="M150 119L292 83L364 58L491 50L626 5L680 -33L823 -66"/>
      <path d="M14 177L18 120L68 78L101 1L104 -82L71 -133L86 -252"/>
      <path d="M91 66L122 -42L115 -148L172 -231L179 -342M121 82L166 -9L240 -138L321 -214L337 -320"/>
      <path d="M266 -72L338 -166L378 -264L505 -366M351 -119L524 -211L656 -336"/>
      <path d="M234 43L262 15L325 -17L374 -59L488 -111L616 -216"/>
      <path d="M427 -43L546 -77L650 -156L839 -193M488 -3L563 -63L746 -111L826 -180"/>
      <path d="M491 50L605 47L694 11L841 -3M313 -7L350 -54L423 -100L461 -160"/>
      <path class="fin" d="M80 107L185 53L239 15L312 -54L400 -98L476 -176M183 106L277 92L392 83L507 55M101 1L43 -81L20 -205M196 -34L212 -107L295 -209"/>
      <path class="fin" d="M299 55L435 24L549 20L656 -14M116 -103L59 -222L68 -347M256 33L409 -18L587 -106L692 -123"/>
      <path class="pousse" d="M1 197L51 160L154 117L274 101L384 69L509 58L606 32L726 19L822 -19"/>
      <path class="pousse" d="M118 83L183 23L251 -5L292 -49L366 -80L424 -139L531 -191"/>
      <path class="pousse" d="M45 145L94 70L155 0L191 -70L266 -161L289 -268"/>
      <circle cx="605" cy="47" r="2.3"/><circle cx="267" cy="-73" r="2.6"/><circle cx="158" cy="21" r="1.8"/>`
  },
  {
    nom: 'ruina',
    traits: `
      <path d="M0 243C0 122 199 125 185 -43S83 -235 0 -308"/>
      <path d="M8 203C87 31 320 158 356 -49C385 -212 186 -179 230 -73C249 -27 325 -36 299 -89"/>
      <path d="M118 132C287 36 416 150 566 53C746 -64 538 -271 448 -139C367 -21 546 14 525 -78Q517 -102 493 -93"/>
      <path d="M279 87C371 62 486 111 478 212C470 305 319 279 353 201C363 178 395 177 406 198"/>
      <path d="M510 80C622 124 613 286 751 243C849 213 802 73 726 119C693 139 709 177 737 167"/>
      <path d="M62 149C192 61 297 188 214 245C158 283 130 225 160 204"/>
      <path d="M103 112C233 -43 65 -52 127 -187C201 -348 410 -291 370 -196Q346 -145 300 -189"/>
      <path d="M421 82C643 39 570 -270 718 -251C839 -236 761 -86 709 -154"/>
      <path d="M528 75C666 63 714 -69 828 -12"/>
      <path class="fin" d="M28 166C121 74 246 113 323 48S318 -161 265 -132M360 80C477 90 376 -153 450 -200C533 -252 555 -176 529 -161M571 68C662 93 710 1 773 14"/>
      <circle cx="478" cy="212" r="2"/><circle cx="299" cy="-89" r="2.1"/><circle cx="525" cy="-78" r="2.3"/>`
  },
  {
    nom: 'lobotomy',
    traits: `
      <path d="M0 -268V-180L112 -79V60H235V-43H352V-122H451V-210H579V-162H512V-187"/>
      <path d="M112 -54H178V-10H207V-118H284V-79H253M235 60H375V-5H319V29H344"/>
      <path d="M353 -43H489V34H596V-96H656V-49H625M488 -43V-101H552V-65H525"/>
      <path d="M596 34H711V-152H796V-89H758M711 -22H791V19H762"/>
      <path d="M112 60V104H155V144H261V214H346V174H312M374 60H457V109H551V77H527"/>
      <path d="M457 109V199H555V271H639V210H599V244M596 34V132H713V71H679V98"/>
      <path d="M0 160H68L114 205H189V298H112V249H155M285 -122V-209H230V-172H252"/>
      <path class="fin" d="M0 -214L82 -132H143V-214H193V-274M155 105H306V132H431V187M352 -21H413V-92H452M655 34V80H615V147H742V106H824"/>
      <circle cx="375" cy="60" r="2.6"/><circle cx="596" cy="34" r="2"/><circle cx="352" cy="-122" r="2.4"/>`
  }
];

// Le dessin est ancré au début des rubriques, sans ajouter de hauteur au contenu.
const sections = document.querySelectorAll('main > .section');
sections.forEach((section, index) => {
  const motif = motifs[index];
  if (!motif) return;

  const fond = document.createElement('div');
  fond.className = 'motif ' + motif.nom;
  fond.setAttribute('aria-hidden', 'true');
  fond.innerHTML = `
    <svg viewBox="-800 -375 1600 750" fill="none" focusable="false">
      <g class="lignes">
        <g id="traits-${motif.nom}">${motif.traits}</g>
        <use href="#traits-${motif.nom}" transform="scale(-1 1)"/>
      </g>
      <g class="anneaux">
        <circle r="77"/><circle r="72"/><circle r="58"/>
        <path d="M-78 20A81 81 0 0 1 -21 -78M78 -20A81 81 0 0 1 21 78"/>
        <path d="M-4 -65L0 -68L4 -65L0 -62ZM-4 65L0 62L4 65L0 68Z" fill="currentColor"/>
      </g>
    </svg>
    <span class="embleme"></span>`;
  for (const trait of fond.querySelectorAll('.lignes path')) {
    trait.setAttribute('pathLength', '1');
  }
  section.prepend(fond);
});

// Une même distance de défilement produit le même tracé sur toutes les pages.
// Seules les fines ramifications du premier motif dépendent du défilement.
const niveaux = document.querySelectorAll('.motif');
function tracerArbre() {
  for (const niveau of niveaux) {
    const centre = niveau.parentElement.getBoundingClientRect().top;
    const distance = niveau.classList.contains('limbus')
      ? window.scrollY
      : window.innerHeight + 260 - centre;
    const trace = Math.max(0, Math.min(1, distance / 460));
    niveau.style.setProperty('--trace', trace);
  }
}

window.addEventListener('scroll', tracerArbre, { passive: true });
window.addEventListener('resize', tracerArbre);
new ResizeObserver(tracerArbre).observe(document.querySelector('main'));
tracerArbre();
