import fs from 'node:fs';
const f = 'src/content/posts/psp.md';
let lines = fs.readFileSync(f, 'utf8').split('\n');

const bom = `![](/images/2021/01/img59-4-1.JPG)

---

<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Kit</td><td><img src="/images/bom/kit-retro-emulation.jpg" alt="Kit Retro-Emulation"><strong>Kit Retro-Emulation</strong> — carte PCB d'alimentation + résistances variables, contient : rallonges RJ45 / microSD / jack 3,5mm / 4× USB 3.0 / HDMI, jack DC 5,5/2,1mm, switch, LED 5mm, socket USB-A, potentiomètres 100Ω+5kΩ, condo 2,2µF, fils H05V-K, câble micro USB, visserie — interrupteurs et LED du carter inclus</td><td>1</td><td><a href="https://www.google.com/search?q=retro-emulation+kit+ps1+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3"><strong>Raspberry Pi 3 modèle B+</strong> — 1 Go RAM</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B%2B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Kit radiateurs Raspberry Pi"><strong>Kit de radiateurs</strong> pour Raspberry Pi</td><td>1 lot</td><td><a href="https://www.google.com/search?q=kit+radiateurs+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-recalbox.png" alt="Carte microSD Recalbox"><strong>Carte microSD</strong> — Recalbox (plusieurs cartes prévues : une par système)</td><td>1+</td><td><a href="https://www.google.com/search?q=carte+micro+sd+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40×7mm 5V</strong> — flux d'air traversant la console</td><td>1</td><td><a href="https://www.google.com/search?q=ventilateur+40x40x7mm+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/micro-switch-tactile.png" alt="Bouton tactile 12x12"><strong>Bouton tactile 12×12×18H</strong> — DIP 4 broches, à souder — bouton Reset</td><td>1</td><td><a href="https://www.google.com/search?q=bouton+tactile+12x12x18h+dip+4+broches" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><strong>Alimentation 5V DC / 3A</strong> — connecteur 5,5/2,1mm</td><td>1</td><td><a href="https://www.google.com/search?q=alimentation+5v+3a+connecteur+5.5x2.1" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Divers</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal">Vis métal <strong>6×2mm</strong> (carter) + <strong>colliers de serrage</strong> + colle chaude</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+6x2mm+colliers+serrage" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>`;

const start = lines.findIndex(l => l.startsWith('> **Matériel'));
const end = lines.findIndex((l, i) => i > start && l.trim() === '---');
lines.splice(start, end - start, ...bom.split('\n'));
fs.writeFileSync(f, lines.join('\n'));
console.log('OK, lignes tableau:', bom.split('\n').filter(l => l.startsWith('<tr>')).length);
