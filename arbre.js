// Le point (0, 0) de chaque dessin se trouve à droite de son anneau, à mi-hauteur.
// Les branches principales sont visibles immédiatement. Les pousses suivent la lecture.
const motifs = [
  {
    nom: 'limbus',
    traits: `
      <path d="M0 0C141 0 165 -79 347 -62S634 -42 795 -95S1130 -163 1490 -125"/>
      <path d="M0 0C130 0 166 62 337 56S615 8 780 52S1164 82 1480 -26"/>
      <path d="M0 0C95 0 125 15 236 -2S461 -29 661 -6S1043 -82 1248 -64"/>
      <path d="M26 0C107 -4 96 -131 194 -165Q244 -182 250 -231"/>
      <path d="M79 -12C201 -72 165 -135 383 -156Q482 -165 533 -245"/>
      <path d="M126 6C233 22 266 39 410 0S734 -85 961 -40"/>
      <path d="M29 2C113 20 83 105 205 151Q331 198 435 149"/>
      <path d="M94 14C217 35 236 133 430 101S699 76 910 143"/>
      <path d="M103 -15C216 -19 273 -149 495 -103S724 -190 886 -178"/>
      <path class="fin" d="M50 -6C147 -47 117 -188 209 -216M68 8C163 37 165 114 319 125M225 53Q350 94 565 53T958 27"/>
      <path class="fin" d="M85 -9C276 -73 328 -15 550 -74S755 -109 988 -144M88 66Q127 177 277 212"/>
      <path class="pousse" d="M19 0C92 -6 152 -113 285 -116S444 -122 570 -175"/>
      <path class="pousse" d="M93 9C188 8 342 133 618 70T1044 45"/>
      <circle cx="250" cy="-231" r="2"/><circle cx="533" cy="-245" r="2"/>
      <circle cx="236" cy="-2" r="2.1"/><circle cx="337" cy="56" r="2.1"/>
      <circle cx="435" cy="149" r="2.2"/><circle cx="886" cy="-178" r="2.4"/>
      <defs>
        <g id="feuille">
          <path d="M0 0Q-16 -21 5 -51Q13 -16 0 0Z" fill="#e8c67a13"/>
          <path d="M0 0Q-4 -21 5 -51"/>
        </g>
      </defs>
      <g class="feuilles">
        <use href="#feuille" transform="translate(78 -27) rotate(15) scale(.8)"/>
        <use href="#feuille" transform="translate(114 -93) rotate(44) scale(.88)"/>
        <use href="#feuille" transform="translate(142 -54) rotate(59) scale(.72)"/>
        <use href="#feuille" transform="translate(199 -166) rotate(24) scale(.85)"/>
        <use href="#feuille" transform="translate(242 -122) rotate(52) scale(.94)"/>
        <use href="#feuille" transform="translate(177 -37) rotate(46)"/>
        <use href="#feuille" transform="translate(255 -58) rotate(80) scale(.8)"/>
        <use href="#feuille" transform="translate(363 -62) rotate(58) scale(.8)"/>
        <use href="#feuille" transform="translate(158 6) rotate(64) scale(.8)"/>
        <use href="#feuille" transform="translate(292 -10) rotate(83)"/>
        <use href="#feuille" transform="translate(468 -14) rotate(70) scale(.8)"/>
        <use href="#feuille" transform="translate(81 35) rotate(114) scale(.7)"/>
        <use href="#feuille" transform="translate(124 101) rotate(157) scale(.82)"/>
        <use href="#feuille" transform="translate(160 31) rotate(119) scale(.85)"/>
        <use href="#feuille" transform="translate(227 45) rotate(93) scale(.76)"/>
        <use href="#feuille" transform="translate(254 93) rotate(127) scale(.83)"/>
        <use href="#feuille" transform="translate(360 55) rotate(99)"/>
        <use href="#feuille" transform="translate(492 47) rotate(67) scale(.85)"/>
        <use href="#feuille" transform="translate(576 89) rotate(96)"/>
        <use href="#feuille" transform="translate(662 -6) rotate(76)"/>
      </g>`
  },
  {
    nom: 'ruina',
    traits: `
      <path d="M0 0C113 0 135 -95 228 -95C329 -95 323 19 258 5C218 -4 241 -60 270 -36"/>
      <path d="M0 0C90 0 99 89 179 89C267 89 252 5 205 22Q174 35 200 56"/>
      <path d="M0 0C139 0 113 -13 235 -130C333 -224 435 -108 383 -50C330 8 289 -73 336 -76"/>
      <path d="M0 0C98 0 111 -18 180 -4S285 107 388 79C473 56 408 -36 368 -4Q349 13 370 28"/>
      <path d="M45 3C135 35 190 -53 319 -10S456 84 558 50C697 4 581 -138 512 -63C477 -24 534 10 544 -25"/>
      <path d="M56 -4C145 -30 67 -148 156 -169C228 -186 218 -90 173 -119"/>
      <path d="M76 13C166 41 98 181 203 174C258 171 284 99 235 96"/>
      <path d="M301 58C445 128 402 -100 527 -124C725 -162 631 147 822 62C920 18 781 -92 766 -13"/>
      <path d="M563 48C742 -12 725 -165 897 -100S977 71 1152 -14S1351 -103 1519 40"/>
      <path class="fin" d="M18 0C188 2 139 -186 294 -183M139 87C215 161 337 135 471 50S691 -45 876 33Q996 83 1018 10"/>
      <path class="pousse" d="M58 6C148 0 105 145 298 133S416 10 593 91C735 156 758 88 918 91"/>
      <path class="pousse" d="M78 -18C180 -56 161 -184 340 -130S491 39 676 -40S937 97 1087 62"/>
      <circle cx="200" cy="56" r="2"/><circle cx="270" cy="-36" r="2.1"/><circle cx="370" cy="28" r="2.3"/>`
  },
  {
    nom: 'lobotomy',
    traits: `
      <path d="M0 0H112M112 26H156V41H195V9H181"/>
      <path d="M0 0H32V-79H112V60H235V-43H352V-122H451V-210H579V-162H512V-187"/>
      <path d="M112 -54H178V-10H207V-118H284V-79H253M235 60H375V-5H319V29H344"/>
      <path d="M353 -43H489V34H596V-96H656V-49H625M488 -43V-101H552V-65H525"/>
      <path d="M596 34H711V-152H796V-89H758M711 -22H791V19H762"/>
      <path d="M112 60V104H155V144H261V214H346V174H312M374 60H457V109H551V77H527"/>
      <path class="pousse" d="M457 109V199H555V271H639V210H599V244M596 34V132H713V71H679V98"/>
      <path d="M0 0H32V123H68L114 205H189V298H112V249H155M285 -122V-209H230V-172H252"/>
      <path class="fin" d="M32 -79V-132H82H143V-214H193V-274M155 105H306V132H431V187M352 -21H413V-92H452M655 34V80H615V147H742V106H824"/>
      <path class="pousse" d="M710 -22V-48H895V52H988V-92H1107V-7H1041V-45H1070M713 132H872V204H944V148H905M988 52V120H1209V-38H1390V26H1312V77H1493"/>
      <path class="fin" d="M812 -48V-177H966V-124H903M873 132V13H805V92H832M1107 -92V-166H1286V-109H1239M1209 120V190H1365V103H1319V146"/>
      <circle cx="375" cy="60" r="2.6"/><circle cx="596" cy="34" r="2"/><circle cx="352" cy="-122" r="2.4"/>`
  }
];

