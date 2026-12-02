import fs from 'node:fs';
const f = 'src/content/posts/neo-geo-x.md';
let lines = fs.readFileSync(f, 'utf8').split('\n');

const bom = `![](/images/2021/01/img01-5.JPG)

---

<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3"><strong>Raspberry Pi 3 modèle B+</strong> — 1 Go RAM</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B%2B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Kit radiateurs Raspberry Pi"><strong>Kit de radiateurs</strong> pour Raspberry Pi</td><td>1 lot</td><td><a href="https://www.google.com/search?q=kit+radiateurs+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-recalbox.png" alt="Carte microSD Recalbox"><strong>Carte microSD</strong> — Recalbox, dans le slot du Pi</td><td>1</td><td><a href="https://www.google.com/search?q=carte+micro+sd+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40×7mm 5V</strong> — extraction d'air, position haute du boîtier</td><td>1</td><td><a href="https://www.google.com/search?q=ventilateur+40x40x7mm+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/micro-switch-tactile.png" alt="Bouton tactile 12x12"><strong>Bouton tactile 12×12×18H</strong> — DIP 4 broches, à souder — micro switch 12mm</td><td>1</td><td><a href="https://www.google.com/search?q=bouton+tactile+12x12x18h+dip+4+broches" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-aukru-5v3a.png" alt="Alimentation Aukru 5V 3A"><strong>Alimentation Aukru Power 5V / 3A</strong> (BS-24W0503000WB) — entrée 100-240V</td><td>1</td><td><a href="https://www.google.com/search?q=alimentation+aukru+5v+3a+BS-24W0503000WB" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/connecteur-dc-4x17.png" alt="Connecteur DC 4x1.7mm"><strong>Connecteur DC 4,0×1,7mm</strong> — réutilise la prise d'alimentation d'origine de la console</td><td>1</td><td><a href="https://www.google.com/search?q=connecteur+dc+4.0x1.7mm+jack" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/connecteur-micro-usb.png" alt="Connecteur micro USB à souder"><strong>Connecteur micro USB</strong> femelle à souder — extrémité de la ligne d'alim dédiée vers le Pi</td><td>1</td><td><a href="https://www.google.com/search?q=connecteur+micro+usb+femelle+a+souder+breakout" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/fil-20awg.png" alt="Fil 20 AWG"><img src="/images/bom/gaine-thermo.png" alt="Gaine thermo rétractable"><strong>Fil 20 AWG</strong> — ligne d'alim dédiée du Pi + <strong>gaine thermo rétractable</strong></td><td>—</td><td><a href="https://www.google.com/search?q=fil+20+awg+gaine+thermo+retractable" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Connectique</td><td><img src="/images/bom/connecteur-micro-usb.png" alt="Connecteur micro USB à souder"><strong>Connecteur micro USB</strong> femelle à souder — câble maison : ports USB du boîtier → port USB du Pi (port détourné)</td><td>1</td><td><a href="https://www.google.com/search?q=connecteur+micro+usb+femelle+a+souder+breakout" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/cable-hdmi-plat.png" alt="Câble HDMI plat"><strong>Câble FLAT HDMI 90°</strong> — type A2 ↔ C4, relie le Pi à la sortie HDMI d'origine</td><td>1</td><td><a href="https://www.google.com/search?q=cable+hdmi+plat+coude+90+mini+hdmi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Réseau</td><td><img src="/images/bom/rallonge-rj45.png" alt="Rallonge RJ45"><strong>Rallonge RJ45</strong> coupée (~10cm gardés) + <strong>connecteur RJ45 à sertir</strong> — port NetPlay</td><td>1+1</td><td><a href="https://www.google.com/search?q=rallonge+rj45+connecteur+a+sertir" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Réglage</td><td><img src="/images/bom/resistance-variable.png" alt="Résistance variable trimmer"><strong>Résistance variable / trimmer ajustable</strong> — réglage du flux d'air et du bruit du ventilateur 5V</td><td>1</td><td><a href="https://www.google.com/search?q=resistance+variable+trimmer+ajustable+ventilateur+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal">Vis métal <strong>6×2mm</strong> (fixation Pi) + vis courtes (ventilateur) + colle forte</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+6x2mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>`;

// remplace le bloc "Matériel Prérequis" (blockquote après le 2e ---) par image+sep+bom
const start = lines.findIndex(l => l.startsWith('> **Matériel'));
const end = lines.findIndex((l, i) => i > start && l.trim() === '---');
lines.splice(start, end - start, ...bom.split('\n'));
fs.writeFileSync(f, lines.join('\n'));
console.log('OK - bom en tete, lignes:', bom.split('\n').filter(l => l.startsWith('<tr>')).length);
