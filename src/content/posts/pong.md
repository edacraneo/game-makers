---
title: PONG
slug: pong
date: 2017-02-08
tags:
  - CONSOLES
authors:
  - BudDevil
  - Frakasss
featured: false
feature: /images/pong/pong-atari-resultat.jpg
excerpt: "Notre PONG : électronique, impression 3D et code réunis en hommage à l'un des jeux vidéo les plus mythiques."
visible: true
license: true
support: true
watermark: true
---
«PONG»
Notre PONG est un petit projet, qui regroupe un peu l'électronique et la 3D. Pour ceux qui veulent réaliser un kit assez simple ne demandant pas de grosses compétences.

<details class="gm-bom">
<summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<div>
<table>
<thead><tr><th>Catégorie</th><th>Composant &amp; Descriptif</th><th>Qté</th><th>Rechercher</th></tr></thead>
<tbody>
<tr><td>Électronique</td><td><img src="/images/bom/velleman-mk191.png" alt="Kit Velleman MK191">Kit à souder <strong>Velleman MK191</strong> « Mini Pong » (remplacé par le **Whadda WSG191**) — jeu TV 2 joueurs, manettes à potentiomètre, sortie vidéo composite PAL/NTSC</td><td>1</td><td><a href="https://www.google.com/search?q=velleman+MK191+OR+whadda+WSG191+kit+pong" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/powerboost-1000c.png" alt="PowerBoost 1000C"><strong>Adafruit PowerBoost 1000C</strong> — chargeur/boost LiPo 3,7V → 5V 1A, recharge micro-USB (ou modèle 500C)</td><td>1</td><td><a href="https://www.google.com/search?q=adafruit+powerboost+1000C" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/batterie-18650-6600.png" alt="Batterie Li-Ion 3,7V 6600mAh">Batterie Li-Ion <strong>3,7V 6600 mAh</strong> — pack cylindrique avec connecteur JST-PH 2 broches (Adafruit)</td><td>1</td><td><a href="https://www.google.com/search?q=batterie+lithium+3.7v+6600mah+JST" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/dcdc-lm2596.png" alt="Module DC-DC LM2596">Module abaisseur <strong>DC-DC LM2596S</strong> — réglable 1,25-35V / 3A max, réglé à 3,15V dans le projet</td><td>1</td><td><a href="https://www.google.com/search?q=module+LM2596+DC-DC+abaissable+regulateur" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/cordon-spirale.png" alt="Cordon spiralé"><strong>Cordons spiralés</strong> type « Mamba » — câbles des 2 manettes</td><td>2</td><td><a href="https://www.google.com/search?q=cordon+spiral%C3%A9+cable+manette" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/connecteur-jst-rcy.jpg" alt="Connecteurs JST-RCY rouges"><strong>Connecteurs JST-RCY 2 broches rouges</strong> (type BEC) — paires mâle/femelle pré-câblées, raccordement des éléments déportés</td><td>—</td><td><a href="https://www.google.com/search?q=connecteur+JST+RCY+2+broches+male+femelle+cable" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Éclairage</td><td><img src="/images/bom/led-clignotante-fils.png" alt="LED clignotante pré-câblée"><img src="/images/bom/led-verte-3mm.png" alt="LED verte">LED verte <strong>5V Ø3mm</strong> + LED rouge <strong>clignotante 5V Ø5mm</strong> + LED rouge <strong>5V Ø5mm</strong> (capot supérieur, sans résistance) — LEDs d'état batterie déportées du PowerBoost</td><td>1 + 1 + 1</td><td><a href="https://www.google.com/search?q=led+5mm+clignotante+rouge+%2B+led+3mm+verte+%2B+led+5mm+rouge" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Éclairage</td><td><img src="/images/bom/resistance-100ohm.png" alt="Résistance"><strong>Résistances</strong> pour les LEDs (~220-330Ω pour 5V)</td><td>2</td><td><a href="https://www.google.com/search?q=resistance+220+ohm+led" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/interrupteur-kcd11.png" alt="Interrupteur KCD11"><img src="/images/bom/kcd11-schema.png" alt="Schéma interrupteur KCD11"><strong>Interrupteur à bascule KCD11</strong> — SPST 2 broches, ON/OFF, 10×15mm, 3A/250V, noir</td><td>1</td><td><a href="https://www.google.com/search?q=interrupteur+bascule+KCD11+10x15mm+SPST" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal">Vis métal <strong>6×2mm</strong> et <strong>10×2mm</strong></td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+6x2mm+10x2mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Fixation</td><td><img src="/images/bom/patins.png" alt="Patins caoutchouc"><strong>Patins caoutchouc</strong> auto-adhésifs — sous le socle</td><td>4</td><td><a href="https://www.google.com/search?q=patins+caoutchouc+autocollants+ronds" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Fixation</td><td><img src="/images/bom/aimants-neodyme.png" alt="Aimants néodyme"><strong>Aimants néodyme</strong> Ø10×2mm (×2) + Ø10×5mm (×2) — maintien des manettes sur le socle</td><td>4</td><td><a href="https://www.google.com/search?q=aimant+neodyme+10x2mm+10x5mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
</tbody>
</table>
</div>
</details>

