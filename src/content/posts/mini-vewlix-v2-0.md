---
title: Mini Vewlix v2.0
slug: mini-vewlix-v2-0
date: 2018-09-21
updated: 2026-12-28
tags:
  - BARTOPS
authors:
  - Frakasss
  - BudDevil
featured: false
feature: /images/_commun/img01-7.JPG
excerpt: "La mini Vewlix v2.0 : écran 9,7 pouces, mini LCD au fronton et sides lumineuses."
visible: true
license: true
support: true
watermark: true
---
![Mini Vewlix v2.0](/images/_commun/img01-7.JPG)

---

<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3 B+"><strong>Raspberry Pi 3 modèle B+</strong> — alim et audio soudés sur les points de test (PP2/PP5, PP6/PP25/PP26)</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B%2B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Kit radiateurs"><strong>Kit de radiateurs</strong> pour Raspberry Pi</td><td>1 lot</td><td><a href="https://www.google.com/search?q=kit+radiateurs+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-recalbox.png" alt="Carte microSD"><strong>Carte microSD</strong> — Recalbox (custom GPIO pour le LCD I2C)</td><td>1</td><td><a href="https://www.google.com/search?q=carte+micro+sd+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/rallonge-microsd-tf.png" alt="Rallonge microSD"><strong>Rallonge microSD</strong> — accès à l'OS sans démontage</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+micro+sd+extension" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40×7mm 5V</strong></td><td>1</td><td><a href="https://www.google.com/search?q=ventilateur+40x40x7mm+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-arcade-5v-12v.png" alt="Alimentation arcade 5V 12V"><img src="/images/bom/alim-arcade-schema.png" alt="Schéma de câblage alimentation arcade"><strong>Alimentation arcade 5V/3A + 12V/3A</strong> « chez SmallCab » — réglée sur 5,15V, le 12V alimente l'écran via le SSR</td><td>1</td><td><a href="https://www.google.com/search?q=alimentation+arcade+5v+3a+12v+3a" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/embase-iec-c14.png" alt="Embase IEC C14"><strong>Embase secteur IEC C14</strong> — connecteur C14 femelle</td><td>1</td><td><a href="https://www.google.com/search?q=embase+secteur+iec+c14+femelle" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/ssr-25dd.png" alt="Relais SSR"><strong>Relais statique SSR-25 DD</strong> — commute le 12V de l'écran dès que le 5V passe (bouton power)</td><td>1</td><td><a href="https://www.google.com/search?q=relais+statique+ssr-25+dd" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/fil-20awg.png" alt="Fil 20 AWG"><strong>Fil 20 AWG</strong> + connecteurs Dupont (GPIO) + colliers de serrage</td><td>—</td><td><a href="https://www.google.com/search?q=fil+20+awg+connecteurs+dupont" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/lcd-9p7-1024x768.png" alt="Dalle LCD 9,7 pouces + contrôleur"><strong>Dalle LCD 9,7" 1024×768 4/3</strong> (LP097X02-SLAA / LTN097XL01-H01) + carte contrôleur HDMI/VGA + télécommande IR</td><td>1</td><td><a href="https://www.google.com/search?q=dalle+lcd+9.7+1024x768+LP097X02+controleur+hdmi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/cable-hdmi-plat.png" alt="Câble HDMI"><strong>Câble HDMI</strong> — Pi → carte contrôleur</td><td>1</td><td><a href="https://www.google.com/search?q=cable+hdmi+court" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/lcd-1602-i2c.png" alt="Mini LCD I2C"><strong>Mini LCD I2C 1602</strong> — fronton : logo Game Makers animé + infos jeux (pins 2/3/5/6)</td><td>1</td><td><a href="https://www.google.com/search?q=ecran+lcd+1602+i2c+raspberry" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/pam-8403.png" alt="Ampli PAM 8403"><img src="/images/bom/capuchon-potentiometre.png" alt="Capuchon potentiomètre"><strong>Module ampli PAM 8403</strong> + potentiomètre + <strong>capuchon bleu/noir</strong></td><td>1</td><td><a href="https://www.google.com/search?q=module+ampli+pam+8403+potentiometre" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/socle-jack-35-coupure.png" alt="Socle jack 3,5 stéréo à coupure"><strong>Socle jack 3,5mm stéréo avec coupure (PJ-307C)</strong> — sortie casque, coupe les haut-parleurs à l'insertion</td><td>1</td><td><a href="https://www.google.com/search?q=socle+jack+3.5mm+stereo+coupure+PJ-307C" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/hp-60mm-10w.png" alt="Haut-parleur 60mm 10W"><img src="/images/bom/hp-60mm-8ohm-schema.png" alt="Schéma haut-parleur Ø60mm"><strong>Haut-parleurs Ø60mm 8Ω 10W</strong> — fixation carrée 4 trous — chez SmallCab</td><td>2</td><td><a href="https://www.google.com/search?q=haut+parleur+60mm+8+ohm+10w" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/grille-hp-50mm.png" alt="Grille de haut-parleur 50mm"><strong>Grilles de haut-parleur Ø50mm</strong></td><td>2</td><td><a href="https://www.google.com/search?q=grille+haut+parleur+50mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/joystick-sanwa-jlf-tp-8y.png" alt="Joystick Sanwa JLF-TP-8Y"><strong>Joystick Sanwa JLF-TP-8Y</strong> « chez SmallCab »</td><td>1</td><td><a href="https://www.google.com/search?q=joystick+sanwa+JLF-TP-8Y" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/seimitsu-30-gris.png" alt="Bouton Seimitsu 30mm gris"><strong>6 boutons Seimitsu Ø30mm</strong> gris clair pourtour noir « chez SmallCab »</td><td>6</td><td><a href="https://www.google.com/search?q=bouton+seimitsu+30mm+gris+pourtour+noir" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/bouton-power-metal-led.png" alt="Bouton power métal lumineux"><strong>Bouton-poussoir métal lumineux à verrouillage (maintenu)</strong> — symbole power, anneau LED bleu 5V — bouton Power du panel Ø16mm</td><td>1</td><td><a href="https://www.google.com/search?q=bouton+poussoir+metal+lumineux+led+bleu+symbole+power+16mm+verrouillage" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/interrupteur-metal-16.png" alt="Interrupteur métal 16mm"><strong>2 interrupteurs métal Ø16mm</strong> — boutons Start + Select</td><td>2</td><td><a href="https://www.google.com/search?q=bouton+poussoir+metal+start+select+arcade" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Éclairage</td><td><img src="/images/bom/leds-jauge.png" alt="LEDs à souder"><strong>2 LEDs bleues 5V</strong> + 1 résistance 180Ω par LED — sides lumineuses, reliées au 5V du SSR-25 DD et au GND de l'alimentation</td><td>2</td><td><a href="https://www.google.com/search?q=led+bleue+5v+resistance+180+ohm" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal"><img src="/images/bom/patins.png" alt="Patins"><strong>Vis métal 2×10mm + 2×6mm</strong> + <strong>patins</strong> + colle forte</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+2x10mm+2x6mm+patins" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.


