import fs from 'fs';

const HEAD = `<details class="gm-bom">
<summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<div>
<table>
<thead><tr><th>Catégorie</th><th>Composant &amp; Descriptif</th><th>Qté</th><th>Rechercher</th></tr></thead>
<tbody>`;
const TAIL = `</tbody>
</table>
</div>
</details>`;
const A = (q) => `<a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">Rechercher</a>`;

const pi3 = `${HEAD}
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3B+"><strong>Raspberry Pi 3</strong> (ou 4) — cœur du multimedia center, OS LibreElec / Kodi</td><td>1</td><td>${A('raspberry+pi+3')}</td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-sandisk.png" alt="Carte microSD"><strong>Carte microSD 8 Go minimum</strong> — stocke LibreElec et les données</td><td>1</td><td>${A('carte+micro+sd+8go')}</td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Radiateurs Raspberry Pi"><strong>Kit de radiateurs auto-adhésifs</strong> — sur le CPU, nécessaires en cas d'overclocking</td><td>1 lot</td><td>${A('kit+radiateurs+aluminium+raspberry+pi')}</td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40mm 12V</strong> — alimenté en 5V par le GPIO (moins rapide, plus silencieux)</td><td>1</td><td>${A('ventilateur+40x40mm+12v')}</td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-aukru-5v3a.png" alt="Alimentation 5V 3A"><strong>Alimentation 5V 3A</strong> — alimente le Raspberry Pi (micro-USB)</td><td>1</td><td>${A('alimentation+5v+3a+raspberry+pi+micro+usb')}</td></tr>
<tr><td>Son</td><td><strong>Carte HAT PiFi+</strong> — clone de la HiFiBerry Digi, sortie SPDIF numérique coaxiale RCA + optique Toslink, enfichée sur le GPIO</td><td>1</td><td>${A('carte+PiFi+hat+SPDIF+digi+raspberry+pi')}</td></tr>
<tr><td>Ambilight</td><td><img src="/images/bom/bande-led-rgb.png" alt="Bande de LEDs RGB"><img src="/images/bom/bande-led-ws2812b.png" alt="Densités de bandes LEDs"><strong>Bande de LEDs RGB APA102 « SuperLED »</strong> — 5m, densité 30 LED/m, 4 connecteurs (+5V/GND/DATA/CLOCK), pilotée en SPI par Hyperion</td><td>1</td><td>${A('bande+led+APA102+5m+30+leds+metre')}</td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-meanwell-rs50.png" alt="Alimentation 5V 10A"><strong>Alimentation 5V 10A</strong> — dédiée à la bande de LEDs (~102 LEDs ≈ 6,7A)</td><td>1</td><td>${A('alimentation+5v+10a+bande+led')}</td></tr>
<tr><td>Contrôle</td><td><img src="/images/bom/telecommande-ir.png" alt="Télécommande infrarouge"><strong>Télécommande infrarouge USB</strong> — pilotage de Kodi</td><td>1</td><td>${A('telecommande+infrarouge+USB+kodi')}</td></tr>
<tr><td>Câblage</td><td><strong>Fils Dupont</strong> mâle et femelle — soudés sur le GPIO pour le ventilateur et la bande de LEDs</td><td>—</td><td>${A('fils+dupont+male+femelle+nappe')}</td></tr>
<tr><td>Visserie</td><td><strong>Entretoises nylon</strong> M2,5 + vis — maintien du HAT sans porte-à-faux au-dessus du GPIO</td><td>—</td><td>${A('entretoises+nylon+M2.5+raspberry+hat')}</td></tr>
${TAIL}`;

const odroid = `${HEAD}
<tr><td>Système</td><td><img src="/images/bom/odroid-n2.png" alt="Odroid N2+"><strong>Odroid N2+</strong> — Amlogic S922X, radiateur passif intégré, OS CoreElec / Kodi</td><td>1</td><td>${A('odroid+n2%2B+hardkernel')}</td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-sandisk.png" alt="Carte microSD"><strong>Carte microSD 8 Go minimum</strong> — stocke CoreElec et les données (ou module eMMC)</td><td>1</td><td>${A('carte+micro+sd+8go')}</td></tr>
<tr><td>Alimentation</td><td><strong>Alimentation 12V</strong> — jack DC 5,5×2,1mm, alimentation officielle du N2+</td><td>1</td><td>${A('alimentation+12v+odroid+n2+5.5x2.1')}</td></tr>
<tr><td>Son</td><td><img src="/images/bom/spdif-odroid.png" alt="Carte extension SPDIF"><strong>Carte d'extension SPDIF</strong> — sortie coaxiale RCA + optique sur équerre, raccordée aux pins 7 (SPDIF), 4 (+5V) et 6 (GND)</td><td>1</td><td>${A('odroid+n2+carte+extension+spdif')}</td></tr>
<tr><td>Ambilight</td><td><img src="/images/bom/bande-led-rgb.png" alt="Bande de LEDs RGB"><img src="/images/bom/bande-led-ws2812b.png" alt="Densités de bandes LEDs"><strong>Bande de LEDs RGB APA102 « SuperLED »</strong> — 5m, densité 30 LED/m, 4 connecteurs (+5V/GND/DATA/CLOCK), pilotée en SPI par HyperionNG</td><td>1</td><td>${A('bande+led+APA102+5m+30+leds+metre')}</td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-meanwell-rs50.png" alt="Alimentation 5V 10A"><strong>Alimentation 5V 10A</strong> — dédiée à la bande de LEDs (102 LEDs ≈ 6,7A)</td><td>1</td><td>${A('alimentation+5v+10a+bande+led')}</td></tr>
<tr><td>Contrôle</td><td><img src="/images/bom/telecommande-ir.png" alt="Télécommande infrarouge"><strong>Télécommande infrarouge USB</strong> — pilotage de Kodi</td><td>1</td><td>${A('telecommande+infrarouge+USB+kodi')}</td></tr>
<tr><td>Câblage</td><td><strong>Fils Dupont</strong> mâle et femelle — carte SPDIF et bande de LEDs sur le GPIO</td><td>—</td><td>${A('fils+dupont+male+femelle+nappe')}</td></tr>
<tr><td>Visserie</td><td><strong>Vis Teflon / nylon</strong> — fixation des pieds du N2+ sur le radiateur, sans contact électrique</td><td>—</td><td>${A('vis+teflon+nylon+carte+mere')}</td></tr>
${TAIL}`;

for (const [file, bom] of [
  ['src/content/posts/creez-votre-multimedia-center-pi3-son-spdif-librelec-et-hyperion.md', pi3],
  ['src/content/posts/votre-multimedia-center-a-base-dodroid-n2.md', odroid],
]) {
  let src = fs.readFileSync(file, 'utf8');
  const out = src.replace(/# Liste de matériel[\s\S]*?(?=# Design et impression du boitier)/,
    '# Liste de matériel\n\n' + bom + '\n\n');
  if (out === src) { console.error('ÉCHEC', file); process.exit(1); }
  fs.writeFileSync(file, out);
  console.log('OK', file);
}