// Le dessin est ancré au début des rubriques, sans ajouter de hauteur au contenu.
const sections = document.querySelectorAll('main > .section');
sections.forEach((section, index) => {
  const motif = motifs[index];
  if (!motif) return;

  // Sans les styles V7, les SVG ne doivent pas prendre de place dans le texte.
  if (!getComputedStyle(section).getPropertyValue('--diametre-arbre')) return;
  const fond = document.createElement('div');
  fond.className = 'motif ' + motif.nom;
  fond.setAttribute('aria-hidden', 'true');
  fond.innerHTML = `
    <svg class="lignes" viewBox="0 -305 1500 610" fill="none" focusable="false">
      ${motif.traits}
    </svg>
    <svg class="anneaux" viewBox="-84 -84 168 168" fill="none" focusable="false">
        <circle r="77"/><circle r="72"/><circle r="58"/>
        <path d="M-78 20A81 81 0 0 1 -21 -78M78 -20A81 81 0 0 1 21 78"/>
        <path d="M-4 -65L0 -68L4 -65L0 -62ZM-4 65L0 62L4 65L0 68Z" fill="currentColor"/>
    </svg>
    <span class="embleme"></span>`;
  for (const trait of fond.querySelectorAll('.pousse, .fin')) {
    trait.setAttribute('pathLength', '1');
  }
  section.prepend(fond);
});

// Une même distance de défilement produit le même tracé sur toutes les pages.
// Les traits principaux et les anneaux restent toujours visibles.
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