---

Les fichiers .STL, les stickers, etc :

<p class="gm-dl"><a class="gm-dl-btn" href="https://makerworld.com/fr/models/3937351-atari-pong#profileId-4581563" target="_blank" rel="noopener">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
  <span>ATARI PONG SUR MAKERWORLD</span>
  <small>Fichiers STL · stickers · profils d'impression — cliquez pour télécharger</small>
</a></p>

**Présentation du projet :**

Des jeux ? Ce n'est pas ce qui manque à la maison ! Je remarque tout de même que les enfants s'éclatent particulièrement bien sur le PONG, mais jouer avec des manettes Xbox ou autre c'est pas le top pour ne pas dire un sacrilège !

Il est donc temps de rendre un hommage à la première console sur laquelle j'ai pu découvrir ce type de jeux, une console PONG! En fouillant sur le net, j'ai découvert qu'il existait des kits électroniques DIY de TENNIS.

Il ne me reste plus qu'à créer un boîtier pour faire revivre ce jeu légendaire! Les puristes diront: "C'est pas l'vrai PONG !" Ils auront raison mais encore une fois mon but est de rendre hommage à la console.

![PONG](/images/pong/img02-10.JPG)

---

**Sommaire :**

1. [Conception &amp; Structure 3D](#chap-1)
   - [Le Design](#design)
   - [Le cahier des charges](#cahier-des-charges)
   - [La structure dans le détail](#structure-detail)
2. [Kit Velleman, Coques &amp; Alimentation](#chap-2)
   - [Soudure du kit Velleman MK191 et coque supérieure](#soudure-velleman)
   - [Coque inférieure et électronique d'alimentation](#coque-inferieure)
3. [Manettes &amp; Assemblage final](#chap-3)
   - [Montage des manettes](#montage-manettes)
   - [Socle batterie et assemblage final](#socle-assemblage)
4. [Résultat &amp; Vidéo](#chap-4)
   - [Résultat](#resultat)
   - [La vidéo](#video)

---

<h2 id="chap-1">1. Conception &amp; Structure 3D</h2>

<h3 id="design">Le Design</h3>

Je veux reprendre la forme de la console d'origine et la rendre plus moderne sans trop la dénaturer. Elle doit être au goût du jour mais rétro.
Mon choix se porte sur le noir, le blanc et le bois que la marque ATAR.. a su si bien par la suite intégrer à ses consoles.

![PONG – Le Design – photo 1](/images/pong/pong-new-1.jpg) ![PONG – Le Design – photo 2](/images/pong/img04-7.JPG)

---
<h3 id="cahier-des-charges">Le cahier des charges</h3>

<p><strong><em>Descriptif :</em></strong></p>

TENNIS ou PONG DIY, intégré dans un boîtier, fonctionnant avec des manettes analogiques, comme à l'ancienne !

<p><strong><em>Fonctionnalités :</em></strong></p>

Fonctionne sur secteur ou sur batterie, à 2 ou seul.
Sortie vidéo composite, réglage de la luminosité, sortie audio, PAL ou NTSC, extinction automatique.

<p><strong><em>Mesures :</em></strong></p>

Longueur: 115 mm
\- Largeur: 268 mm
\- Hauteur: 72 mm
\- Poids: 400 g

<p><strong><em>Éléments de la structure :</em></strong></p>

![PONG – Le cahier des charges – photo 1](/images/pong/pong-new-7.jpg)

---
<h3 id="structure-detail">La structure dans le détail</h3>

Il aura fallu réaliser bon nombre de pièces pour avoir des finitions parfaites, les contraintes de l’impression 3D nous obligent à faire des compromis. Pour avoir un maximum de faces lisses, il faut découper en morceaux des parties qui paraissent pourtant simples.

J’ai donc divisé la console en plusieurs parties :

![PONG – La structure dans le détail – photo 1](/images/pong/img06-7.JPG)

---
<h2 id="chap-2">2. Kit Velleman, Coques &amp; Alimentation</h2>

<h3 id="soudure-velleman">Soudure du kit Velleman MK191 et coque supérieure</h3>

Je commence par monter les composants du [kit VELLEMAN MK 191](https://whadda.com/product/classic-tv-tennis-game-with-analog-bats-wsg191/) (aujourd'hui Whadda WSG191, acheté sur la toile pour environ 30 euros) et réalise les soudures, rien de bien difficile. Ce kit DIY est livré avec un mode d'emploi, il suffit de le suivre tout simplement et souder les composants avec de l'étain.

![PONG – Soudure du kit Velleman MK191 et coque supérieure – photo 1](/images/pong/img07-6.JPG)

Je m'occupe ensuite de l'impression des manettes : la partie supérieure et le socle.
J'enchaîne ensuite avec le boîtier supérieur qui sera le "haut" de la console.
J'en profite ensuite pour incruster les Leds que je fixe avec de la colle chaude. Les Leds en façade servent à montrer le niveau de la batterie : Rouge qui clignote = Niveau batterie faible, Verte = batterie rechargée. La led qui se trouve sur la partie supérieure de la coque s'allume lorsque la console est sous tension (cette LED n'a pas besoin de résistance, elle est branchée directement).

![PONG – Soudure du kit Velleman MK191 et coque supérieure – photo 2](/images/pong/img08-7.JPG) ![PONG – Soudure du kit Velleman MK191 et coque supérieure – photo 3](/images/pong/img09-7.JPG) ![PONG – Soudure du kit Velleman MK191 et coque supérieure – photo 4](/images/pong/img10-7.JPG)
![PONG – Soudure du kit Velleman MK191 et coque supérieure – photo 5](/images/pong/img11-7.JPG) ![PONG – Soudure du kit Velleman MK191 et coque supérieure – photo 6](/images/pong/img12-7.JPG) ![PONG – Soudure du kit Velleman MK191 et coque supérieure – photo 7](/images/pong/img13-7.JPG)

<h3 id="coque-inferieure">Coque inférieure et électronique d'alimentation</h3>

Je m'attaque ensuite à la coque inférieure et à la pièce qui servira de support aux prises RCA.
Les deux pièces se fixent avec des vis **6X2mm**, je mets en place l'interrupteur général (ON/OFF) pour voir s'il rentre bien.
J'imprime aussi les serre-câble des manettes.

![PONG – Coque inférieure et électronique d'alimentation – photo 1](/images/pong/img14-6.JPG) ![PONG – Coque inférieure et électronique d'alimentation – photo 2](/images/pong/img15-6.JPG) ![PONG – Coque inférieure et électronique d'alimentation – photo 3](/images/pong/img16-6.JPG)

Je continue ensuite avec la **PCB** du Kit, je soude 2 fils partant des slots + et - qui sont dédiés à la Led de fonctionnement de la carte et les relie à la Led rouge du boîtier supérieur.
Je m'occupe ensuite du POWERBOOST, je souhaite supprimer les Leds indicatrices de 'charge' et 'décharge' de la carte et déporter celles-ci sur la façade où j'ai déjà placé mes Leds.
C'est une opération délicate car ce sont de petits composants mais avec une troisième main pas de problème ! Je renforce mes soudures à l'aide de colle résine sur les fils et la carte.
Je place des connecteurs rapides sur les fils pour rendre les branchements plus simples.
Je m'occupe ensuite du régulateur de tension, je le branche sur mon Powerboost qui est lui-même branché sur secteur et descends la tension à l'aide de mon tournevis à `3,15V`, l'équivalent de 2 piles en série.
Les branchements sont faits, je peux glisser les fils dans les trous et mettre la **PCB** dans sa boite.
Je passe les fils 'mamba' destinés aux manettes dans le boîtier et soude les fils sur la **PCB** à l'emplacement prévu.

![PONG – Coque inférieure et électronique d'alimentation – photo 4](/images/pong/img17-6.JPG) ![PONG – Coque inférieure et électronique d'alimentation – photo 5](/images/pong/img18-7.JPG) ![PONG – Coque inférieure et électronique d'alimentation – photo 6](/images/pong/img19-6.JPG)
![PONG – Coque inférieure et électronique d'alimentation – photo 7](/images/pong/img20-7.JPG) ![PONG – Coque inférieure et électronique d'alimentation – photo 8](/images/pong/img21-6.JPG) ![PONG – Coque inférieure et électronique d'alimentation – photo 9](/images/pong/img22-6.JPG)
![PONG – Coque inférieure et électronique d'alimentation – photo 10](/images/pong/img23-5.JPG) ![PONG – Coque inférieure et électronique d'alimentation – photo 11](/images/pong/img24-6.JPG)

En résumé, voici le schéma global du câblage de la console (alimentation Li-Ion `3,7V` et connexions du kit Velleman MK191) :

![PONG – Coque inférieure et électronique d'alimentation – photo 12](/images/pong/pong-schema-cablage.jpg)

<h2 id="chap-3">3. Manettes &amp; Assemblage final</h2>

<h3 id="montage-manettes">Montage des manettes</h3>

C'est au tour des manettes maintenant, je pose les **PCB** sur les socles blancs, j'ai avant ça désoudé le bouton 'Smash' qui est normalement placé sur le dessous des cartes, je vais le placer sur le côté des manettes ce qui rendra le jeu plus FUN.
On pose et on visse les pcb, Il ne reste plus qu'à souder les fils 'mamba' des manettes et visser sur le socle les 'serre-câbles' afin que les fils ne se décrochent pas sous la frénésie des rotations impulsives ! mouarf que c'est beau ce que je viens de dire ..... Bref
On met en place le micro switch, le bouton dans le boîtier et on referme le tout.
On enfonce le bouton rond dédié au potentiomètre et le tour est joué.
Pour que les manettes ne bougent pas lorsqu'elles sont placées sur le socle de la console j'y ai fixé des aimants, même chose derrière les manettes. (Veillez à bien vérifier le sens des pôles de vos aimants avant de les coller afin qu'ils s'attirent !) On les pose et ça ne bouge plus, quel inventeur je suis ! C'est bon, ne rigolez pas !

![PONG – Montage des manettes – photo 1](/images/pong/img25-6.JPG) ![PONG – Montage des manettes – photo 2](/images/pong/img26-5.JPG) ![PONG – Montage des manettes – photo 3](/images/pong/img27-5.JPG)
![PONG – Montage des manettes – photo 4](/images/pong/img28-5.JPG) ![PONG – Montage des manettes – photo 5](/images/pong/img29-5.JPG) ![PONG – Montage des manettes – photo 6](/images/pong/img30-5.JPG)
![PONG – Montage des manettes – photo 7](/images/pong/img31-5.JPG) ![PONG – Montage des manettes – photo 8](/images/pong/img32-5.JPG) ![PONG – Montage des manettes – photo 9](/images/pong/img33-4.JPG)

<h3 id="socle-assemblage">Socle batterie et assemblage final</h3>

Je passe ensuite au socle de la console, je place les différents éléments dessus :
\- Batterie
\- Powerboost
\- Régulateur de tension
Je les fixe soigneusement, je souhaite pouvoir me passer des piles et jouer sur batterie/secteur. J'ai fait quelques tests théoriques sur l'autonomie, d'après mes calculs on arrive à plusieurs jours non stop.....WTF ?!

![PONG – Socle batterie et assemblage final – photo 1](/images/pong/img34-5.JPG)

J'assemble maintenant la partie supérieure de la console avec la partie inférieure, j'ai placé mon bouton 'Selection' et mon bouton rond pour le 'contraste'. J'ai lancé pendant ce temps l'impression du Socle de la console. J'assemble ensuite le socle et le boîtier complet. Je place mes aimants **10x2mm** dans les orifices afin de maintenir les manettes en place lorsque je veux les ranger.
J'imprime en "bois" les logos qui iront sur le capot de la console et les manettes.
J'utilise des vis de **6X2mm** et **10x2mm**
Il ne reste plus qu'à brancher les connecteurs du support batterie/secteur au socle de la console et à fixer l'ensemble.

![PONG – Socle batterie et assemblage final – photo 2](/images/pong/img35-3.JPG) ![PONG – Socle batterie et assemblage final – photo 3](/images/pong/img36-4.JPG) ![PONG – Socle batterie et assemblage final – photo 4](/images/pong/img37-4.JPG)

---

<h2 id="chap-4">4. Résultat &amp; Vidéo</h2>

<h3 id="resultat">Résultat</h3>

Je pense avoir réussi mon pari. je trouve l'ensemble parfaitement harmonieux et fonctionnel. L'alliage du bois, du noir et du blanc fait un mélange plutôt sympathique.

![PONG – Résultat – photo 1](/images/pong/pong-atari-resultat.jpg)

![PONG – Résultat – photo 2](/images/pong/img39-3.JPG) ![PONG – Résultat – photo 3](/images/pong/pong-new-2.jpg) ![PONG – Résultat – photo 4](/images/pong/pong-new-3.jpg)
![PONG – Résultat – photo 5](/images/pong/pong-new-4.jpg) ![PONG – Résultat – photo 6](/images/pong/pong-new-5.jpg) ![PONG – Résultat – photo 7](/images/pong/pong-new-6.jpg)
![PONG – Résultat – photo 8](/images/pong/pong-new-8.jpg) ![PONG – Résultat – photo 9](/images/pong/pong-new-9.jpg)

---
<h3 id="video">La vidéo</h3>

<figure class="gm-embed"><iframe width="560" height="315" src="https://www.youtube.com/embed/7N1LwdndwDI" frameborder="0" allowfullscreen=""></iframe></figure>

---
