/* The bridge illustration. ScrollEffects moves the layers with ids lsun, lfar, lnear, lcloud and lplane. */
export const HeroArt = () => (
<svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A suspension bridge standing on the pages of an open book, linking a golden pagoda on the left to a city skyline on the right">
<defs>
<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffd27a"/><stop offset="1" stopColor="#f7804f"/></linearGradient>
<linearGradient id="au" x1="0" x2="1"><stop stopColor="#ffd873"/><stop offset=".55" stopColor="#f3b53a"/><stop offset=".56" stopColor="#cf8a1c"/></linearGradient>
<linearGradient id="pl" x1="0" x2="1"><stop stopColor="#fff"/><stop offset=".82" stopColor="#fff"/><stop offset="1" stopColor="#e9cfca"/></linearGradient>
<linearGradient id="pr" x1="1" x2="0"><stop stopColor="#fff"/><stop offset=".82" stopColor="#fff"/><stop offset="1" stopColor="#dcbdb8"/></linearGradient>
<pattern id="h" width="22" height="10" patternUnits="userSpaceOnUse"><path d="M11 0v10" stroke="#fff" strokeWidth="2.4"/></pattern>
</defs>
<circle id="lsun" cx="720" cy="300" r="190" fill="url(#sun)"/>
<g id="lfar" fill="#e0453f"><path d="M0 400q120-90 260-50t260-10 240 20 260-30 240 30 180-20v200H0z"/><path d="M2 400C-80 460-300 470-600 430S-1200 440-1600 440V600H2zM1438 340C1560 326 1700 400 1900 390S2600 400 3040 400V600H1438z"/></g>
<g id="lnear" fill="#b51722"><path d="M0 440q180-60 360-20t360 0 360-10 360 0v160H0z"/><path d="M2 440C-150 490-400 440-700 460S-1300 450-1600 450V600H2zM1438 410C1600 410 1750 450 2000 440S2700 450 3040 450V600H1438z"/></g>
<g id="lcloud" fill="#fbd9d2"><path d="M250 178q14-22 34-20 12-24 38-14 22-10 32 12 24 0 26 22zM1020 150q12-20 32-18 14-22 36-10 26-8 32 14 18 0 20 14z"/></g>
<g id="lplane"><path d="M1010 96l64-22-20 36-12-8-10 12-2-16z" fill="#fff"/><path d="M1010 96q-130 10-220 84" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="3 10" strokeLinecap="round"/></g>
<g fill="url(#au)"><path d="M247 168h6l5 44h-16zM238 212h24l6 34h-36zM232 246h36q4 60 44 92H188q40-32 44-92zM172 338h156l14 26H158zM146 364h208l16 30H130zM112 394h276l14 60H98z"/><path d="M112 394l12-42 12 42zM364 394l12-42 12 42z"/></g>
<circle cx="250" cy="162" r="6" fill="#fff"/>
<g fill="url(#au)"><path d="M-104 300h8l10 40q4 34 34 56h-96q30-22 34-56zM-160 396h120l14 58h-148zM-344 330h8l8 32q4 26 28 44h-80q24-18 28-44zM-390 406h100l12 48h-124z"/></g>
<g fill="#6f0b14"><path d="M1470 300h58v160h-58zM1546 372h74v88h-74zM1640 262h46v198h-46zM1640 262l23-40 23 40zM1712 340h64v120h-64zM1800 384h90v76h-90z"/></g><g fill="#4c060d"><path d="M1510 300h18v160h-18zM1598 372h22v88h-22zM1672 262h14v198h-14zM1756 340h20v120h-20zM1864 384h26v76h-26z"/></g>
<g fill="#6f0b14"><path d="M1100 250h44v210h-44zM1100 250l22-54 22 54zM1156 330h56v130h-56zM1300 290h62v170h-62zM1372 350h70v110h-70z"/><path d="M1246 170h8l6 110h30l-14 24h-14l8 156h-40l8-156h-14l-14-24h30z"/></g>
<g fill="#4c060d"><path d="M1130 250h14v210h-14zM1194 330h18v130h-18zM1340 290h22v170h-22z"/></g>
<circle cx="1117" cy="280" r="12" fill="#ffe3b0"/><path d="M1117 272v8h6" stroke="#6f0b14" strokeWidth="2.5" fill="none"/>
<g fill="#ffcf7a"><path d="M1164 344h8v10h-8zM1180 344h8v10h-8zM1164 368h8v10h-8zM1180 392h8v10h-8zM1310 306h8v10h-8zM1324 306h8v10h-8zM1324 332h8v10h-8zM1310 358h8v10h-8zM1384 366h8v10h-8zM1402 366h8v10h-8z"/></g>
<path d="M500 116Q720 610 940 116V412H500z" fill="url(#h)"/><path d="M500 116Q380 390 0 404V412H500zM940 116Q1060 390 1440 404V412H940z" fill="url(#h)"/>
<path d="M0 404Q380 390 500 116 720 610 940 116 1060 390 1440 404" fill="none" stroke="#fff" strokeWidth="8"/>
<g id="tw"><path d="M476 104h14v430h-14zM512 104h14v430h-14zM484 150h34v12h-34zM484 230h34v12h-34zM484 320h34v12h-34z" fill="#1a1112"/><path d="M470 96h62v14h-62z" fill="#1a1112"/></g><use href="#tw" x="438"/>
<path d="M-1600 408H3040v20H-1600z" fill="#1a1112"/><path d="M-1600 428H3040v6H-1600z" fill="#4c060d"/><path d="M-1600 404H2M1438 404H3040" stroke="#fff" strokeWidth="8"/>
<g className="walk"><g fill="#1a1112"><circle cx="640" cy="366" r="8"/><path d="M632 376h16l3 20h-4l-2 13h-5l-2-11-3 11h-5l2-14z"/><circle cx="672" cy="368" r="7.5"/><path d="M664 377h15l6 18h-6v13h-5v-12l-3 12h-5l1-13h-6z"/></g><path d="M614 388h14v18h-14z" fill="#f3b53a"/><path d="M618 388v-9h6v9" fill="none" stroke="#1a1112" strokeWidth="2"/><path d="M628 360l12-6 12 6-12 6z" fill="#1a1112"/></g>
<path d="M720 556Q520 440 0 474V600H720z" fill="#e9b5ae"/><path d="M720 556Q920 440 1440 474V600H720z" fill="#d99f98"/>
<path d="M2 474C-400 500-900 520-1600 530V600H2z" fill="#e9b5ae"/><path d="M1438 474C1840 500 2340 520 3040 530V600H1438z" fill="#d99f98"/><path d="M2 492C-400 516-900 536-1600 546V600H2zM1438 492C1840 516 2340 536 3040 546V600H1438z" fill="#fff"/><path d="M720 570Q520 462 0 492V600H720z" fill="url(#pl)"/><path d="M720 570Q920 462 1440 492V600H720z" fill="url(#pr)"/>
<g fill="none" stroke="#e7c6c1" strokeWidth="3" strokeLinecap="round"><path d="M80 520q300-14 500 34M80 546q260-10 420 24M940 554q180-44 420-34M1010 574q160-32 350-28"/></g>
</svg>
)
