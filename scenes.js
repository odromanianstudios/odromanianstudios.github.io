/* Ilustrațiile site-ului, desenate în SVG. */
const SCENES = {};
{
  // pseudo-aleator cu sămânță: aceeași scenă la fiecare încărcare
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const fir = (x, y, h) => {
    const n = 7, w = h * .2, L = [], R = [];
    for (let i = 1; i <= n; i++) {
      const t = i / n, yy = y - h + h * .94 * t, o = w * t;
      L.push(`${x - o},${yy} ${x - o * .5},${yy - h * .025}`);
      R.unshift(`${x + o * .5},${yy - h * .025} ${x + o},${yy}`);
    }
    return `M${x},${y - h} L${L.join(' ')} L${x - h * .02},${y} L${x + h * .02},${y} L${R.join(' ')}Z`;
  };
  const firs = (seed, a, b, step, y, h, fill) => {
    const r = rng(seed); let d = '';
    for (let x = a; x < b; x += step * (.6 + r() * .8)) d += fir(Math.round(x), y(x) + 14, h * (.65 + r() * .6));
    return `<path d="${d}" fill="${fill}"/>`;
  };
  const dots = (seed, n, w, h, max, fill) => {
    const r = rng(seed);
    return `<g fill="${fill}">` + Array.from({ length: n }, () =>
      `<circle cx="${(r() * w).toFixed()}" cy="${(r() * h).toFixed()}" r="${(.6 + r() * max).toFixed(1)}" opacity="${(.25 + r() * .7).toFixed(2)}"/>`).join('') + '</g>';
  };
  const grad = (id, a, b, c) => `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="${c ? .55 : 1}" stop-color="${b}"/>${c ? `<stop offset="1" stop-color="${c}"/>` : ''}</linearGradient>`;
  const glow = (id, c, o) => `<radialGradient id="${id}"><stop stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const svg = (h, body) => `<svg viewBox="0 0 1600 ${h}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  const church = `<g transform="translate(740 672) scale(.66)">
    <path d="M-100-72H86V6H-100Z" fill="#050c14"/>
    <path d="M-100-52H86M-100-34H86M-100-16H86" stroke="#0e1a2a" stroke-width="3"/>
    <path d="M-130-58L-88-116H72L112-58Z" fill="#091321"/><path d="M72-116L112-58H84L52-116Z" fill="#23354c"/>
    <path d="M-104-108L-62-202H44L88-108Z" fill="#08111c"/><path d="M44-202L88-108H62L26-202Z" fill="#2a3e58"/>
    <path d="M-78-292H-26V-188H-78Z" fill="#050c14"/><path d="M-36-292H-26V-190H-36Z" fill="#2a3e58"/>
    <path d="M-88-304H-16V-280H-88Z" fill="#091321"/>
    <path d="M-98-302Q-62-330-52-512Q-42-330-6-302Z" fill="#060e18"/><path d="M-52-512Q-42-330-6-302H-26Q-48-340-52-512Z" fill="#324865"/>
    <path d="M-52-512V-548M-62-536H-42" stroke="#08111c" stroke-width="5"/>
    <path d="M-68-270h10v18h-10zM-48-270h10v18h-10z" fill="#ffe3b8"/>
    <path d="M-22 6V-36Q-8-54 6-36V6Z" fill="#ffe3b8"/><path d="M-70-46h18v22h-18zM38-46h18v22h-18z" fill="#ffd296"/>
    <path d="M-22 6H6L70 60H-60Z" fill="#ffe3b8" opacity=".16"/></g>`;

  const walker = `<g transform="translate(905 792)">
    <circle cx="38" cy="-46" r="120" fill="url(#lamp)"/>
    <path d="M-12-74Q-32-30-34 0H22Q18-40 8-74Z" fill="#d8323a"/><path d="M-12-74Q-32-30-34 0H-10Q-12-40-4-74Z" fill="#8c1a28"/>
    <circle cx="-1" cy="-84" r="13" fill="#e9c6a4"/><path d="M-17-86Q-14-112 6-108Q18-100 14-88Z" fill="#080e16"/>
    <path d="M6-60L36-56" stroke="#d8323a" stroke-width="9" stroke-linecap="round"/><path d="M36-58V-46" stroke="#080e16" stroke-width="3"/>
    <path d="M28-46H44V-24H28Z" fill="#fff0cf"/><path d="M26-48H46M26-23H46" stroke="#080e16" stroke-width="4"/></g>`;

  const g1 = x => 700 + 26 * Math.sin(x / 210) - 24 * Math.cos(x / 90 + 1);
  SCENES.hero = svg(900, `<defs>${grad('sky', '#040c17', '#122947', '#556e8f')}${glow('halo', '#2f9bff', .55)}${glow('lamp', '#ffdf9f', .55)}
    <linearGradient id="m2" x2="0" y2="1"><stop stop-color="#7c96b8" stop-opacity="0"/><stop offset="1" stop-color="#7c96b8" stop-opacity=".5"/></linearGradient></defs>
    <path d="M0 0H1600V900H0Z" fill="url(#sky)"/>${dots(7, 130, 1600, 380, 1.5, '#a8bfde')}
    <circle cx="1015" cy="262" r="400" fill="url(#halo)"/>
    <g data-d="8"><path d="M-60 640L90 470 170 520 330 475 430 515 520 480 640 530 760 440 900 540 1060 430 1180 500 1330 330 1450 440 1540 390 1680 560V900H-60Z" fill="#3e5472"/>
    <path d="M330 475L430 515 396 522 372 508 350 536 318 510ZM1330 330L1450 440 1410 460 1380 420 1350 480 1322 420ZM90 470L170 520 130 530 96 510Z" fill="#7992b3"/></g>
    <g data-d="14"><path d="M-60 640Q120 500 300 590T620 600 940 610 1240 560 1660 620V900H-60Z" fill="#1d3453"/>${firs(3, -40, 1640, 24, x => 612 + 20 * Math.sin(x / 130), 74, '#172b46')}</g>
    <g data-d="6"><clipPath id="ring"><circle cx="1015" cy="262" r="208"/></clipPath><image href="img/logo.png" x="799" y="46" width="432" height="432" clip-path="url(#ring)"/></g>
    <path d="M0 540H1600V720H0Z" fill="url(#m2)"/>
    <g data-d="20"><path d="M-60 690Q200 610 480 690T1000 666 1660 680V900H-60Z" fill="#0b1b30"/>${firs(11, -40, 700, 38, x => 680 + 8 * Math.sin(x / 90), 150, '#0b1b30')}${firs(19, 1070, 1640, 38, () => 684, 165, '#0b1b30')}${church}</g>
    <path d="M724 674Q760 720 850 760T800 900H1060Q1000 800 920 750T752 674Z" fill="#3e5472" opacity=".45"/>
    <g data-d="30"><path d="M-60 800Q300 740 700 792T1660 780V900H-60Z" fill="#071221"/><path d="M800 787Q900 782 1000 793L1130 900H700Z" fill="#17283e"/>${walker}
    ${firs(23, -40, 480, 80, () => 880, 330, '#040a12')}${firs(31, 1120, 1660, 80, () => 880, 350, '#040a12')}<path d="M-60 868Q400 830 800 878T1660 860V960H-60Z" fill="#040a12"/></g>`);

}
