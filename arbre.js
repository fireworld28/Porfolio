// Les traits partent du tronc à gauche. Le CSS atténue le doré vers la droite.
const motifs = [
  {
    nom: 'limbus',
    traits: `
      <path d="M0 223C0 147 83 126 86 31S34 -101 0 -171"/>
      <path d="M0 174C32 67 114 65 134 -20S104 -124 151 -216"/>
      <path d="M26 126C98 49 169 89 281 24S429 -21 605 -48S887 -174 1178 -169"/>
      <path d="M74 89C181 31 189 14 218 -76S265 -172 357 -235"/>
      <path d="M102 79C230 70 336 110 537 32S870 20 1094 -11S1367 -120 1520 -131"/>
      <path d="M185 61C256 36 275 -33 353 -70S470 -79 542 -164"/>
      <path d="M247 45C360 -34 495 44 722 -15S917 -91 1024 -102"/>
      <path d="M405 -25C525 -44 637 -170 792 -187M604 -48Q727 -60 805 -127"/>
      <path d="M52 105C161 64 238 174 491 91S803 80 966 65S1237 16 1536 41"/>
      <path d="M127 93C231 105 232 219 430 206M212 -53Q228 -134 180 -163"/>
      <path class="fin" d="M0 235C41 126 163 171 167 -13T206 -219M92 74C269 30 314 -129 414 -137M184 65C321 90 399 27 551 8S745 54 924 -27"/>
      <path class="fin" d="M0 130C51 71 112 27 65 -81Q49 -118 86 -182M161 44Q226 -54 314 -113M257 126Q384 184 539 103T930 37"/>
      <path class="pousse" d="M67 98C135 71 203 112 396 34S704 75 884 -54"/>
      <path class="pousse" d="M134 6C183 -109 231 -79 284 -183M316 7C448 -78 485 -24 594 -106"/>
      <path class="pousse" d="M193 105C307 170 424 52 634 118Q813 163 1114 72"/>
      <circle cx="151" cy="-216" r="2.3"/><circle cx="180" cy="-163" r="2.1"/>
      <circle cx="542" cy="-164" r="2.4"/><circle cx="605" cy="-48" r="2.1"/>
      <circle cx="281" cy="24" r="2.6"/><circle cx="430" cy="206" r="2"/>
      <circle cx="792" cy="-187" r="2.4"/><circle cx="491" cy="91" r="2.2"/>
      <defs>
        <g id="feuille">
          <path d="M0 0Q-16 -21 5 -51Q13 -16 0 0Z" fill="#e8c67a13"/>
          <path d="M0 0Q-4 -21 5 -51"/>
        </g>
      </defs>
      <g class="feuilles">
        <use href="#feuille" transform="translate(130 -6) rotate(28)"/>
        <use href="#feuille" transform="translate(129 -85) rotate(-17) scale(.72)"/>
        <use href="#feuille" transform="translate(218 -76) rotate(38) scale(.93)"/>
        <use href="#feuille" transform="translate(254 -141) rotate(12) scale(.85)"/>
        <use href="#feuille" transform="translate(191 62) rotate(57) scale(.85)"/>
        <use href="#feuille" transform="translate(299 -37) rotate(23) scale(.74)"/>
        <use href="#feuille" transform="translate(352 -70) rotate(77)"/>
        <use href="#feuille" transform="translate(435 -98) rotate(26) scale(.91)"/>
        <use href="#feuille" transform="translate(295 16) rotate(46)"/>
        <use href="#feuille" transform="translate(466 -32) rotate(67) scale(.8)"/>
        <use href="#feuille" transform="translate(573 -92) rotate(36) scale(.87)"/>
        <use href="#feuille" transform="translate(655 -57) rotate(73) scale(1.09)"/>
        <use href="#feuille" transform="translate(162 100) rotate(132) scale(.83)"/>
        <use href="#feuille" transform="translate(237 130) rotate(88)"/>
        <use href="#feuille" transform="translate(396 118) rotate(58) scale(.84)"/>
        <use href="#feuille" transform="translate(499 88) rotate(90)"/>
        <use href="#feuille" transform="translate(596 14) rotate(53) scale(.9)"/>
        <use href="#feuille" transform="translate(744 10) rotate(83)"/>
      </g>`
  },
  {
    nom: 'ruina',
    traits: `
      <path d="M51 23C125 60 136 -91 202 -49Q229 -29 208 -8Q193 3 184 -11"/>
      <path class="fin" d="M0 131C142 31 375 166 432 22Q457 -42 393 -52Q357 -56 359 -19"/>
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
      <path d="M518 74C712 -18 817 184 937 28C1008 -64 872 -146 856 -54Q845 -9 891 -22M598 43C771 -92 875 -172 1000 -70S1170 128 1279 5C1369 -96 1216 -176 1211 -71Q1209 -42 1249 -48"/>
      <path class="fin" d="M734 62C957 187 1074 -9 1122 -58S1273 -195 1417 -41L1510 13M900 66C1017 -28 1085 155 1192 80"/>
      <circle cx="478" cy="212" r="2"/><circle cx="299" cy="-89" r="2.1"/><circle cx="525" cy="-78" r="2.3"/>`
  },
  {
    nom: 'lobotomy',
    traits: `
      <path d="M53 5H112M112 26H156V41H195V9H181"/>
      <path d="M0 -268V-180L112 -79V60H235V-43H352V-122H451V-210H579V-162H512V-187"/>
      <path d="M112 -54H178V-10H207V-118H284V-79H253M235 60H375V-5H319V29H344"/>
      <path d="M353 -43H489V34H596V-96H656V-49H625M488 -43V-101H552V-65H525"/>
      <path d="M596 34H711V-152H796V-89H758M711 -22H791V19H762"/>
      <path d="M112 60V104H155V144H261V214H346V174H312M374 60H457V109H551V77H527"/>
      <path d="M457 109V199H555V271H639V210H599V244M596 34V132H713V71H679V98"/>
      <path d="M0 160H68L114 205H189V298H112V249H155M285 -122V-209H230V-172H252"/>
      <path class="fin" d="M0 -214L82 -132H143V-214H193V-274M155 105H306V132H431V187M352 -21H413V-92H452M655 34V80H615V147H742V106H824"/>
      <path d="M710 -22V-48H895V52H988V-92H1107V-7H1041V-45H1070M713 132H872V204H944V148H905M988 52V120H1209V-38H1390V26H1312V77H1493"/>
      <path class="fin" d="M812 -48V-177H966V-124H903M873 132V13H805V92H832M1107 -92V-166H1286V-109H1239M1209 120V190H1365V103H1319V146"/>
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
    <svg class="lignes" width="0" height="0" viewBox="0 -305 1500 610" fill="none" focusable="false">
      ${motif.traits}
    </svg>
    <svg class="anneaux" width="0" height="0" viewBox="-84 -84 168 168" fill="none" focusable="false">
        <circle r="77"/><circle r="72"/><circle r="58"/>
        <path d="M-78 20A81 81 0 0 1 -21 -78M78 -20A81 81 0 0 1 21 78"/>
        <path d="M-4 -65L0 -68L4 -65L0 -62ZM-4 65L0 62L4 65L0 68Z" fill="currentColor"/>
    </svg>
    <span class="embleme"></span>`;
  for (const trait of fond.querySelectorAll('.lignes path')) {
    trait.setAttribute('pathLength', '1');
  }
  // Sans la bonne feuille de style, aucun décor ne doit décaler le texte.
  if (getComputedStyle(section).getPropertyValue('--axe')) section.prepend(fond);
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