---

Les fichiers .STL, les stickers, etc :

<p class="gm-dl"><a class="gm-dl-btn" href="https://makerworld.com/fr/models/3904476-mini-vewlix-2-0#profileId-4531861" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 21 7.5v9l-9 5-9-5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.5"/></svg><span>MINI VEWLIX 2.0 SUR MAKERWORLD<small>Fichiers STL · stickers · profils d'impression — cliquez pour télécharger</small></span></a></p>

---


**Présentation du projet :**

Nous n'étions pas complètement satisfaits de la première version de notre mini Vewlix. Nous avons donc révisé notre concept initial et échangé quelques nouvelles idées pour aboutir à une nouvelle version : la 2.0.
Je vous laisse découvrir les améliorations que nous lui avons apportées... !

---

**Sommaire :**

1. [Conception & Châssis](#chap-1)
   - [Le Design](#design)
   - [Châssis](#chassis)
   - [Sides Lumineuses](#sides)
   - [Test d'assemblage](#test-assemblage)
2. [Contrôles & Mini LCD](#chap-2)
   - [Panel](#panel)
   - [Mini LCD I2C](#mini-lcd)
   - [Script Python de Frakasss](#script-frakasss)
   - [Custom GPIO Recalbox](#custom-gpio)
3. [Électronique, Écran & Audio](#chap-3)
   - [SSR (Solid-State Relay)](#ssr)
   - [Bezel](#bezel)
   - [Raspberry PI et Audio](#pi-audio)
4. [Assemblage final & Résultat](#chap-4)
   - [Assemblage](#assemblage)
   - [Résultat](#resultat)

---

<h2 id="chap-1">1. Conception &amp; Châssis</h2>

<h3 id="design">Le Design</h3>

Sobre et épurée, elle doit conserver les traits spécifiques à la Vewlix, avec un peu de Light Fun !

![Mini Vewlix v2.0 – Le Design – photo 1](/images/mini-vewlix-v2-0/vewlix2-img02.JPG) ![Mini Vewlix v2.0 – Le Design – photo 2](/images/mini-vewlix-v2-0/vewlix2-img03.JPG) ![Mini Vewlix v2.0 – Le Design – photo 3](/images/mini-vewlix-v2-0/vewlix2-img04.JPG)

---
<h3 id="chassis">Châssis</h3>

Contrairement à la V1.0, il nous faut gagner beaucoup de place afin de pouvoir intégrer un écran 9,7", tout en conservant le châssis initialement conçu avec en plus : une alimentation `12/5 V` ainsi qu'un **Solid State Relay (SSR)**... Un nouveau challenge sur la gestion de l'espace.
Certaines pièces de la structure sont collées définitivement, d'autres sont aimantées comme la porte arrière, qui permet un accès rapide pour certains réglages

![Mini Vewlix v2.0 – Châssis – photo 1](/images/mini-vewlix-v2-0/vewlix2-img05.JPG) ![Mini Vewlix v2.0 – Châssis – photo 2](/images/mini-vewlix-v2-0/vewlix2-img06.JPG) ![Mini Vewlix v2.0 – Châssis – photo 3](/images/mini-vewlix-v2-0/vewlix2-img07.JPG) ![Mini Vewlix v2.0 – Châssis – photo 4](/images/mini-vewlix-v2-0/vewlix2-img08.JPG) ![Mini Vewlix v2.0 – Châssis – photo 5](/images/mini-vewlix-v2-0/vewlix2-img09.JPG) ![Mini Vewlix v2.0 – Châssis – photo 6](/images/mini-vewlix-v2-0/vewlix2-img10.JPG)

---
<h3 id="sides">Sides Lumineuses</h3>

Un peu de lumière pour le fun mais aussi pour l'aspect général ! Ce contraste de noir et de bleu discret permet une élégante touche de modernité.
J'utilise 2 LED bleues `5 V` (une par côté), chacune avec sa résistance de **180 ohms**, branchées entre le `5V` de l'entrée de commande du **SSR-25 DD** et le `GND` de l'alimentation, car le mini LCD utilise déjà les `pins 2` et `6` du **Raspberry Pi**. Je les ai fixées avec de la colle chaude dans la pièce prévue (cf photos).

J'imprime les petites plaques de protection avec de la "matière translucide/transparente" permettant de laisser passer la lumière de façon discrète.

![Mini Vewlix v2.0 – Sides Lumineuses – photo 1](/images/mini-vewlix-v2-0/vewlix2-img11.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 2](/images/mini-vewlix-v2-0/vewlix2-img12.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 3](/images/mini-vewlix-v2-0/vewlix2-img13.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 4](/images/mini-vewlix-v2-0/vewlix2-img14.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 5](/images/mini-vewlix-v2-0/vewlix2-img15.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 6](/images/mini-vewlix-v2-0/vewlix2-img16.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 7](/images/mini-vewlix-v2-0/vewlix2-img17.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 8](/images/mini-vewlix-v2-0/vewlix2-img18.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 9](/images/mini-vewlix-v2-0/vewlix2-img19.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 10](/images/mini-vewlix-v2-0/vewlix2-img20.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 11](/images/mini-vewlix-v2-0/vewlix2-img21.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 12](/images/mini-vewlix-v2-0/vewlix2-img22.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 13](/images/mini-vewlix-v2-0/vewlix2-img23.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 14](/images/mini-vewlix-v2-0/vewlix2-img24.JPG) ![Mini Vewlix v2.0 – Sides Lumineuses – photo 15](/images/mini-vewlix-v2-0/vewlix2-img25.JPG)

---
<h3 id="test-assemblage">Test d'assemblage</h3>

Avant d'aller plus loin, je dois m'assurer que tout s'emboîte parfaitement, détecter les problèmes liés aux erreurs de conception et améliorer ce qui peut l'être encore... En l'occurrence tout va bien !

![Mini Vewlix v2.0 – Test d'assemblage – photo 1](/images/mini-vewlix-v2-0/vewlix2-img26.JPG) ![Mini Vewlix v2.0 – Test d'assemblage – photo 2](/images/mini-vewlix-v2-0/vewlix2-img27.JPG)

---
<h2 id="chap-2">2. Contrôles &amp; Mini LCD</h2>

<h3 id="panel">Panel</h3>

Le panel compte 6 boutons d'action, 1 start, 1 select et le Power. Le câblage est réalisé sur les `GPIO` de la même manière que nos autres réalisations.
Je vous rassure, les câbles sont triés et fixés avec des colliers de serrage proprement ! Comme d'habitude, joystick et boutons **Sanwa** et **Seimitsu**.

Le panel repose sur la structure et est fixé avec 6 vis **2×10 mm** et **2×6 mm**, le bouton power est muni d'une LED de `5 V`, pas besoin d'ajouter une résistance, c'est d'origine.
Les planches de stickers seront disponibles avec les fichiers du projet sur MakerWorld.

![Mini Vewlix v2.0 – Panel – photo 1](/images/mini-vewlix-v2-0/vewlix2-img28.JPG) ![Mini Vewlix v2.0 – Panel – photo 2](/images/mini-vewlix-v2-0/vewlix2-img29.JPG) ![Mini Vewlix v2.0 – Panel – photo 3](/images/mini-vewlix-v2-0/vewlix2-img30.JPG) ![Mini Vewlix v2.0 – Panel – photo 4](/images/mini-vewlix-v2-0/vewlix2-img31.JPG) ![Mini Vewlix v2.0 – Panel – photo 5](/images/mini-vewlix-v2-0/vewlix2-img32.JPG) ![Mini Vewlix v2.0 – Panel – photo 6](/images/mini-vewlix-v2-0/vewlix2-img33.JPG) ![Mini Vewlix v2.0 – Panel – photo 7](/images/mini-vewlix-v2-0/vewlix2-img34.JPG) ![Mini Vewlix v2.0 – Panel – photo 8](/images/mini-vewlix-v2-0/vewlix2-img35.JPG)

---
<h3 id="mini-lcd">Mini LCD I2C</h3>

Le petit LCD permettra d'afficher fièrement notre logo Game Makers avec une petite animation, mais sa principale fonction est de donner le nom des jeux, des systèmes, le genre et le nombre de joueurs, etc. !  
Le mini LCD est câblé directement sur les broches `GPIO` du **Raspberry Pi** avec des câbles Dupont femelles, sur les `pins 2` (`5V`), `6` (`GND`), `3` (`SDA`) et `5` (`SCL`). Il faut bien penser à régler le contraste avec la petite vis à l'arrière.

Pour fixer celui-ci à la pièce imprimée (fronton) : 4 vis **2×6 mm**.  
C'est un peu la nouveauté, notre nouveau challenge d'intégrer ce mini LCD car il nous impose des modifications dans Recalbox : driver, script, etc.

![Mini Vewlix v2.0 – Mini LCD I2C – photo 1](/images/mini-vewlix-v2-0/vewlix2-img36.JPG) ![Mini Vewlix v2.0 – Mini LCD I2C – photo 2](/images/mini-vewlix-v2-0/vewlix2-img37.JPG) ![Mini Vewlix v2.0 – Mini LCD I2C – photo 3](/images/mini-vewlix-v2-0/vewlix2-img38.JPG) ![Mini Vewlix v2.0 – Mini LCD I2C – photo 4](/images/mini-vewlix-v2-0/vewlix2-img39.JPG) ![Mini Vewlix v2.0 – Mini LCD I2C – photo 5](/images/mini-vewlix-v2-0/vewlix2-img40.JPG) ![Mini Vewlix v2.0 – Mini LCD I2C – photo 6](/images/mini-vewlix-v2-0/vewlix2-img41.JPG)

![Mini Vewlix v2.0 – Mini LCD I2C – photo 7](/images/mini-vewlix-v2-0/vewlix2-img42.JPG) ![Mini Vewlix v2.0 – Mini LCD I2C – photo 8](/images/mini-vewlix-v2-0/vewlix2-img43.JPG)

---

> **Version de Recalbox recommandée (100 % compatible avec le mini LCD `I2C`) :** ce montage et le script Python d'origine ont été développés et testés sur **Recalbox 6.1.1-DragonBlaze**. Cette version officielle reste téléchargeable depuis les [archives officielles de Recalbox](https://recalbox-releases.s3.nl-ams.scw.cloud/stable/index.html) (sélectionner l'image `rpi3` pour Raspberry Pi 3 / 3B+).

<h3 id="script-frakasss">Script Python de Frakasss</h3>

Pour fonctionner, notre mini LCD a aussi besoin d'un script qui va chercher les informations (dans un fichier .XML) que nous souhaitons voir s'afficher sur le fronton. Pour ça, nous avons repris un script qui a été réalisé par **[CHOUM](https://github.com/Choum28/Recalbox-Clcd)** du forum Recalbox, avec l'aide d'autres personnes. Il nous a servi de base pour réaliser le nôtre...

Nous avons trié les informations que nous souhaitions garder, changé la vitesse de défilement, ajouté notre logo avec de petites animations sympathiques.  
C'est **Frakasss** qui s'est coltiné tout le taff (en plus de l'étude du design !), le langage utilisé est le "Python", toutes les images et animations sont codées "en binaire" à partir de Paint et d'un logiciel disponible sur le net.

Il a passé de longues heures à trouver le bon rythme et à corriger les bugs pour me satisfaire, ah ah ah ! Bref, c'est dans ce genre de défi que nous sommes encore plus complémentaires, ses compétences valent de l'or !

Les informations affichées (nom du jeu, système, genre, nombre de joueurs) sont lues dans le fichier `gamelist.xml` de chaque système : pensez à scraper vos jeux, avec [Skraper](https://www.skraper.net/) sur PC ou avec le scraper interne de Recalbox, sinon le mini LCD n'aura pas grand-chose à afficher.

<p class="gm-makerworld"><a href="/files/Scripts-Python-Frakasss.zip" download>TÉLÉCHARGER LES SCRIPTS PYTHON DE FRAKASSS (VERSION VEWLIX)</a></p>

L'archive contient les versions Vewlix et Aero City, ainsi que le script original de CHOUM ayant servi de base. Le pilote `I2C` et le service de démarrage sont fournis dans le [pack logiciel de la Mini Aero City](/downloads/AeroCityRB6miniLCD.zip) (dossier `clcd/` + fichier `S97LCDInfoText`) ; la procédure d'origine de CHOUM reste disponible [>>>>>>ici<<<<<<](https://github.com/Choum28/Recalbox-Clcd).

> **Procédure d'installation (Recalbox 6.1.1 DragonBlaze) :**
>
> 1. **Étape 1 — Activer l'`I2C` :** se connecter en SSH (`root` / `recalboxroot`), exécuter `mount -o remount,rw /boot` et ajouter `dtparam=i2c_arm=on` dans `/boot/config.txt`.
> 2. **Étape 2 — Copier les scripts du mini LCD :** passer le système en écriture (`mount -o remount,rw /`), copier le dossier `clcd/` du pack dans `/recalbox/scripts/` en remplaçant `clcd/recalbox_clcd.py` par la version Vewlix (`Scripts Python/Vewlix/recalbox_clcd.py`), puis copier le fichier `S97LCDInfoText` dans `/etc/init.d/`.
> 3. **Étape 3 — Appliquer les permissions et redémarrer :** exécuter `chmod +x /etc/init.d/S97LCDInfoText` et `chmod +x /recalbox/scripts/clcd/*.py`, puis taper `reboot`.
> 4. Vérifiez l'adresse du LCD avec `i2cdetect -y 1` (`0x27` ou `0x3f`) et, si besoin, corrigez-la dans `/recalbox/scripts/clcd/I2C_LCD_driver.py`, puis redémarrez.

---

<h3 id="custom-gpio">Custom GPIO Recalbox</h3>

Pour faire fonctionner le mini LCD `I2C` en mode `GPIO=1`, il est nécessaire de faire quelques modifications dans Recalbox. En effet, les pins utilisés par le mini LCD sont en conflit avec les Hot Keys... Aïe, c'est un Big Trouble !

Pour résoudre ce problème, j'ai fait appel à **Ian57** de la Team Recalbox, qui avait déjà été confronté à ce type de situation. En résumé, lui et la team RB ont ajouté la possibilité de customiser les `GPIO` pour nos joysticks et boutons.

Cette nouvelle fonctionnalité me permet de retirer le Hotkey (`GPIO 2`), qui partage la broche du `SDA` utilisée par le mini LCD... Elle est décrite sur le forum et est disponible sur la R6 **« DragonBlaze »**, version testée pour ce montage.

Voici la page du wiki — mk_arcade_customGPIO : [>>>>>>ici<<<<<<](https://wiki.recalbox.com/fr/tutorials/controllers/gpio/gpio-controllers)

Ici, tout est câblé **directement sur les broches `GPIO` du Raspberry Pi** avec des câbles Dupont femelles, en tenant compte du bus `I2C` sur les `pins 3` et `5` et du remappage `customGPIO` pour les contrôles :

| **Élément** | **Fonction** | **Broche physique (Pin)** | **GPIO (BCM)** |
| --- | --- | --- | --- |
| **Mini LCD 16×2 I2C** | VCC (5V) | Pin 2 | 5V Power |
| **Mini LCD 16×2 I2C** | GND (Masse) | Pin 6 | Ground |
| **Mini LCD 16×2 I2C** | SDA (Données) | Pin 3 | GPIO 2 |
| **Mini LCD 16×2 I2C** | SCL (Horloge) | Pin 5 | GPIO 3 |
| **Joystick (Custom GPIO)** | Haut / Bas / Gauche / Droite | Pins 7, 11, 13, 15 | GPIO 4, 17, 27, 22 (dans l'ordre : haut, bas, gauche, droite) |
| **Boutons (Custom GPIO)** | A, B, X, Y, L, R, Start, Select | Pins 22 (A), 18 (B), 10 (X), 12 (Y), 8 (L), 16 (R), 19 (Start), 21 (Select) | GPIO 25 (A), 24 (B), 15 (X), 18 (Y), 14 (L), 23 (R), 10 (Start), 9 (Select) |
| **Masses communes** | GND Joystick & Boutons | Pin 9, 14, 20, 25, 30, 34 ou 39 | Ground |

Les deux lignes à ajouter dans `/recalbox/share/system/recalbox.conf` sont `controllers.gpio.enabled=1` et `controllers.gpio.args=map=5 gpio=4,17,27,22,10,9,25,24,23,18,15,14,-1` (ordre : haut, bas, gauche, droite, Start, Select, A, B, R, Y, X, L, Hotkey ; `-1` = pas de bouton Hotkey).

Sans cette option, notre projet serait tombé à l'eau ! J'adresse **"Un grand MERCI"** à tous ceux qui bossent, dans l'ombre, chez Recalbox afin que nous puissions en jouir ! Un spécial "Thanks" to **Ian57** pour sa gentillesse et son aide précieuse.

---
<h2 id="chap-3">3. Électronique, Écran &amp; Audio</h2>

![Schéma électrique — câblage complet des composants (alimentation, Raspberry Pi 3 B+, vidéo, audio &amp; contrôles)](/images/mini-vewlix-v2-0/schema-electrique.jpg)

<h3 id="ssr">SSR (Solid-State Relay)</h3>

Notre choix d'utiliser un écran 9,7" nous impose de travailler avec 2 tensions : le `5 V` (**Raspberry Pi**, etc.) et le `12 V` (écran), nous avons donc utilisé une alimentation proposant ces deux tensions.
Pour que l'ensemble des éléments soit alimenté en même temps que l'on appuie sur le bouton power, j'utilise un SSR (**SSR-25 DD**).

Ce relais permet à partir d'une basse tension de laisser passer une tension plus forte. En gros, lorsque le `5 V` circule, le `12 V` aussi ! Donc lorsque je presse mon bouton power, le `5 V` circule partout et ordonne au SSR de laisser passer le `12 V`, destiné à alimenter l'écran.

**Câblage polarisé du SSR-25 DD :** côté commande (`Input 3-32V DC`), reliez le **+** au `5 V` commuté par le bouton Power et le **-** à la masse (`GND`) ; côté puissance, reliez le `+12V` de l'alimentation à la borne `2` (`+`), puis la borne `1` (`-`) au `+` de la **carte contrôleur** de l'écran. Le `- 12V` va directement de l'alimentation à la carte.

![Mini Vewlix v2.0 – SSR (Solid-State Relay) – photo 1](/images/mini-vewlix-v2-0/img44-9.JPG)

---
<h3 id="bezel">Bezel</h3>

L'écran 9,7" se loge dans le bezel, il faut cependant couper les pattes de fixation métalliques qui dépassent de celui-ci sur les côtés.
Mettre ensuite 2 vis dans les 2 pattes restantes et déposer de la colle chaude dans les orifices de la partie inférieure du bezel afin que notre écran soit bien calé.

Le bezel sera fixé un peu plus tard sur le bartop.

> **Note — Rotation de l'écran (180°) :** La dalle LCD 9,7" étant montée tête en bas pour faciliter le passage de la nappe et le câblage, il faut inverser l'affichage de 180° dans Recalbox. Connectez-vous en SSH à votre Raspberry Pi, passez la partition `/boot` en écriture avec `mount -o remount,rw /boot`, éditez le fichier `/boot/config.txt` (`nano /boot/config.txt`) et ajoutez la ligne `display_rotate=2` tout en bas avant de redémarrer (`reboot`).

![Mini Vewlix v2.0 – Bezel – photo 1](/images/mini-vewlix-v2-0/img45-10.JPG) ![Mini Vewlix v2.0 – Bezel – photo 2](/images/mini-vewlix-v2-0/img46-10.JPG) ![Mini Vewlix v2.0 – Bezel – photo 3](/images/mini-vewlix-v2-0/img47-10.JPG)
![Mini Vewlix v2.0 – Bezel – photo 4](/images/mini-vewlix-v2-0/img48-8.JPG) ![Mini Vewlix v2.0 – Bezel – photo 5](/images/mini-vewlix-v2-0/img49-8.JPG) ![Mini Vewlix v2.0 – Bezel – photo 6](/images/mini-vewlix-v2-0/img50-8.JPG)

---
<h3 id="pi-audio">Raspberry PI et Audio</h3>

Pour récupérer le son directement sous le **Raspberry Pi** sans utiliser la prise jack en façade, on soude 3 fils sur les points de test situés sous la carte : `PP6` (Masse / `GND`), `PP25` (Canal gauche) et `PP26` (Canal droit).

Ces 3 fils sont reliés aux entrées du socle **jack 3,5 mm** à coupure **PJ-307C** (Masse, Gauche et Droite), qui permet de couper automatiquement les haut-parleurs dès qu'un casque est branché. Les deux sorties coupées du socle **PJ-307C** repartent ensuite vers les entrées `L` et `R` (ainsi que la masse `GND`) du module amplificateur **PAM 8403**, qui alimente enfin les deux haut-parleurs **8 Ω / 10 W** (bornes `L+` / `L-` et `R+` / `R-`).

L'ampli **PAM 8403** est alimenté directement en `5 V` (bornes `+5V` et `GND` de l'alimentation arcade).

Enfin, on soude deux fils d'alimentation (rouge et noir) sous le **Raspberry Pi** sur les points de test `PP2` (`+5 V`) et `PP5` (`GND`) — en veillant à ne jamais dépasser `5,15 V` au multimètre. La **carte contrôleur** de l'écran 9,7", quant à elle, est alimentée en `12 V` via le relais **SSR-25 DD** (voir plus haut).

![Mini Vewlix v2.0 – Raspberry PI et Audio – photo 1](/images/mini-vewlix-v2-0/img53-7.JPG) ![Mini Vewlix v2.0 – Raspberry PI et Audio – photo 2](/images/mini-vewlix-v2-0/img54-5.JPG)
![Mini Vewlix v2.0 – Raspberry PI et Audio – photo 3](/images/mini-vewlix-v2-0/img51-8.JPG) ![Mini Vewlix v2.0 – Raspberry PI et Audio – photo 4](/images/mini-vewlix-v2-0/img52-7.JPG)

---
<h2 id="chap-4">4. Assemblage final &amp; Résultat</h2>

<h3 id="assemblage">Assemblage</h3>

Je réalise les branchements sur les `GPIO` du Pi, puis relie les câbles d'alimentation au bouton power et au SSR.

**Câblage du bouton Power :** le bouton Power (à verrouillage) commande toute la borne. Reliez le `+5V` de l'alimentation à la borne `NO` du bouton. Depuis la borne `COM`, partez à la fois vers le `PP2` du **Raspberry Pi** et vers l'entrée `+` du SSR. Reliez le `PP5` du Pi et l'entrée `-` du SSR au `GND` de l'alimentation. Quand le `5V` circule, le SSR laisse passer le `12V` vers l'écran. LED du bouton : `+` sur `COM`, `-` sur `GND`. Avant de relier le Pi, vérifiez au multimètre que la sortie `5V` ne dépasse pas `5,15 V`.

Le ventilateur **40×40×7 mm** (`5V`) est branché au même endroit, sur l'entrée de commande du SSR (`5V` commuté).

> **⚠ DANGER — `220 V` : risque d'électrocution.** L'embase **IEC C14** et l'alimentation arcade sont reliées au secteur : travaillez **toujours hors tension, cordon secteur débranché**, pendant tout leur câblage. Isolez chaque cosse (gaine thermorétractable), vérifiez les connexions phase / neutre / terre et ne rebranchez la borne qu'une fois le câblage terminé et vérifié. Ne touchez jamais les bornes de l'alimentation lorsqu'elle est sous tension. En cas de doute, faites appel à une personne qualifiée.

Je prépare ensuite la prise **C14** qui sera connectée à l'alimentation.

Je place chaque élément à son emplacement respectif.

![Mini Vewlix v2.0 – Assemblage – photo 1](/images/mini-vewlix-v2-0/img55-8.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 2](/images/mini-vewlix-v2-0/img56-7.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 3](/images/mini-vewlix-v2-0/img57-7.JPG)
![Mini Vewlix v2.0 – Assemblage – photo 4](/images/mini-vewlix-v2-0/img58-6.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 5](/images/mini-vewlix-v2-0/img60-6.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 6](/images/mini-vewlix-v2-0/img61-5.JPG)
![Mini Vewlix v2.0 – Assemblage – photo 7](/images/mini-vewlix-v2-0/img59-6.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 8](/images/mini-vewlix-v2-0/img62-5.JPG)

Je mets en place mon écran en fixant le bezel proprement, 2 vis de chaque côté puis 2 en bas, qui rendront solidaire le panel et le bezel.

Je place le Raspberry, les cartes de gestion de l'écran sur le socle, j'en profite pour bien ranger mon câblage avec des colliers de serrage.

Je fixe mon SSR, mets en place le fronton avec le mini LCD fixé dessus.

Je règle bien mon alimentation sur `5,15 V` et relie les différents câbles dessus.

C'est le moment de tester ! POWER ON !

![Mini Vewlix v2.0 – Assemblage – photo 9](/images/mini-vewlix-v2-0/img63-6.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 10](/images/mini-vewlix-v2-0/img64-6.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 11](/images/mini-vewlix-v2-0/img65-6.JPG)
![Mini Vewlix v2.0 – Assemblage – photo 12](/images/mini-vewlix-v2-0/img66-6.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 13](/images/mini-vewlix-v2-0/img67-7.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 14](/images/mini-vewlix-v2-0/img68-6.JPG)
![Mini Vewlix v2.0 – Assemblage – photo 15](/images/mini-vewlix-v2-0/img69-5.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 16](/images/mini-vewlix-v2-0/img70-5.JPG) ![Mini Vewlix v2.0 – Assemblage – photo 17](/images/mini-vewlix-v2-0/img71-4.JPG)

L'écran est **"de toute beauté"** et bien lumineux ! Le son est top et puissant, la commutation se fait correctement lorsque je branche un casque.

Après un rapide check =&gt; Tout est OK !

![Mini Vewlix v2.0 – Assemblage – photo 18](/images/mini-vewlix-v2-0/img72-4.JPG)

---
<h3 id="resultat">Résultat</h3>

Cette fois, c'est concluant ! La Vewlix est à notre goût. Les sides lumineuses offrent une touche de modernité, mais restent discrètes comme voulu.
L'écran est fabuleux et parfaitement homogène, il offre un confort visuel indéniable, c'est vraiment un Big Up.

Le mini LCD en jette un max, il ne pollue pas la visibilité de l'écran principal et offre le petit plus attendu ! J'en suis ravi. Pour finir, la porte arrière aimantée est bien pratique pour les accès rapides aux composants, surtout pour les ajustements ou les contrôles.

Allez, c'est à vous de juger !

![Mini Vewlix v2.0 – Résultat – photo 1](/images/mini-vewlix-v2-0/img80-2.JPG) ![Mini Vewlix v2.0 – Résultat – photo 2](/images/mini-vewlix-v2-0/img73-4.JPG) ![Mini Vewlix v2.0 – Résultat – photo 3](/images/mini-vewlix-v2-0/img74-4.JPG)
![Mini Vewlix v2.0 – Résultat – photo 4](/images/mini-vewlix-v2-0/img75-3.JPG) ![Mini Vewlix v2.0 – Résultat – photo 5](/images/mini-vewlix-v2-0/img76-3.JPG) ![Mini Vewlix v2.0 – Résultat – photo 6](/images/mini-vewlix-v2-0/img77-3.JPG)
![Mini Vewlix v2.0 – Résultat – photo 7](/images/mini-vewlix-v2-0/img78-3.JPG) ![Mini Vewlix v2.0 – Résultat – photo 8](/images/mini-vewlix-v2-0/img79-2.JPG)

![Mini Vewlix v2.0 – Résultat – photo 9](/images/mini-vewlix-v2-0/img80-3.JPG) ![Mini Vewlix v2.0 – Résultat – photo 10](/images/mini-vewlix-v2-0/img81-2.JPG) ![Mini Vewlix v2.0 – Résultat – photo 11](/images/mini-vewlix-v2-0/img82-2.JPG)
![Mini Vewlix v2.0 – Résultat – photo 12](/images/mini-vewlix-v2-0/img83-2.JPG) ![Mini Vewlix v2.0 – Résultat – photo 13](/images/mini-vewlix-v2-0/img84-2.JPG) ![Mini Vewlix v2.0 – Résultat – photo 14](/images/mini-vewlix-v2-0/img85-2.JPG)

![Mini Vewlix v2.0 – Résultat – photo 15](/images/mini-vewlix-v2-0/mini01-25.JPG) ![Mini Vewlix v2.0 – Résultat – photo 16](/images/mini-vewlix-v2-0/img86-2.JPG) ![Mini Vewlix v2.0 – Résultat – photo 17](/images/mini-vewlix-v2-0/img87-2.JPG)
![Mini Vewlix v2.0 – Résultat – photo 18](/images/mini-vewlix-v2-0/img88-2.JPG) ![Mini Vewlix v2.0 – Résultat – photo 19](/images/mini-vewlix-v2-0/img89-2.JPG)

---
