import fs from 'node:fs';
const f = 'src/content/posts/bartop-minitel-v2.md';
let lines = fs.readFileSync(f, 'utf8').split('\n');

const bom = `<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3"><strong>Raspberry Pi 3 modèle B</strong> — 1 Go RAM</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Kit radiateurs Raspberry Pi"><strong>Kit de radiateurs</strong> pour Raspberry Pi</td><td>1 lot</td><td><a href="https://www.google.com/search?q=kit+radiateurs+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40×10mm 5V</strong> — extraction d'air support haut-parleurs</td><td>1</td><td><a href="https://www.google.com/search?q=ventilateur+40x40x10mm+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-recalbox.png" alt="Carte microSD Recalbox"><strong>Carte microSD</strong> — système Recalbox</td><td>1</td><td><a href="https://www.google.com/search?q=carte+micro+sd+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/rallonge-microsd-tf.png" alt="Rallonge microSD TF"><strong>Rallonge microSD</strong> — entrée plaque arrière</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+extension+micro+sd" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-meanwell-rs25.png" alt="Mean Well RS-25-5"><strong>Mean Well RS-25-5</strong> — alimentation à découpage 5V / 5A / 25W — mode secteur</td><td>1</td><td><a href="https://www.google.com/search?q=mean+well+RS-25-5+alimentation+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/powerbank-imuto.png" alt="Power bank iMuto X6 Pro"><strong>Power bank iMuto X6 Pro</strong> ~30 000 mAh — bloc batteries, 2 sorties USB 3,5A — mode autonome</td><td>1</td><td><a href="https://www.google.com/search?q=imuto+X6+pro+power+bank+30000mah" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><strong>Carte BMS</strong> de la power bank iMuto — gestion d'énergie</td><td>1</td><td><a href="https://www.google.com/search?q=carte+bms+power+bank+gestion+energie" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/embase-iec-c14.png" alt="Embase IEC C14"><strong>Embase secteur IEC C14</strong> — 3 broches, 10A/250V, fixation panneau 2 trous — plaque arrière</td><td>1</td><td><a href="https://www.google.com/search?q=embase+iec+c14+10a+fixation+panneau+2+trous" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><strong>Câble USB en Y</strong> — 2 ports USB de la power bank → sélecteur (équilibre la consommation)</td><td>1</td><td><a href="https://www.google.com/search?q=cable+usb+Y+double+alimentation" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/fil-20awg.png" alt="Fil 20 AWG"><img src="/images/bom/gaine-thermo.png" alt="Gaine thermo rétractable"><strong>Fil 20 AWG</strong> + <strong>gaine thermo rétractable</strong></td><td>—</td><td><a href="https://www.google.com/search?q=fil+20+awg+gaine+thermo+retractable" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/interrupteur-onoffon.png" alt="Interrupteur ON-OFF-ON"><strong>Interrupteurs à bascule ON-OFF-ON</strong> — 6 broches DPDT, ~21,5×15mm, 10A — sélecteur secteur/batterie + interrupteur général</td><td>2</td><td><a href="https://www.google.com/search?q=interrupteur+bascule+on+off+on+6+broches+dpdt+10a" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/micro-switch-tactile.png" alt="Bouton tactile 12x12"><strong>Boutons tactiles 12×12×18H</strong> — DIP 4 broches, à souder — remplace les microswitchs de la télécommande écran</td><td>7</td><td><a href="https://www.google.com/search?q=bouton+tactile+12x12x18h+dip+4+broches" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/lcd-8p-4-3-controleur.png" alt="Dalle LCD 8 pouces 4/3 avec carte contrôleur"><strong>Dalle TFT LCD 8" 4/3</strong> + carte contrôleur (entrées HDMI/VGA/AV) + télécommande</td><td>1</td><td><a href="https://www.google.com/search?q=ecran+lcd+8+pouces+4%3A3+carte+controleur+hdmi+vga" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/splitter-hdmi.png" alt="Splitter HDMI 1 vers 2"><strong>Splitter HDMI</strong> — 1 entrée, 2 sorties (écran principal + sortie HDMI façade)</td><td>1</td><td><a href="https://www.google.com/search?q=splitter+hdmi+1+entree+2+sorties" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/neutrik-hdmi.png" alt="Neutrik NAHDMI-W"><strong>Embase HDMI Neutrik NAHDMI-W</strong> — traversante format D — plaque arrière</td><td>1</td><td><a href="https://www.google.com/search?q=neutrik+NAHDMI-W+embase+hdmi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/cable-hdmi-plat.png" alt="Câble HDMI"><strong>Câbles HDMI</strong> — Pi → splitter → dalle / sortie façade</td><td>2</td><td><a href="https://www.google.com/search?q=cable+hdmi+court" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/pam-8403.png" alt="Module ampli PAM8403">Module ampli <strong>PAM 8403</strong> + potentiomètre de volume (molette côté)</td><td>1</td><td><a href="https://www.google.com/search?q=PAM8403+module+ampli+potentiometre" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/hp-5cm-10w.png" alt="Haut-parleur 5cm 10W"><strong>Haut-parleurs 5cm 8Ω 10W</strong> — face aux grilles de la coque — chez Jammastar</td><td>2</td><td><a href="https://www.google.com/search?q=haut+parleur+5cm+8+ohms+10w" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><strong>Filtre / perle de ferrite</strong> — à la sortie de l'ampli, supprime les grésillements</td><td>1</td><td><a href="https://www.google.com/search?q=perle+ferrite+filtre+antiparasite+audio" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/joystick-sanwa-jlf-tp-8y.png" alt="Joystick Sanwa JLF"><strong>Joystick Sanwa JLF-TPRG-8AYT</strong> — super silencieux — chez SmallCab</td><td>1</td><td><a href="https://www.google.com/search?q=joystick+sanwa+JLF-TPRG-8AYT+silencieux" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/seimitsu-ps15-vert.png" alt="Bouton Seimitsu PS-15 vert"><strong>Boutons Seimitsu PS-15</strong> Ø30mm verts — faible profondeur, super silencieux — chez SmallCab</td><td>6</td><td><a href="https://www.google.com/search?q=seimitsu+PS-15+30mm+vert" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Indicateurs</td><td><img src="/images/bom/leds-jauge.png" alt="LEDs multicolores"><strong>4 LEDs</strong> — rose, bleu, vert, jaune — jauge de niveau batterie sur le côté</td><td>4</td><td><a href="https://www.google.com/search?q=leds+5mm+diffusantes+couleurs" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Connectique</td><td><img src="/images/bom/rallonge-usb-mount.png" alt="Rallonge USB panel mount"><strong>Rallonge USB</strong> type mount, fixation par vis — plaque arrière</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+usb+male+femelle+panel+mount" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal">Vis métal + <strong>rondelles + écrous</strong> (fixation vitre plexi) + mastic + colle sans solvant</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+2x10mm+2x6mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>`;

// supprime la ligne Drive
const di = lines.findIndex(l => l.includes('drive.google.com'));
if (di >= 0) { lines.splice(di, 1); while (lines[di] !== undefined && lines[di].trim() === '') lines.splice(di, 1); }

// insère le BOM après le premier --- suivant l'image de tête
const imgIdx = lines.findIndex(l => l.startsWith('![]'));
const sepIdx = lines.findIndex((l, i) => i > imgIdx && l.trim() === '---');
lines.splice(sepIdx + 1, 0, '', ...bom.split('\n'), '');

fs.writeFileSync(f, lines.join('\n'));
console.log('BOM insérée, lignes tableau:', bom.split('\n').filter(l => l.startsWith('<tr>')).length);
