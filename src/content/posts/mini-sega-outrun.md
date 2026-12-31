---
title: Mini OutRun
slug: mini-sega-outrun
date: 2021-01-25
updated: 2026-12-28
tags:
  - BARTOPS
authors:
  - BudDevil
  - Frakasss
  - Ian57
  - eLLuiGi
feature: /images/mini-sega-outrun/IMG_20210108_215400-1.jpg
excerpt: "Hommage à la borne SEGA OutRun : spinner, pédales, levier de vitesse et compteurs."
featured: false
visible: true
license: true
support: true
watermark: true
---

![Mini OutRun](/images/mini-sega-outrun/IMG_20210108_215400.jpg)

***

<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3 B+"><strong>Raspberry Pi 3 modèle B+</strong> (seul modèle testé)</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B%2B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Kit radiateurs Raspberry Pi"><strong>Kit de radiateurs</strong> pour Raspberry Pi</td><td>1 lot</td><td><a href="https://www.google.com/search?q=kit+radiateurs+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-recalbox.png" alt="Carte microSD Recalbox"><strong>Carte microSD classe 10</strong> — système Recalbox</td><td>1</td><td><a href="https://www.google.com/search?q=carte+micro+sd+classe+10+raspberry" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/rallonge-microsd-tf.png" alt="Rallonge microSD TF"><strong>Rallonge microSD</strong> — déporte le slot</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+extension+micro+sd+TF" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/pcb-outrun.png" alt="PCB OutRun Game Makers"><a href="/projets/kit-outrun/" class="gm-pcb-link" style="color: var(--color-neon-300); text-decoration: underline; text-decoration-color: rgba(255, 107, 26, 0.5); text-underline-offset: 3px; background: rgba(255, 107, 26, 0.12); padding: 0.15em 0.4em; border-radius: 4px; font-weight: 600; transition: background 0.15s ease, color 0.15s ease;" onmouseover="this.style.background='rgba(255, 107, 26, 0.25)'" onmouseout="this.style.background='rgba(255, 107, 26, 0.12)'">5 PCB OutRun</a> — cartes maison Game Makers (**D-SUB IN**, ampli, etc.)</td><td>5</td><td>—</td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/nappes-jst.png" alt="Nappes JST"><strong>Nappes JST</strong> pour connexion PCB (longueurs variées selon l'emplacement)</td><td>—</td><td><a href="https://www.google.com/search?q=nappes+jst+connexion+pcb" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40×10mm 5V</strong></td><td>1</td><td><a href="https://www.google.com/search?q=ventilateur+40x40x10mm+5V" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-60x60x25-sunon.png" alt="Ventilateur Sunon 60x60x25 12V"><strong>Ventilateur Sunon MF60251VX-1000U-A99</strong> — 60×60×25mm, 12V DC 1,56W, 5200 tr/min, 45,9 m³/h « Breeze »</td><td>1</td><td><a href="https://www.google.com/search?q=Sunon+MF60251VX+ventilateur+60x60x25+12V" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/grille-ventilateur-40.png" alt="Grille ventilateur 40mm"><strong>Grille de protection</strong> métal ventilateur 40×40mm</td><td>1</td><td><a href="https://www.google.com/search?q=grille+protection+ventilateur+40mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-arcade-5v-12v.png" alt="Alimentation arcade 5V/12V"><img src="/images/bom/alim-arcade-schema.png" alt="Schéma de câblage alimentation arcade"><strong>Alimentation arcade 5V 3A / 12V 3A</strong> à découpage — entrée 220V, bornier à vis — chez SmallCab</td><td>1</td><td><a href="https://www.google.com/search?q=alimentation+arcade+5V+3a+12V+3a" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/emi-filtre-c14.png" alt="Bloc filtre EMI + C14 + interrupteur"><strong>Bloc filtre EMI secteur</strong> — embase C14 + interrupteur + fusible intégrés, 10A/250V</td><td>1</td><td><a href="https://www.google.com/search?q=filtre+EMI+embase+C14+interrupteur+10a+BSS2C" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/fil-20awg.png" alt="Fil 20 AWG"><strong>Fil 20 AWG</strong> — section puissance</td><td>—</td><td><a href="https://www.google.com/search?q=cable+20+AWG" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/interrupteur-kcd11.png" alt="Interrupteur KCD11"><img src="/images/bom/kcd11-schema.png" alt="Schéma interrupteur KCD11"><strong>Interrupteurs à bascule KCD11</strong> — SPST 2 broches, ON/OFF, 10×15mm, 3A/250V</td><td>3</td><td><a href="https://www.google.com/search?q=interrupteur+bascule+KCD11+10x15mm+SPST" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/neiman-contacteur-cle.png" alt="Neiman contacteur à clé"><strong>Neiman</strong> — contacteur à clé 2 positions</td><td>1</td><td><a href="https://www.google.com/search?q=neiman+contacteur+a+cle+arcade" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/microswitch-zhida.png" alt="Micro-switch ZHIDA"><strong>Micro-switchs</strong> (type ZHIDA) — fin de course, levier à cosses</td><td>2</td><td><a href="https://www.google.com/search?q=micro+switch+fin+de+course+arcade" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/lcd-9p7-1024x768.png" alt="Dalle LCD 9,7 pouces + contrôleur"><strong>Dalle LCD 9,7" 1024×768 4/3</strong> (LP097X02-SLAA / LTN097XL01-H01) + carte contrôleur HDMI/VGA + télécommande IR</td><td>1</td><td><a href="https://www.google.com/search?q=dalle+lcd+9.7+1024x768+LP097X02+controleur+hdmi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/cable-hdmi-plat.png" alt="Câble HDMI plat"><strong>Câble HDMI</strong> — Pi → carte contrôleur</td><td>1</td><td><a href="https://www.google.com/search?q=cable+hdmi+court" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Éclairage</td><td><img src="/images/bom/bande-led-rgb.png" alt="Bande LED 5V RGB"><strong>Bande LED 5V RGB</strong> adressable — chez Action</td><td>1</td><td><a href="https://www.google.com/search?q=bande+led+5V+rgb" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Éclairage</td><td><img src="/images/bom/led-xpe-t6.png" alt="LED XPE T6 sur PCB étoile"><strong>LEDs haute puissance XML XPE T6</strong> 1-3W sur PCB étoile alu Ø20mm, blanc chaud — rétroéclairage des compteurs</td><td>2</td><td><a href="https://www.google.com/search?q=led+XPE+T6+1w+3w+PCB+etoile+20mm+blanc+chaud" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/pam-8610.png" alt="Module ampli PAM 8610">Module ampli <strong>PAM 8610</strong> stéréo 2×15W 12V classe D + potentiomètre de volume</td><td>1</td><td><a href="https://www.google.com/search?q=PAM8610+module+ampli+12V+potentiometre" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/hp-60mm-10w.png" alt="haut-parleur 60mm 10W"><img src="/images/bom/hp-60mm-8ohm-schema.png" alt="Schéma haut-parleur Ø60mm"><strong>Haut-parleurs Ø60mm 8Ω 10W</strong> — fixation carrée 4 trous — chez SmallCab</td><td>3</td><td><a href="https://www.google.com/search?q=haut+parleur+60mm+8+ohm+10w" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/rallonge-jack-mm.png" alt="Câble jack 3,5mm mâle mâle"><strong>Câbles jack 3,5mm</strong> mâle/mâle</td><td>2</td><td><a href="https://www.google.com/search?q=cable+jack+3.5mm+male+male" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/spinner-spintrak.png" alt="Spinner Spin Trak"><strong>Spinner Spin Trak</strong> — spinner optique arcade + bouton (volant) — chez SmallCab</td><td>1</td><td><a href="https://www.google.com/search?q=spinner+spintrak+arcade+smallcab" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/pedale-microswitch.png" alt="Pédale avec microswitch"><strong>Pédales</strong> de commande avec microswitch intégré — accélérateur / frein</td><td>2</td><td><a href="https://www.google.com/search?q=pedale+commande+au+pied+microswitch" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/levier-vitesse.png" alt="Levier de vitesse arcade"><strong>Levier de vitesse</strong> arcade — pommeau 8,5cm, fixation à vis, microswitchs intégrés</td><td>1</td><td><a href="https://www.google.com/search?q=levier+de+vitesse+arcade+microswitch" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/boutons-a101-6x6.png" alt="Boutons A101 6x6"><strong>Boutons ronds à capuchon A101</strong> multicolores (Ø4,5×7,4mm) sur interrupteur tactile 6×6mm</td><td>4</td><td><a href="https://www.google.com/search?q=bouton+poussoir+rond+micro+switch" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/boutons-a05.png" alt="Boutons A05"><strong>Boutons rectangulaires noirs à capuchon A05</strong> sur interrupteur tactile</td><td>4</td><td><a href="https://www.google.com/search?q=bouton+poussoir+rectangulaire+noir+micro+switch" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/capuchon-potentiometre.png" alt="Capuchon de potentiomètre"><strong>Capuchon de potentiomètre</strong> rouge — volume</td><td>1</td><td><a href="https://www.google.com/search?q=capuchon+potentiometre+rouge" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Électronique</td><td><img src="/images/bom/relais-temporise-5v.png" alt="Module relais temporisé 5V"><strong>Module relais temporisé 5V</strong> (type SRD-05VDC-SL-C, réglable 0-10s) — déclenche le ventilateur Breeze en différé à l'accélération (effet vent)</td><td>1</td><td><a href="https://www.google.com/search?q=module+relais+temporise+5V+retard+enclenchement" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Électronique</td><td><img src="/images/bom/moteur-vibration-m20.png" alt="Moteur vibrant M20"><strong>Moteur vibrant M20</strong> — roue excentrique laiton, DC 1,5-6V ~1000 tr/min — retour de force (rumble)</td><td>1</td><td><a href="https://www.google.com/search?q=moteur+vibrant+5V+vibration" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Électronique</td><td><img src="/images/bom/resistance-100ohm.png" alt="Résistance 100 ohms"><strong>Résistance 100Ω</strong> — pour les LEDs</td><td>1</td><td><a href="https://www.google.com/search?q=resistance+100+ohms" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/cable-rs232-db9.png" alt="Câble RS-232 DB9"><strong>Câble RS-232 DB9 mâle-mâle droit</strong> ~3m (type Nanocable 10.14.0103) — liaison des compteurs</td><td>1</td><td><a href="https://www.google.com/search?q=cable+rs232+droit+male+male" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/rallonge-usb-mount.png" alt="Rallonge USB panel mount"><strong>Rallonge USB</strong> type mount, fixation par vis — déporte le port USB du Raspberry Pi sur le côté du châssis Body V3</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+usb+male+femelle+panel+mount" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/rallonge-rj45.png" alt="Rallonge RJ45 panel mount"><strong>Rallonge RJ45</strong> type mount CAT5, fixation par vis — déporte le port Ethernet RJ45 du Raspberry Pi sur le côté du châssis Body V3</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+rj45+panel+mount" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal">Vis métal <strong>2×10mm</strong>, <strong>2×6mm</strong> et <strong>2×(2,5×30mm)</strong> pour le ventilateur 12V</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+2x10mm+2x6mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Fixation</td><td><img src="/images/bom/patins.png" alt="Patins antidérapants"><strong>Patins Ø11mm</strong></td><td>4</td><td><a href="https://www.google.com/search?q=patins+11mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 3 modèle B+ (châssis V2). Une **nouvelle version universelle du corps principal (Body V3)** permet désormais d'utiliser **n'importe quel modèle de Raspberry Pi (Pi 2, 3, 4, 5…)** grâce à un montage interne et des rallonges USB/RJ45 panel-mount.


Les fichiers .STL, les stickers, etc :

<p class="gm-dl"><a class="gm-dl-btn" href="https://makerworld.com/fr/models/3986343-mini-out-run#profileId-4655219" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 21 7.5v9l-9 5-9-5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.5"/></svg><span>MINI OUTRUN SUR MAKERWORLD<small>Fichiers STL · stickers · profils d'impression — cliquez pour télécharger</small></span></a></p>

***

**Présentation du projet :**

La borne originale OutRun a fait un véritable carton à sa sortie en 1986 au Japon !
Ce jeu mythique a passionné des générations et reste indémodable ! C'était donc normal de lui rendre un hommage digne de ce nom en réalisant une version "mini" équipée de quelques gadgets plutôt sympas !

![Mini OutRun – photo 1](/images/mini-sega-outrun/The-proposed-OutRun-cabinet-car.png)

Nous tenons à remercier **[Art'Cab](/partenaires#artcab)** pour nous avoir fourni une partie du matériel "arcade".

***

**Sommaire :**

1. [Conception & Impression 3D](#chap-1)
   - [Le Design](#design)
   - [La Breeze](#breeze)
   - [Vibrations au freinage](#vibrations)
   - [La structure](#structure)
   - [L'impression des différentes pièces](#impression)
   - [Assemblage des pièces 3D](#assemblage)
   - [Les Stickers](#stickers)
2. [Préparation & Finitions](#chap-2)
   - [Montage à blanc](#montage-a-blanc)
   - [Ponçage et préparation](#poncage)
   - [Peinture](#peinture)
   - [Pose des stickers](#pose-stickers)
3. [Électronique & Câblage](#chap-3)
   - [Conception de 5 PCB](#pcb)
   - [Schéma électrique simplifié de la borne](#schema-borne)
   - [Schéma électrique simplifié du pédalier](#schema-pedalier)
   - [Montage des PCB et divers éléments](#montage-pcb)
   - [Montage et réglage du relais pour la Breeze](#relais-breeze)
   - [L'alimentation](#alimentation)
   - [Tests et réglage de l'alimentation](#tests-alim)
   - [Amplificateur audio 12V PAM 8610](#ampli)
   - [Neiman](#neiman)
4. [Assemblage final & Résultat](#chap-4)
   - [Les haut-parleurs](#haut-parleurs)
   - [Rétroéclairage des compteurs](#retro-eclairage)
   - [Tableau de bord](#tableau-de-bord)
   - [Bezel](#bezel)
   - [Topper](#topper)
   - [Pédalier](#pedalier)
   - [⚠️ Attention : le câble RS 232 doit être DROIT !](#cable-rs232)
   - [Résultat](#resultat)
   - [Vidéo réalisée lors de nos essais](#video)

***

<h2 id="chap-1">1. Conception &amp; Impression 3D</h2>

<h3 id="design">Le Design :</h3>

Inspiré d’une création antérieure signée [CircuitBeard](https://circuitbeard.co.uk/2017/08/28/tomy-turnin-turbo-dashboard-outrun-arcade/), nous avons décidé de garder les traits spécifiques de la borne en la réduisant au maximum.
Le but est de conserver une bonne ergonomie avec de bonnes proportions !
Pas facile à réaliser en conservant un bon angle de vision mais nous pensons avoir trouvé le bon compromis !

Un volant, une boîte de vitesses et 2 pédales, tous les ingrédients sont là pour s'amuser mais ce n'est pas tout !

_Quelques esquisses lors de la conception :_

![Mini OutRun – Le Design – photo 1](/images/mini-sega-outrun/118891950_316996536392085_5271924129227419090_n.png) ![Mini OutRun – Le Design – photo 2](/images/mini-sega-outrun/118989134_316996636392075_2446723675487059411_n.png) ![Mini OutRun – Le Design – photo 3](/images/mini-sega-outrun/uhwn.png)
![Mini OutRun – Le Design – photo 4](/images/mini-sega-outrun/118901595_316996873058718_4816131958026644737_o.jpg) ![Mini OutRun – Le Design – photo 5](/images/mini-sega-outrun/118875857_316996773058728_4587502347773123324_o.jpg) ![Mini OutRun – Le Design – photo 6](/images/mini-sega-outrun/118915855_316996963058709_7082512252174723488_o.jpg)

***

Nous avons quelques idées pour améliorer l'expérience en jeu comme :

<h3 id="breeze">La Breeze :</h3>

Une des nouveautés que nous avons voulu absolument ajouter ! Mais c'est quoi la **Breeze** au fait ?

>
> \- C'est tout simplement un flux d'air assuré par un ventilateur puissant qui vous donne une immersion supplémentaire lorsque vous la sentez sur votre visage et vos mains !

À noter : cette appellation vient de l'invention de **Mister X** et **Olivier WahWah** lors de leur projet de restauration de la borne OutRun — du vent sortait de la borne proportionnellement à l'accélération et à la vitesse ! [Nous ici, on ne fera que déclencher le vent après quelques secondes d'appui sur la pédale : nous avons simplement repris le nom, sans copier le fonctionnement ingénieux de Mister X.](https://www.youtube.com/watch?v=3ayW7PL-lg0&t=3667s)

![Mini OutRun – La Breeze – photo 1](/images/mini-sega-outrun/118936239_316996699725402_7463597922935286672_o-1.png) ![Mini OutRun – La Breeze – photo 2](/images/mini-sega-outrun/118889114_316996593058746_2392723968081668172_o-1.png)
![Mini OutRun – La Breeze – photo 3](/images/mini-sega-outrun/51T8mKkhrwL._AC_.jpg) ![Mini OutRun – La Breeze – photo 4](/images/mini-sega-outrun/41pzLLPoN-L._AC_.jpg)

***

<h3 id="vibrations">Vibrations au freinage :</h3>

\- Afin d'augmenter encore l'immersion ! Un moteur "petit mais costaud" assurera des vibrations lors des freinages !

![Mini OutRun – Vibrations au freinage – photo 1](/images/mini-sega-outrun/51Cuv-YWenL._SL1001_.jpg)

***

<h3 id="structure">La structure :</h3>

> **💡 Évolution V3 : Corps principal universel (compatible tous Raspberry Pi)**
>
> **Pourquoi cette évolution :** Sur l'ancienne version (Body V2), le Raspberry Pi se fixait directement contre la paroi droite pour que ses ports USB et RJ45 affleurent à travers les découpes extérieures. C'était pratique, mais cela imposait de modifier et d'imprimer une version différente du corps principal selon le modèle de Raspberry Pi utilisé.
>
> **Ce qui change sur le Body V3 :** Le support à 4 plots du Raspberry Pi est désormais recentré à l'intérieur du châssis, et la paroi droite accueille deux emplacements normalisés pour visser une **rallonge USB type mount** et une **rallonge RJ45 type mount CAT5** reliées au Pi. Le châssis devient ainsi **100 % universel** quel que soit le modèle de Raspberry Pi.
>
> **Déport de la carte contrôleur LCD (`Support Carte.stl`) :** Pour libérer l'espace interne nécessaire au recentrage du Raspberry Pi sur le Body V3, l'emplacement de la carte contrôleur LCD (auparavant situé au fond du châssis à côté du Pi sur le Body V2) a été supprimé et déporté directement à l'arrière du bezel grâce à une nouvelle pièce à double fonction : **`Support Carte.stl`**. Cette pièce se visse dans le bezel (vis type Phillips) pour **maintenir l'écran LCD 9,7" bien plaqué** tout en servant de **support de fixation à la carte contrôleur LCD**.

![Mini OutRun – Body V3 universel](/images/mini-sega-outrun/body-v3-universel.jpg)
*Corps principal Body V3 (universel) : support Pi recentré sur 4 plots internes, emplacements panel-mount USB/RJ45 à droite et suppression du support de carte LCD au fond.*

![Mini OutRun – Body V2 ancien](/images/mini-sega-outrun/body-v2-ancien.jpg)
*Ancien corps principal Body V2 : accès direct aux ports du Pi sur le côté droit et support de carte contrôleur LCD intégré au fond du châssis.*

![Mini OutRun – Support Carte.stl](/images/mini-sega-outrun/support-carte-bezel.jpg)
*Nouvelle pièce « Support Carte.stl » (en jaune) fixée à l'arrière du bezel : plaque la dalle LCD 9,7" et accueille la carte contrôleur vidéo.*

\- Elle se compose de plusieurs parties dont le "corps" est la principale pièce, la plus grosse et la plus longue à imprimer. Il aura fallu 5 jours en 0,2 mm avec un taux de remplissage à 30% !

_Le Corps ci-dessous :_

![Mini OutRun – La structure – photo 1](/images/mini-sega-outrun/IMG_20201108_210303-1.jpg)

> Ce n'est pas la bouteille qu'il faut regarder ! C'est la pièce juste à côté !

![Mini OutRun – La structure – photo 2](/images/mini-sega-outrun/IMG_20201108_220829.jpg) ![Mini OutRun – La structure – photo 3](/images/mini-sega-outrun/IMG_20201108_220842.jpg)
![Mini OutRun – La structure – photo 4](/images/mini-sega-outrun/IMG_20201108_220858_1.jpg) ![Mini OutRun – La structure – photo 5](/images/mini-sega-outrun/IMG_20201108_220906.jpg)

***

<h3 id="impression">L'impression des différentes pièces :</h3>

\- J'utilise du PLA noir de qualité avec un remplissage de 30%, 2 épaisseurs de coque.

 Au total il faut compter presque deux semaines pour imprimer la totalité des pièces !

![Mini OutRun – L'impression des différentes pièces – photo 1](/images/mini-sega-outrun/20201109_135743.jpg) ![Mini OutRun – L'impression des différentes pièces – photo 2](/images/mini-sega-outrun/20201111_144205.jpg) ![Mini OutRun – L'impression des différentes pièces – photo 3](/images/mini-sega-outrun/20201111_144237.jpg)
![Mini OutRun – L'impression des différentes pièces – photo 4](/images/mini-sega-outrun/20201111_144249.jpg) ![Mini OutRun – L'impression des différentes pièces – photo 5](/images/mini-sega-outrun/20201111_144310.jpg)
![Mini OutRun – L'impression des différentes pièces – photo 6](/images/mini-sega-outrun/20201111_144333.jpg) ![Mini OutRun – L'impression des différentes pièces – photo 7](/images/mini-sega-outrun/20201111_144412.jpg)

***

**&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;**

<h3 id="assemblage">Assemblage des pièces 3D:</h3>

**Un petit guide de montage a été réalisé** &gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;[**ici**](/montage-global-borne-outrun/)**&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;**

**&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;&lt;&gt;**

***

<h3 id="stickers">Les Stickers :</h3>

Nous avons réalisé et reproduit des stickers sur Adobe Illustrator, avec l'aide de **Ian57**, nous avons réussi à sortir des planches de grande qualité ; voici quelques exemples et tests que nous avons réalisés :

![Mini OutRun – Les Stickers – photo 1](/images/mini-sega-outrun/OR.jpg) ![Mini OutRun – Les Stickers – photo 2](/images/mini-sega-outrun/gfdown.png)
![Mini OutRun – Les Stickers – photo 3](/images/mini-sega-outrun/unknfdsdfsown.png) ![Mini OutRun – Les Stickers – photo 4](/images/mini-sega-outrun/sdfown.png)

![Mini OutRun – Les Stickers – photo 5](/images/mini-sega-outrun/unkgghtnown.png) ![Mini OutRun – Les Stickers – photo 6](/images/mini-sega-outrun/unknhgown.png) ![Mini OutRun – Les Stickers – photo 7](/images/mini-sega-outrun/20201204_fdsfsd114229.jpg)
![Mini OutRun – Les Stickers – photo 8](/images/mini-sega-outrun/20210105_140657.jpg) ![Mini OutRun – Les Stickers – photo 9](/images/mini-sega-outrun/130123524_38733842fdsfsdf9357895_7061346701317877764_o.jpg) ![Mini OutRun – Les Stickers – photo 10](/images/mini-sega-outrun/IMG_20201221_142849.jpg)
![Mini OutRun – Les Stickers – photo 11](/images/mini-sega-outrun/IMG_20201230_170843.jpg) ![Mini OutRun – Les Stickers – photo 12](/images/mini-sega-outrun/unkfdnown.png)

Le but est de couvrir intégralement la borne sur les faces visibles.
Certains stickers sont laminés afin d'être encore plus résistants.

***

<h2 id="chap-2">2. Préparation &amp; Finitions</h2>

<h3 id="montage-a-blanc">Montage à blanc :</h3>

 Avant d'aller plus loin, je dois m'assurer que tout s'emboîte parfaitement, détecter les problèmes liés aux erreurs de conception et améliorer ce qui peut l'être encore...En l'occurrence tout va bien !

\- Pas de décalages disgracieux ou d'anomalies visibles.

![Mini OutRun – Montage à blanc – photo 1](/images/mini-sega-outrun/IMG_20201213_141614.jpg) ![Mini OutRun – Montage à blanc – photo 2](/images/mini-sega-outrun/IMG_20201213_141619.jpg) ![Mini OutRun – Montage à blanc – photo 3](/images/mini-sega-outrun/IMG_20201213_141646.jpg)
![Mini OutRun – Montage à blanc – photo 4](/images/mini-sega-outrun/IMG_20201213_141745_1.jpg) ![Mini OutRun – Montage à blanc – photo 5](/images/mini-sega-outrun/IMG_20201213_141807.jpg) ![Mini OutRun – Montage à blanc – photo 6](/images/mini-sega-outrun/IMG_20201213_141810.jpg)
![Mini OutRun – Montage à blanc – photo 7](/images/mini-sega-outrun/IMG_20201213_141822.jpg) ![Mini OutRun – Montage à blanc – photo 8](/images/mini-sega-outrun/IMG_20201213_141831.jpg)

***

<h3 id="poncage">Ponçage et préparation :</h3>

_La seule pièce concernée par cette étape est le "Corps", les autres pièces sont suffisamment propres pour recevoir les stickers directement._

- Pour la première phase du ponçage, je recommande des disques abrasifs perforés pour ponceuse de grain 240 pour enlever le plus gros à la main, le but est de dégrossir, vous pouvez utiliser une ponceuse mais à faible vitesse.
- On applique ensuite du mastic de carrosserie pour boucher les creux, et les grosses imperfections.
- On ponce de nouveau à la main ou à la machine mais avec parcimonie toujours avec les disques de 240.
- On dégraisse toutes les pièces avec "du dégraissant", étape très importante.
- On applique ensuite du Primaire adhérent Plastique.
- Appliquer ensuite généreusement l'apprêt 2 couches minimum, il faut que les défauts ne soient plus visibles.
- Poncer ensuite avec du papier sec de grain 500.
- Poncer à nouveau avec du papier à l'eau de grain 800.
- À cette étape la borne doit être parfaitement lisse. **La matière utilisée est du PLA, au-dessus de 60 °C il fond et n'aime pas les UV! Je vous conseille fortement de faire attention avec la ponceuse, le séchage au soleil est à proscrire !**

![Mini OutRun – Ponçage et préparation – photo 1](/images/mini-sega-outrun/20201117_202401.jpg) ![Mini OutRun – Ponçage et préparation – photo 2](/images/mini-sega-outrun/IMG_20201118_151104.jpg) ![Mini OutRun – Ponçage et préparation – photo 3](/images/mini-sega-outrun/IMG_20201118_151110.jpg)
![Mini OutRun – Ponçage et préparation – photo 4](/images/mini-sega-outrun/IMG_20201118_151114.jpg) ![Mini OutRun – Ponçage et préparation – photo 5](/images/mini-sega-outrun/IMG_20201118_174459.jpg) ![Mini OutRun – Ponçage et préparation – photo 6](/images/mini-sega-outrun/IMG_20201118_174503.jpg)

***

<h3 id="peinture">Peinture :</h3>

Après une séance de ponçage intensive, un coup d'apprêt, ponçage de nouveau, on passe les pièces à la peinture.

\- J'utilise de l'apprêt, de la peinture et du vernis en bombe de qualité.

\- Attention à l'excédent de peinture qui risque d'empêcher certains emboîtements.

\- Une fois sèche, vous pouvez poser les 4 patins.

![Mini OutRun – Peinture – photo 1](/images/mini-sega-outrun/20201129_171751-1.jpg) ![Mini OutRun – Peinture – photo 2](/images/mini-sega-outrun/20201129_171846-1.jpg) ![Mini OutRun – Peinture – photo 3](/images/mini-sega-outrun/20201129_171920-1.jpg)

***

<h3 id="pose-stickers">Pose des stickers :</h3>

On pose les différents stickers sur le corps de la borne **uniquement**, certains nécessitent d'être retouchés au scalpel comme ici pour réaliser les orifices du **Raspberry Pi** et du Neiman :

![Mini OutRun – Pose des stickers – photo 1](/images/mini-sega-outrun/20201207_114714.jpg) ![Mini OutRun – Pose des stickers – photo 2](/images/mini-sega-outrun/IMG_20201221_205847.jpg) ![Mini OutRun – Pose des stickers – photo 3](/images/mini-sega-outrun/IMG_20201221_205851.jpg)
![Mini OutRun – Pose des stickers – photo 4](/images/mini-sega-outrun/IMG_20201221_205856.jpg) ![Mini OutRun – Pose des stickers – photo 5](/images/mini-sega-outrun/IMG_20201221_205901.jpg)

Les stickers des Sides sont à mettre à la fin, lorsque la borne sera terminée afin de cacher les trous.

***

<h2 id="chap-3">3. Électronique &amp; Câblage</h2>

<h3 id="pcb">Conception de 5 PCB :</h3>

Afin de faciliter la fabrication de notre mini OutRun, nous avons réalisé <a href="/projets/kit-outrun/" class="gm-pcb-link" style="color: var(--color-neon-300); text-decoration: underline; text-decoration-color: rgba(255, 107, 26, 0.5); text-underline-offset: 3px; background: rgba(255, 107, 26, 0.12); padding: 0.15em 0.4em; border-radius: 4px; font-weight: 600; transition: background 0.15s ease, color 0.15s ease;" onmouseover="this.style.background='rgba(255, 107, 26, 0.25)'" onmouseout="this.style.background='rgba(255, 107, 26, 0.12)'">5 PCB OutRun</a> :

- **D-Pad** : pour la navigation dans les menus, elle se trouve sur le tableau de bord
- **PCB de Contrôle** : pour les boutons A-B-X-Y-START-SELECT, qui se trouve en façade de la borne et le levier de vitesse.
- **OutRun Master Board (OMB)** : sur laquelle toutes les autres **PCB** sont raccordées, elle se branche directement sur les ports `GPIO` d'un Raspberry Pi 3 modèle B+ (seul modèle testé).
- **D-Sub IN** : Qui se fixe à l'intérieur de la borne et permet de communiquer avec le pédalier avec un câble DB-9 (**RS232**).
- **D-Sub OUT** : Qui se fixe à l'intérieur du pédalier et permet de communiquer avec la borne et les différents éléments (pédales, Leds, **Breeze**, etc).

![Mini OutRun – Conception de 5 PCB – photo 1](/images/_commun/IMG_20201023_173702.jpg) ![Mini OutRun – Conception de 5 PCB – photo 2](/images/_commun/IMG_20201023_173712-1.jpg)

***

**Principe de fonctionnement :**

La simplicité même ! Il suffit de plug les nappes de câbles **JST** sur les différentes **PCB** jusqu'à la **Master Board** qui est elle-même pluggée sur les ports `GPIO` du **Raspberry Pi**.

On active ensuite l'option `controllers.gpio.enabled=1` dans le Recalbox.conf et le tour est joué !

![Mini OutRun – Conception de 5 PCB – photo 3](/images/_commun/IMG_20201023_174308.jpg) ![Mini OutRun – Conception de 5 PCB – photo 4](/images/_commun/IMG_20201023_174310.jpg)
![Mini OutRun – Conception de 5 PCB – photo 5](/images/_commun/IMG_20201023_174314.jpg) ![Mini OutRun – Conception de 5 PCB – photo 6](/images/_commun/IMG_20201023_174318.jpg)

![Mini OutRun – Conception de 5 PCB – photo 7](/images/mini-sega-outrun/IMG_20201023_174926-1.jpg) ![Mini OutRun – Conception de 5 PCB – photo 8](/images/mini-sega-outrun/IMG_20201023_174943-1.jpg) ![Mini OutRun – Conception de 5 PCB – photo 9](/images/mini-sega-outrun/IMG_20201023_174949-1.jpg)

***

**OutRun Master Board  (OMB) :**

C'est la **PCB** principale, la **Master Board** est alimentée par du `5V` à travers le connecteur bleu et permet :

\- D'alimenter le **Raspberry Pi** en `5V` à travers les `GPIO`. (s'assurer de la bonne tension de l'alimentation)

\- De brancher et contrôler la vitesse d'un ventilateur `5V`, vous pouvez réduire le bruit et contrôler le flux d'air.

\- De brancher et d'alimenter directement les LED de la borne (Topper).

\- De supprimer les parasites sonores grâce à des filtres incorporés, il suffit de brancher la prise jack sortie du **Raspberry Pi** à la **Master Board** puis repartir de celle-ci vers l'amplificateur. Le son sera atténué mais pur !

\- Vous pouvez à partir d'un bouton branché sur le slot ON/OFF de la carte, utiliser la fonction Shutdown présente dans Recalbox. En appuyant sur celui-ci, la borne s'éteint. ( il faut activer cette option dans le recalbox.conf)

![Mini OutRun – Conception de 5 PCB – photo 10](/images/_commun/IMG_20201023_173841-2.jpg) ![Mini OutRun – Conception de 5 PCB – photo 11](/images/_commun/IMG_20201023_173846-2.jpg)

***

<h3 id="schema-borne">Schéma électrique simplifié de la borne:</h3>

Ne pas oublier que le **Raspberry Pi** est alimenté par la pcb **OMB** !

![Mini OutRun – Schéma électrique simplifié de la borne – photo 1](/images/mini-sega-outrun/Breeze-1.png)

***

<h3 id="schema-pedalier">Schéma électrique simplifié du pédalier :</h3>

![Mini OutRun – Schéma électrique simplifié du pédalier – photo 1](/images/mini-sega-outrun/P-dalier.png)

***

<h3 id="montage-pcb">Montage des PCB et divers éléments :</h3>

> **💡 Version Body V3 :** le Raspberry Pi se visse sur les 4 plots centraux et se raccorde aux rallonges USB et RJ45 panel-mount fixées sur la paroi droite.

Le montage commence en fixant les <a href="/projets/kit-outrun/" class="gm-pcb-link" style="color: var(--color-neon-300); text-decoration: underline; text-decoration-color: rgba(255, 107, 26, 0.5); text-underline-offset: 3px; background: rgba(255, 107, 26, 0.12); padding: 0.15em 0.4em; border-radius: 4px; font-weight: 600; transition: background 0.15s ease, color 0.15s ease;" onmouseover="this.style.background='rgba(255, 107, 26, 0.25)'" onmouseout="this.style.background='rgba(255, 107, 26, 0.12)'">5 PCB OutRun</a> à l'intérieur de la borne :

![Mini OutRun – Montage des PCB et divers éléments – photo 1](/images/mini-sega-outrun/20201130_205941-1.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 2](/images/mini-sega-outrun/20201130_210023-1.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 3](/images/mini-sega-outrun/IMG_20201130_205912-1.jpg)
![Mini OutRun – Montage des PCB et divers éléments – photo 4](/images/mini-sega-outrun/IMG_20201201_160721-1.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 5](/images/mini-sega-outrun/IMG_20201201_160740-1.jpg)

\- J'utilise des vis **2×6mm**,  je place et visse la **PCB de contrôle** sur la face de la borne en ayant pris soin avant de mettre en place les boutons cylindriques.

\- Je visse ensuite la **PCB** **D-SUB IN** à l'arrière et enfin la **PCB** de l'amplificateur **PAM 8610**.

\- J'en profite aussi pour visser mon ventilateur `12V` dédié à la **Breeze** avec les deux orifices du haut prévus avec des vis de **2.5x30mm**.

***

\- Je fixe ma rallonge SD dans l'orifice prévu à l'arrière avec un peu de colle.
\- Je place ensuite mon **Raspberry Pi**, mon ventilateur 40×40×10 avec sa grille qui assurera la ventilation dans la borne.

![Mini OutRun – Montage des PCB et divers éléments – photo 6](/images/mini-sega-outrun/IMG_20201221_210856-1.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 7](/images/mini-sega-outrun/IMG_20201221_210900-1.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 8](/images/mini-sega-outrun/IMG_20201222_145900-1.jpg)

***

\- Je branche maintenant ma **PCB** **OutRun Master Board** (**OMB**) sur les `GPIO` de mon **Raspberry Pi**.
\- Je branche mon ventilateur sur le bornier de l'**OMB**.
\- Je branche mon câble `HDMI`.
\- Je branche 1 câble Jack du PI à l'**OMB** puis un autre qui repart de la sortie de mon **OMB** jusqu'à la prise jack de l'amplificateur.

![Mini OutRun – Montage des PCB et divers éléments – photo 9](/images/mini-sega-outrun/IMG_20201222_153227.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 10](/images/mini-sega-outrun/IMG_20201222_154449.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 11](/images/mini-sega-outrun/IMG_20201222_153353.jpg)
![Mini OutRun – Montage des PCB et divers éléments – photo 12](/images/mini-sega-outrun/IMG_20201222_153802-1.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 13](/images/mini-sega-outrun/IMG_20201222_154524-1.jpg) ![Mini OutRun – Montage des PCB et divers éléments – photo 14](/images/mini-sega-outrun/IMG_20201222_154530-1.jpg)

***

<h3 id="relais-breeze">Montage et réglage du relais pour la Breeze :</h3>

La première étape consiste à brancher le relais sur une alimentation `5V` afin de régler le timer ! Mais quel Timer ?

\- Afin de rendre le principe plus sympa nous avons utilisé un relais temporisé, une sorte de retardateur qui permet de déclencher "la **Breeze**" qu'après une pression de 2 à 3 secondes sur la pédale.

\- Pour réaliser cette étape, vous devez brancher le relais sur l'alimentation `5V` et compter le temps que met le relais à se déclencher, un petit "CLAC" se fera entendre lors de son déclenchement.

\- Pour augmenter ou diminuer le délai, vous devez avant tout débrancher l'alimentation du secteur puis tourner plusieurs fois la petite vis qui se trouve à côté du relais à l'aide d'un tournevis adapté, un sens permet d'augmenter le délai, l'autre permet de le diminuer, à vous de trouver le bon sens !

\- Rebrancher l'alimentation et compter combien de temps le petit "CLAC" met à se faire entendre.

\- Répéter l'étape jusqu'au temps voulu.

\- Fixer ensuite le relais dans la borne avec le support prévu.

![Mini OutRun – Montage et réglage du relais pour la Breeze – photo 1](/images/mini-sega-outrun/IMG_20201222_145842.jpg) ![Mini OutRun – Montage et réglage du relais pour la Breeze – photo 2](/images/mini-sega-outrun/IMG_20201222_145845.jpg) ![Mini OutRun – Montage et réglage du relais pour la Breeze – photo 3](/images/mini-sega-outrun/IMG_20201222_160945.jpg)
![Mini OutRun – Montage et réglage du relais pour la Breeze – photo 4](/images/mini-sega-outrun/IMG_20201222_161004.jpg) ![Mini OutRun – Montage et réglage du relais pour la Breeze – photo 5](/images/mini-sega-outrun/IMG_20201222_161009.jpg)

\- Brancher ensuite le + du ventilateur (fil rouge) sur le deuxième slot du bornier du relais côté ventilateur Breeze (connecteur 3 pins).
\- Brancher un fil (rouge)  sur le premier slot du bornier (juste à côté de l'autre) qui sera relié au `+12V` de l'alimentation.
\- Le fil noir du ventilateur sera directement relié au GND (-V / COM) de l'alimentation.
\- Sur l'autre extrémité du relais temporisé, là où se trouve le petit bornier (2 pins) bleu foncé, brancher un fil rouge qui sera relié au + de la pcb **D-SUB IN**.
\- Brancher ensuite un fil noir qui sera relié au - de la pcb **D-SUB IN** comme dans les photos ci-dessus.

***

<h3 id="tests-alim">Tests et réglage de l'alimentation :</h3>

>
>  **Attention au `220v` !!**

> **IMPORTANT : régler la tension 5V AVANT de brancher l'OMB et le Raspberry Pi. Laissez-les débranchés pendant cette étape.**

- A l'aide d'un multimètre, contrôler la tension de la sortie `5V` pour atteindre au maximum `5,20v`.

- L'alimentation possède une petite vis permettant d'affiner le réglage. A l'aide d'un tournevis et d'un multimètre, vous pouvez changer la tension.

- Le `12V` est prédéfini, pas de réglage à faire mais ça ne vous empêche pas de contrôler la valeur de celle-ci.

***

<h3 id="alimentation">L'alimentation :</h3>

>  **Attention au `220v` !!**
>  L'alimentation ne doit en aucun cas être reliée au secteur durant ces opérations. Attention où vous mettez vos mains : du `220v` circule dans l'alimentation, ne touchez surtout pas les borniers à vis.

- Mettre en place le module EMI (bloc électrique).
- Souder/fixer la phase, le neutre et la masse, puis mettre de la gaine thermo rétractable pour isoler et rendre sécuritaire cette partie.

- Faire glisser la prise dans son logement et passer les vis de 3mm dans les trous, ne pas hésiter à repercer si les trous sont trop petits.

- Mettre les écrous et visser raisonnablement.

- Fixer ensuite l'alimentation au châssis, vous devez utiliser deux vis de diam 2,5 mm et de 10 mm de longueur environ, que vous passerez par l'arrière de la borne.
 - Positionner l'alimentation dans son logement et visser raisonnablement.

- Réaliser ensuite les branchements de la phase, neutre et terre.

![Mini OutRun – L'alimentation – photo 1](/images/mini-sega-outrun/IMG_20201226_230916.jpg) ![Mini OutRun – L'alimentation – photo 2](/images/mini-sega-outrun/IMG_20201226_230925.jpg) ![Mini OutRun – L'alimentation – photo 3](/images/mini-sega-outrun/IMG_20201226_230958.jpg)
![Mini OutRun – L'alimentation – photo 4](/images/mini-sega-outrun/IMG_20201226_231148.jpg) ![Mini OutRun – L'alimentation – photo 5](/images/mini-sega-outrun/IMG_20201226_231156.jpg) ![Mini OutRun – L'alimentation – photo 6](/images/mini-sega-outrun/IMG_20201226_232600.jpg) ![Mini OutRun – L'alimentation – photo 7](/images/mini-sega-outrun/IMG_20201226_232611.jpg)

***

<h3 id="ampli">Amplificateur audio 12V PAM 8610 :</h3>

>
>  **Attention au `220v` !!**

\- Brancher les câbles d'alimentation de l'amplificateur sur le `12V` et le GND (-V / COM) de l'alimentation.

![Mini OutRun – Amplificateur audio 12V PAM 8610 – photo 1](/images/mini-sega-outrun/IMG_20201227_183340-3.jpg)

***

<h3 id="neiman">Neiman :</h3>

\- Le Neiman assure le démarrage du PI, des leds et divers composants `5V` de la borne, il se clipse tout simplement dans son logement.

\- Le `+5V` de l'alimentation arrive au Neiman, puis du Neiman jusqu'au connecteur bleu de la **PCB** **OMB**. Lorsque vous tournerez la clef, la pcb **OMB** sera alimentée en `5V`.

Le - (`GND`) de la pcb **OMB** va directement à la masse (- / COM) de l'alimentation.

![Mini OutRun – Neiman – photo 1](/images/mini-sega-outrun/IMG_20201221_210010.jpg) ![Mini OutRun – Neiman – photo 2](/images/mini-sega-outrun/IMG_20201221_210015.jpg) ![Mini OutRun – Neiman – photo 3](/images/mini-sega-outrun/IMG_20201221_210101.jpg)
![Mini OutRun – Neiman – photo 4](/images/mini-sega-outrun/IMG_20201221_210116.jpg) ![Mini OutRun – Neiman – photo 5](/images/mini-sega-outrun/IMG_20201221_210120-1.jpg)

***

***

<h3 id="config-recalbox">Configuration Recalbox :</h3>

Pour utiliser les contrôles GPIO de l'OMB, ajoutez dans `recalbox.conf` :

`controllers.gpio.enabled=1`

Le spinner est reconnu nativement par MAME. Configurez-le dans les paramètres de MAME :

- **A** = accélérateur
- **B** = frein
- **X** et **Y** = vitesses
- **Select + Start** = quitter le jeu

<h2 id="chap-4">4. Assemblage final &amp; Résultat</h2>

<h3 id="haut-parleurs">Les haut-parleurs :</h3>

\- 2 haut-parleurs se fixent sur le support HP puis se glissent dans la borne, 4 vis **11×2mm** assurent son bon maintien.

\- Les relier à l'amplificateur en prenant garde aux polarités.

Le 3e haut-parleur qui lui sera dans le pédalier sera branché sur le bornier gauche "L" de l'ampli avec l'un des HP de la borne. Il y aura donc une sortie de l'ampli qui alimentera 2 haut-parleurs en même temps.

![Mini OutRun – Les haut-parleurs – photo 1](/images/mini-sega-outrun/IMG_20201227_183329.jpg) ![Mini OutRun – Les haut-parleurs – photo 2](/images/mini-sega-outrun/IMG_20201227_183335.jpg)
![Mini OutRun – Les haut-parleurs – photo 3](/images/mini-sega-outrun/IMG_20201227_184916.jpg) ![Mini OutRun – Les haut-parleurs – photo 4](/images/mini-sega-outrun/IMG_20201227_184922.jpg)

***

<h3 id="retro-eclairage">Rétroéclairage des compteurs :</h3>

\- Le rétroéclairage des compteurs est assuré par 2 LED `5V`.

\- La tension préconisée est de `3,3V`, il est donc nécessaire de mettre une résistance de 100 ohms sur le montage.

\- Les leds se fixent sur le support à l'aide de 2 clips de maintien.

\- Fixer ensuite l'ensemble sur le panel en ayant placé avant les deux compteurs transparents recouverts par les stickers.

\- Vous verrez quelques photos supplémentaires dans les prochaines étapes.

![Mini OutRun – Rétroéclairage des compteurs – photo 1](/images/mini-sega-outrun/IMG_20201226_164253-1.jpg) ![Mini OutRun – Rétroéclairage des compteurs – photo 2](/images/mini-sega-outrun/IMG_20201226_164301-1.jpg) ![Mini OutRun – Rétroéclairage des compteurs – photo 3](/images/mini-sega-outrun/IMG_20201226_164309-1.jpg)
![Mini OutRun – Rétroéclairage des compteurs – photo 4](/images/mini-sega-outrun/IMG_20201226_164645-1.jpg) ![Mini OutRun – Rétroéclairage des compteurs – photo 5](/images/mini-sega-outrun/IMG_20201226_164652-1.jpg) ![Mini OutRun – Rétroéclairage des compteurs – photo 6](/images/mini-sega-outrun/IMG_20201226_164901-1.jpg)
![Mini OutRun – Rétroéclairage des compteurs – photo 7](/images/mini-sega-outrun/IMG_20201226_164947-2.jpg) ![Mini OutRun – Rétroéclairage des compteurs – photo 8](/images/mini-sega-outrun/IMG_20201226_165417.jpg)

***

<h3 id="tableau-de-bord">Tableau de bord :</h3>

\- Poser le sticker sur le tableau de bord

\- Fixer la **PCB** **D-Pad** sur le panel.

\- Fixer le Cover (le truc qui ressemble à des lunettes Zarby !) sur les compteurs et le panel avec 4 vis **2×6mm** et 2 vis **11x6mm**.

![Mini OutRun – Tableau de bord – photo 1](/images/mini-sega-outrun/IMG_20201226_134653.jpg) ![Mini OutRun – Tableau de bord – photo 2](/images/mini-sega-outrun/IMG_20201226_134646.jpg) ![Mini OutRun – Tableau de bord – photo 3](/images/mini-sega-outrun/IMG_20201226_134650.jpg)
![Mini OutRun – Tableau de bord – photo 4](/images/mini-sega-outrun/IMG_20201226_134935.jpg) ![Mini OutRun – Tableau de bord – photo 5](/images/mini-sega-outrun/IMG_20201226_134640.jpg) ![Mini OutRun – Tableau de bord – photo 6](/images/mini-sega-outrun/IMG_20201226_134657.jpg)
![Mini OutRun – Tableau de bord – photo 7](/images/mini-sega-outrun/IMG_20201226_135005.jpg) ![Mini OutRun – Tableau de bord – photo 8](/images/mini-sega-outrun/IMG_20201226_134951.jpg)

\- Fixer le levier de vitesse avec deux vis type ventilateur (photos ci-dessous) et poser les "2 caches" qui cacheront les trous.

![Mini OutRun – Tableau de bord – photo 9](/images/mini-sega-outrun/d3dc55ac-7f83-487b-8e7b-61bd693aebad.jpg) ![Mini OutRun – Tableau de bord – photo 10](/images/mini-sega-outrun/SLUE_5X10_50ERSW_01.png)

\- Fixer le spinner : "Spin Trak"

![Mini OutRun – Tableau de bord – photo 11](/images/mini-sega-outrun/IMG_20201226_165422.jpg) ![Mini OutRun – Tableau de bord – photo 12](/images/mini-sega-outrun/IMG_20201226_135130.jpg) ![Mini OutRun – Tableau de bord – photo 13](/images/mini-sega-outrun/IMG_20201226_135134-1.jpg)
![Mini OutRun – Tableau de bord – photo 14](/images/mini-sega-outrun/IMG_20201226_135138-1.jpg) ![Mini OutRun – Tableau de bord – photo 15](/images/mini-sega-outrun/IMG_20201226_165408.jpg) ![Mini OutRun – Tableau de bord – photo 16](/images/mini-sega-outrun/IMG_20201226_165417-1.jpg)

\- Le levier de vitesse aura comme commandes : X et Y, les fils de celui-ci sont reliés aux bornes prévues sur la **PCB contrôle** (photos ci-dessous).

\- Fixer le volant sur l'axe du "Spin Trak" avec les deux vis disponibles sur la tête du Spinner avec une clé hexagonale.

\- Brancher le câble USB du spinner sur le **Raspberry Pi**.

![Mini OutRun – Tableau de bord – photo 17](/images/mini-sega-outrun/IMG_20201228_212217.jpg) ![Mini OutRun – Tableau de bord – photo 18](/images/mini-sega-outrun/IMG_20201228_212204.jpg) ![Mini OutRun – Tableau de bord – photo 19](/images/mini-sega-outrun/IMG_20201226_194928.jpg)
![Mini OutRun – Tableau de bord – photo 20](/images/mini-sega-outrun/IMG_20201226_194939.jpg) ![Mini OutRun – Tableau de bord – photo 21](/images/mini-sega-outrun/IMG_20201226_165631-1.jpg)
![Mini OutRun – Tableau de bord – photo 22](/images/mini-sega-outrun/IMG_20201226_165635.jpg) ![Mini OutRun – Tableau de bord – photo 23](/images/mini-sega-outrun/IMG_20201226_165700.jpg)

\- Fixer le panel avec 3 vis **2×20mm** que vous placerez dans les orifices prévus, ceux-ci se trouvent dans l'encastrement où sera logé le Bezel un peu plus tard.

![Mini OutRun – Tableau de bord – photo 24](/images/mini-sega-outrun/IMG_20201226_233435.jpg) ![Mini OutRun – Tableau de bord – photo 25](/images/mini-sega-outrun/IMG_20201226_233439.jpg) ![Mini OutRun – Tableau de bord – photo 26](/images/mini-sega-outrun/IMG_20201226_233548.jpg)
![Mini OutRun – Tableau de bord – photo 27](/images/mini-sega-outrun/IMG_20201226_233552.jpg) ![Mini OutRun – Tableau de bord – photo 28](/images/mini-sega-outrun/IMG_20201226_233603.jpg)

***

<h3 id="bezel">Bezel :</h3>

> **💡 Version Body V3 :** la pièce de maintien d'origine est remplacée par `Support Carte.stl` (fixée par vis type Phillips), qui maintient l'écran LCD et porte la carte contrôleur directement derrière le bezel.

\- Placer le LCD 9,7 pouces dans le bezel.

\- Mettre ensuite la pièce permettant de maintenir le LCD en place avec des vis de **2x6mm** sans trop serrer, sinon vous risquez d'avoir des zones lumineuses à ces endroits.

\- Installer ensuite les 2 cartes de gestion du LCD sur les supports comme sur les photos ci-dessous.

\- Brancher ensuite la carte au `12V` directement sur l'alimentation.

\- Approcher l'ensemble et brancher le câble `HDMI` à la carte.

![Mini OutRun – Bezel – photo 1](/images/mini-sega-outrun/IMG_20201221_145542.jpg) ![Mini OutRun – Bezel – photo 2](/images/mini-sega-outrun/IMG_20201228_213008.jpg) ![Mini OutRun – Bezel – photo 3](/images/mini-sega-outrun/IMG_20201228_212142-1.jpg)

\- Tirer ensuite un câble (rouge-noir) qui part du bornier LED de l'**OMB** (pcb branchée sur le **Raspberry Pi**), il servira à alimenter les Leds du Topper.

\- Le faire passer à travers le support haut-parleurs jusqu'en haut de la borne comme sur les photos ci-dessus/dessous.

\- Mettre un connecteur rapide pour la suite, de votre choix.

\- Placer ensuite le bezel dans la borne en le glissant par le haut, attention à ne pas trop tirer sur les câbles :

![Mini OutRun – Bezel – photo 4](/images/mini-sega-outrun/IMG_20201228_213116.jpg)

***

<h3 id="topper">Topper :</h3>

\- Placer et coller le ruban LED à l'intérieur du Topper, retirer au préalable la gaine qui protège les fils et couper la prise USB à ras.

\- Faire passer les 2 fils dans le trou du topper.

\- Fixer le Topper sur la partie haute de la borne avec 6 vis **11×2mm** et positionner les 2 fils dans la rainure prévue jusqu'au trou puis les faire passer dedans.

\- Poser ensuite le Sticker sur la surface, il cachera la rainure et les 2 fils.

\- Brancher le câble des LEDS avec un connecteur sur le câble `5V` que l'on avait préparé, comme sur les photos ci-dessous.

\- Poser l'ensemble dans les fixations prévues, vous devrez faire une sorte de "pivot" pour les insérer correctement, ils doivent s'insérer SANS FORCER. il faut légèrement tirer le bezel vers l'avant pour que les emboîtements trouvent bien leur place.

\- Mettre des vis **2×11mm** de chaque côté.

\- Poser la vitre de protection du Topper avec 4 vis **2×11mm**.

\- Mettre le sticker sur le Topper.

\- Poser et visser une Side puis emboîter le header

\- Poser l'autre Side

\- Poser les stickers sur les 2 Sides et le Header.

![Mini OutRun – Topper – photo 1](/images/mini-sega-outrun/IMG_20201228_213120.jpg) ![Mini OutRun – Topper – photo 2](/images/mini-sega-outrun/IMG_20201228_213147-1.jpg) ![Mini OutRun – Topper – photo 3](/images/mini-sega-outrun/IMG_20201228_213251.jpg)
![Mini OutRun – Topper – photo 4](/images/mini-sega-outrun/IMG_20201228_213259.jpg) ![Mini OutRun – Topper – photo 5](/images/mini-sega-outrun/IMG_20201228_213440.jpg) ![Mini OutRun – Topper – photo 6](/images/mini-sega-outrun/IMG_20201228_213618.jpg)

***

<h3 id="pedalier">Pédalier :</h3>

\- Retirer les 8 patins en caoutchouc des pédales puis les insérer dans les 8 orifices de la partie inférieure du pédalier ; vous pouvez utiliser un point de colle afin qu'ils ne bougent plus.

\- Insérer et visser la pcb "**D-SUB OUT**".

\- Coller le ruban led RGB comme sur la photo, attention à ce que l'extrémité du ruban ne soit pas en contact avec le bord sinon le capot ne pourra pas se refermer correctement.

\- Installer le HP sur la partie supérieure.

![Mini OutRun – Pédalier – photo 1](/images/mini-sega-outrun/IMG_20210101_143157.jpg) ![Mini OutRun – Pédalier – photo 2](/images/mini-sega-outrun/IMG_20210101_143226.jpg) ![Mini OutRun – Pédalier – photo 3](/images/mini-sega-outrun/IMG_20210101_015509.jpg)
![Mini OutRun – Pédalier – photo 4](/images/mini-sega-outrun/IMG_20210101_015502.jpg) ![Mini OutRun – Pédalier – photo 5](/images/mini-sega-outrun/IMG_20210101_015522.jpg) ![Mini OutRun – Pédalier – photo 6](/images/mini-sega-outrun/IMG_20210101_015529.jpg)

\- Installer la grille de protection du HP avec les 4 vis **2×6mm**

\- Démonter les pédales et les éléments à l'intérieur (microswitchs, etc)

\- Fixer ensuite la partie inférieure des pédales avec 4 vis+écrous (photos)

>
> Les pédales possèdent à l'origine un seul microswitch, nous allons en installer 2 par pédale en utilisant des vis un peu plus grandes tout simplement. Les microswitchs de la pédale de gauche serviront à activer les vibrations et le freinage. Les microswitchs sur la pédale de droite serviront à activer La Breeze et à accélérer.

\- Installer et fixer les 2 microswitchs en utilisant 2 vis plus grandes (qui traversent les 2 microswitchs) mais en gardant le même principe de fixation sur le support d'origine.

\- Fixer avec les deux vis d'origine, le support avec ses 2 microswitchs.

\- Coller ensuite le support moteur (transparent sur la photo ici) dans la même position.

\- Prendre la petite patte métallique (qui était à l'origine dans la pédale pour maintenir le câble) et la poser sur le moteur comme sur les photos ci-dessous.

\- Percer un trou de diamètre 1,5 mm en utilisant le trou de la pièce métallique comme guide.

> Le but est de fixer cette petite pièce métallique qui va maintenir fermement le moteur afin qu'il ne se déloge pas de son emplacement lors des vibrations.

\- Visser fermement (vis de **2×6mm**) et vérifier que le moteur ne bouge pas.

\- Passer l'ensemble des fils dans l'orifice à l'arrière de la pédale et descendre le faisceau de fil dans le boîtier inférieur.

\- Remettre ensuite la partie supérieure de la pédale avec son axe métallique ainsi que la petite vis qui va en dessous, celle-ci permet de maintenir l'axe en place.

>
>  Même principe pour la pédale de droite sans le moteur bien sûr :-)

![Mini OutRun – Pédalier – photo 7](/images/mini-sega-outrun/IMG_20210101_151726.jpg) ![Mini OutRun – Pédalier – photo 8](/images/mini-sega-outrun/IMG_20210101_152429.jpg) ![Mini OutRun – Pédalier – photo 9](/images/mini-sega-outrun/IMG_20210101_151321.jpg)
![Mini OutRun – Pédalier – photo 10](/images/mini-sega-outrun/IMG_20210101_144704.jpg) ![Mini OutRun – Pédalier – photo 11](/images/mini-sega-outrun/IMG_20210101_152959.jpg)
![Mini OutRun – Pédalier – photo 12](/images/mini-sega-outrun/IMG_20210101_153216.jpg) ![Mini OutRun – Pédalier – photo 13](/images/mini-sega-outrun/IMG_20210101_164322-1.jpg)

\- Il faut maintenant installer les interrupteurs sur la partie supérieure du pédalier,  la poignée, les caches fils ainsi que la pièce OutRun transparente (vis **2×6mm**).

> Les 3 interrupteurs permettent d'activer ou de désactiver : La Breeze, Les Leds et les vibrations.

\- Préparer le câblage des différents interrupteurs, il n'y a pas d'ordre précis pour les fonctions à respecter, à vous de choisir ! Pour ça, vous devez souder ou fixer les câbles sur les interrupteurs que vous relierez par la suite à ceux des pédales.

![Mini OutRun – Pédalier – photo 14](/images/mini-sega-outrun/IMG_20210101_155631.jpg) ![Mini OutRun – Pédalier – photo 15](/images/mini-sega-outrun/IMG_20210101_155634.jpg)
![Mini OutRun – Pédalier – photo 16](/images/mini-sega-outrun/IMG_20210101_155639.jpg) ![Mini OutRun – Pédalier – photo 17](/images/mini-sega-outrun/IMG_20210101_155643.jpg)

\- Relier ensuite les différents fils à la **PCB** en respectant les fonctions qui sont inscrites dessus.

> 2 possibilités pour la puissance des vibrations du moteur : le `3V` ou le `5V`.
> Le 5 volts permet d'avoir des vibrations plus violentes que le `3V`, au choix !

\- Si vous préférez utiliser le `5V`, brancher le + du moteur sur le bornier noté "LED"
\- Si vous préférez utiliser le `3V`, brancher le + du moteur sur le bornier noté "B"

> Vous pouvez vérifier à l'aide d'un multimètre que chaque élément fonctionne correctement lorsque vous appuyez sur les pédales.

Une fois les tests concluants, vous pouvez fermer le boîtier avec des vis **2×6mm**.

![Mini OutRun – Pédalier – photo 18](/images/mini-sega-outrun/IMG_20210101_175609-1.jpg) ![Mini OutRun – Pédalier – photo 19](/images/mini-sega-outrun/IMG_20210101_175614-1.jpg) ![Mini OutRun – Pédalier – photo 20](/images/mini-sega-outrun/IMG_20210101_175605-1.jpg)

***

<h3 id="cable-rs232">⚠️ Attention : le câble RS 232 doit être DROIT !</h3>

> **Vous devez ABSOLUMENT utiliser un câble DB9 (RS232) de type "DROIT" — c'est-à-dire un câble où chaque pin est relié au pin de même numéro de l'autre côté (le 1 au 1, le 2 au 2, etc.).**
> **Un câble "CROISÉ" (aussi appelé null-modem) inverse des pins entre les deux extrémités (TX/RX et masse) : il risque d'endommager votre Raspberry Pi !**

Il existe plusieurs types de câbles : les "**DROITS**" (pins identiques des deux côtés) et les "**CROISÉS**" (inversions de pins).
Pour vérifier votre câble, utilisez un multimètre en mode continuité : chaque pin d'une extrémité doit être relié au pin de même numéro de l'autre extrémité.

Câble droit — pins reliés 1 à 1 : OK !

![Mini OutRun – ⚠️ Attention : le câble RS 232 doit être DROIT ! – photo 1](/images/mini-sega-outrun/cable.gif)

***

<h3 id="resultat">Résultat :</h3>

Les proportions et la jouabilité sont plutôt bonnes ! La **Breeze** souffle sans être trop, les vibrations sont sympas même si j'avoue ne pas freiner beaucoup !
Le pédalier est plutôt agréable si l'on se positionne bien au-dessus.

Cette petite borne est une réussite, elle est tout aussi jolie qu'agréable à jouer !

![Mini OutRun – Résultat – photo 1](/images/mini-sega-outrun/20210104_131231.jpg) ![Mini OutRun – Résultat – photo 2](/images/mini-sega-outrun/IMG_20201230_134421.jpg) ![Mini OutRun – Résultat – photo 3](/images/mini-sega-outrun/IMG_20201230_134429.jpg)
![Mini OutRun – Résultat – photo 4](/images/mini-sega-outrun/IMG_20201230_134440.jpg) ![Mini OutRun – Résultat – photo 5](/images/mini-sega-outrun/IMG_20201230_134447.jpg)

![Mini OutRun – Résultat – photo 6](/images/mini-sega-outrun/IMG_20201230_134553.jpg) ![Mini OutRun – Résultat – photo 7](/images/mini-sega-outrun/IMG_20201230_134557.jpg) ![Mini OutRun – Résultat – photo 8](/images/mini-sega-outrun/IMG_20201230_134614.jpg)
![Mini OutRun – Résultat – photo 9](/images/mini-sega-outrun/IMG_20201230_134622.jpg) ![Mini OutRun – Résultat – photo 10](/images/mini-sega-outrun/IMG_20210108_215257.jpg)
![Mini OutRun – Résultat – photo 11](/images/mini-sega-outrun/IMG_20210108_215400-2.jpg) ![Mini OutRun – Résultat – photo 12](/images/mini-sega-outrun/IMG_20210108_215409_1.jpg)

![Mini OutRun – Résultat – photo 13](/images/mini-sega-outrun/IMG_20210108_215416_1.jpg) ![Mini OutRun – Résultat – photo 14](/images/mini-sega-outrun/IMG_20210108_215433.jpg) ![Mini OutRun – Résultat – photo 15](/images/mini-sega-outrun/IMG_20210108_215437_1.jpg)
![Mini OutRun – Résultat – photo 16](/images/mini-sega-outrun/IMG_20210108_215457_1.jpg) ![Mini OutRun – Résultat – photo 17](/images/mini-sega-outrun/IMG_20210108_215520.jpg)
![Mini OutRun – Résultat – photo 18](/images/mini-sega-outrun/IMG_20210108_215526.jpg) ![Mini OutRun – Résultat – photo 19](/images/mini-sega-outrun/IMG_20210108_215531.jpg)

![Mini OutRun – Résultat – photo 20](/images/mini-sega-outrun/IMG_20210108_215648.jpg) ![Mini OutRun – Résultat – photo 21](/images/mini-sega-outrun/IMG_20210108_215728_1.jpg) ![Mini OutRun – Résultat – photo 22](/images/mini-sega-outrun/IMG_20210108_215743_1.jpg)
![Mini OutRun – Résultat – photo 23](/images/mini-sega-outrun/IMG_20210108_215928.jpg) ![Mini OutRun – Résultat – photo 24](/images/mini-sega-outrun/IMG_20210108_215618_1.jpg) ![Mini OutRun – Résultat – photo 25](/images/mini-sega-outrun/IMG_20210108_215629.jpg)
![Mini OutRun – Résultat – photo 26](/images/mini-sega-outrun/IMG_20210108_215634.jpg) ![Mini OutRun – Résultat – photo 27](/images/mini-sega-outrun/IMG_20210108_215637.jpg)

***

<h3 id="video">Vidéo réalisée lors de nos essais :</h3>

<figure class="gm-embed"><iframe width="356" height="200" src="https://www.youtube.com/embed/5enJmUk8rP4?feature=oembed" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></figure>

***
