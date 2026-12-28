---
title: Neo Geo X
slug: neo-geo-x
date: 2017-05-21
updated: 2026-12-28
tags:
  - CONSOLES
authors:
  - BudDevil
featured: false
feature: /images/neo-geo-x/img01-5.JPG
excerpt: "Une Neo Geo X, la console mythique, modernisée avec un Raspberry Pi 3 B+."
visible: true
license: false
support: true
watermark: true
---
![Neo Geo X](/images/neo-geo-x/img01-5.JPG)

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
<tr><td>Alimentation</td><td><img src="/images/bom/cable-micro-usb-2fils.png" alt="Câble micro USB mâle 2 fils"><strong>Câble micro USB mâle 2 fils</strong> (30cm) — soudé sur la carte d'alim du boîtier, alimente le Pi via son port micro USB</td><td>1</td><td><a href="https://www.google.com/search?q=connecteur+micro+usb+femelle+a+souder+breakout" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/fil-20awg.png" alt="Fil 20 AWG"><img src="/images/bom/gaine-thermo.png" alt="Gaine thermo rétractable"><strong>Fil 20 AWG</strong> — ligne d'alim dédiée du Pi + <strong>gaine thermo rétractable</strong></td><td>—</td><td><a href="https://www.google.com/search?q=fil+20+awg+gaine+thermo+retractable" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Connectique</td><td><img src="/images/bom/connecteur-micro-usb.png" alt="Connecteur micro USB à souder"><strong>Connecteur micro USB</strong> femelle à souder — câble maison : ports USB du boîtier → port USB du Pi (port détourné)</td><td>1</td><td><a href="https://www.google.com/search?q=connecteur+micro+usb+femelle+a+souder+breakout" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/flat-hdmi-fpv.png" alt="Câble flat HDMI 90° type A2 C4"><strong>Câble FLAT HDMI 90°</strong> — type A2 ↔ C4, relie le Pi à la sortie HDMI d'origine</td><td>1</td><td><a href="https://www.google.com/search?q=cable+hdmi+plat+coude+90+mini+hdmi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Réseau</td><td><img src="/images/bom/rallonge-rj45.png" alt="Rallonge RJ45"><strong>Rallonge RJ45</strong> coupée (~10cm gardés) + <strong>connecteur RJ45 à sertir</strong> — port NetPlay</td><td>1+1</td><td><a href="https://www.google.com/search?q=rallonge+rj45+connecteur+a+sertir" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Réglage</td><td><img src="/images/bom/resistance-variable.png" alt="Résistance variable trimmer"><strong>Résistance variable / trimmer ajustable</strong> — réglage du flux d'air et du bruit du ventilateur 5V</td><td>1</td><td><a href="https://www.google.com/search?q=resistance+variable+trimmer+ajustable+ventilateur+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal">Vis métal <strong>6×2mm</strong> (fixation Pi) + vis courtes (ventilateur) + colle forte</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+6x2mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.



**Présentation**

La Neo Geo....c'est LA console mythique que tout le monde a rêvé un jour d'avoir dans son salon ! Une réédition plutôt ratée a été réalisée il y a quelques années avec un concept plutôt sympa : Une console portable que l'on peut insérer dans un boitier quasiment identique à celui d'origine, pour jouer sur sa TV avec des sticks !
Malheureusement, les fans ont été déçus par l'émulation qui est loin d'être réussie et la qualité générale du produit plutôt basse.

Tout n'est pas négatif dans cette histoire car des petits malins ont eu l'idée d'intégrer un Raspberry dans le boîtier plastique, on exploite alors tout le potentiel de la console avec ses deux sticks USB, La Classe !

![Neo Geo X – photo 1](/images/neo-geo-x/img02-14.JPG)

---

**Sommaire :**

1. [Le projet & Préparation du boîtier](#chap-1)
   - [Projet](#projet)
   - [La chaleur](#chaleur)
   - [Les pièces 3D](#pieces-3d)
   - [Les orifices](#orifices)
2. [Modifications internes & Refroidissement](#chap-2)
   - [Raspberry Pi et câble USB](#pi-usb)
   - [La ventilation](#ventilation)
   - [Câble d'alimentation](#cable-alim)
   - [Port RJ45](#rj45)
3. [Assemblage & Alimentation](#chap-3)
   - [Montage des éléments](#montage)
   - [L'alimentation](#alimentation)
   - [Bonus Power ON/OFF](#bonus-power)
4. [Tests & Résultat](#chap-4)
   - [Le résultat](#resultat)

---

<h2 id="chap-1">1. Le projet &amp; Préparation du boîtier</h2>

<h3 id="projet">Projet</h3>

Il existe un 'MOD' simple de la Neo Geo X qui consiste à se servir du boîtier afin d'y intégrer un **Raspberry Pi**. Il suffit simplement d'acheter un câble qui permet de relier le PI à la connectique d'origine de la console, sans modifier quoi que ce soit, le TOP quoi!

Sauf qu'en réalité, on se heurte rapidement à quelques complications :

---
<h3 id="chaleur">La chaleur</h3>

Le **Raspberry Pi** ne dispose que de très peu de place, il est enfermé dans le boitier sans aérations, l'air ne circule pas, ce qui provoque rapidement des problèmes de surchauffe. Certains utilisent un ventilateur directement positionné au-dessus du processeur, mais l'air brassé reste chaude...

---

**Le port USB**
Le câble se branche sur un des ports USB du Raspberry, ce qui nous force à positionner le PI en bas du boitier, là où la hauteur est la plus basse, le couvercle appuie donc sur celui-ci et ce n'est pas top.

---

**L'alimentation**
Il faut une alimentation de `5v` 3a pour faire fonctionner le PI 3 correctement, il est donc nécessaire de choisir un modèle de qualité et de remplacer le connecteur micro USB par un connecteur DC 4mm X 1.7mm pour se servir de la prise d'origine.
Ce n'est pas tout ! Le fil utilisé pour le câblage interne du boitier et la mauvaise qualité du câble fourni font qu'à l'arrivée, nous n'avons pas `5V` mais 4,80 aux bornes du Raspberry, le petit éclair de 'sous-alimentation' apparaît à l'écran...

---

**Port RJ45**
Pour profiter du NetPlay, on nous conseille d'être connecté 'par câble', le wifi est proscrit. Or, il n'y a pas d'emplacement permettant de glisser un RJ45 sauf peut-être en laissant le capot ouvert..

Bref, il est temps d'optimiser tout ça ! **Je vais donc tout faire pour essayer de corriger ces problèmes !**

---
<h3 id="pieces-3d">Les pièces 3D</h3>

J'ai donc conçu de nouvelles pièces qui vont s'intégrer à la console afin d'améliorer la circulation de l'air à l'intérieur du boîtier et de fixer le Raspberry correctement.

![Neo Geo X – Les pièces 3D – photo 1](/images/neo-geo-x/img03-13.JPG) ![Neo Geo X – Les pièces 3D – photo 2](/images/neo-geo-x/img04-11.JPG)

---
<h3 id="orifices">Les orifices</h3>

La première étape consiste à faire des 'trous' dans le boitier pour y intégrer le système de ventilation et de maintien du Raspberry. Pour ça, il faut commencer par démonter le boitier en retirant toutes les vis qui se trouvent en dessous, il sera nécessaire de retirer les patins pour trouver celles qui se cachent en dessous.
Il faut ensuite prendre les gabarits que j'ai réalisés et les positionner correctement comme sur les photos, ils vont m'aider à créer des orifices sur mesure, ainsi, les pièces entreront parfaitement.

Pour réaliser les orifices, il faut bien maintenir les gabarits en place et tracer la forme centrale avec un feutre à pointe fine, percer ensuite des trous dans les 4 angles avec un foret adapté.
Découper la forme au dremel ou à la pince coupante proprement.

Il faut à présent vérifier que chaque pièce entre parfaitement, si tout est OK, on peut coller celles-ci à la colle forte.
Une fois que tout est collé, on peut glisser les 4 clips autour des cylindres sur lesquels le Raspberry sera vissé.

![Neo Geo X – Les orifices – photo 1](/images/neo-geo-x/img05-11.JPG) ![Neo Geo X – Les orifices – photo 2](/images/neo-geo-x/img06-11.JPG) ![Neo Geo X – Les orifices – photo 3](/images/neo-geo-x/img07-11.JPG)
![Neo Geo X – Les orifices – photo 4](/images/neo-geo-x/img08-12.JPG) ![Neo Geo X – Les orifices – photo 5](/images/neo-geo-x/img09-13.JPG) ![Neo Geo X – Les orifices – photo 6](/images/neo-geo-x/img10-13.JPG)
![Neo Geo X – Les orifices – photo 7](/images/neo-geo-x/img11-12.JPG) ![Neo Geo X – Les orifices – photo 8](/images/neo-geo-x/img12-13.JPG)

---
<h2 id="chap-2">2. Modifications internes &amp; Refroidissement</h2>

<h3 id="pi-usb">Raspberry Pi et câble USB</h3>

Je vais commencer par corriger le problème du port USB et du câble qui prend trop de place.
Pour ça, je vais créer un câble qui sera soudé directement sur les pins d'un des ports USB sous le Raspberry, l'autre extrémité sera soudé sur un connecteur micro USB femelle, je pourrais donc positionner le PI le plus haut possible dans le boitier car plus rien ne gênera à l'extrémité.

Ce câble a pour fonction de récupérer les ports USB du boitier (dans lesquels seront pluggés les joysticks USB) jusqu'au Raspberry.

**Hop, un problème de moins !**

![Neo Geo X – Raspberry Pi et câble USB – photo 1](/images/neo-geo-x/img19-11.JPG) ![Neo Geo X – Raspberry Pi et câble USB – photo 2](/images/neo-geo-x/img13-13.JPG) ![Neo Geo X – Raspberry Pi et câble USB – photo 3](/images/neo-geo-x/img14-12.JPG)
![Neo Geo X – Raspberry Pi et câble USB – photo 4](/images/neo-geo-x/img15-12.JPG) ![Neo Geo X – Raspberry Pi et câble USB – photo 5](/images/neo-geo-x/img16-12.JPG)
![Neo Geo X – Raspberry Pi et câble USB – photo 6](/images/neo-geo-x/img17-12.JPG) ![Neo Geo X – Raspberry Pi et câble USB – photo 7](/images/neo-geo-x/img18-12.JPG)

---
<h3 id="ventilation">La ventilation</h3>

Pour faire circuler l'air à l'intérieur de la console, rien de mieux qu'un ventilateur !
Je soude et tire 2 fils qui partent du + et du - de la carte USB du boîtier en suivant les contours, comme le câblage d'origine, pour arriver jusqu'à l'angle en haut à droite de la coque inférieure.

Je perce un trou dans la partie supérieure du boitier (tjs dans l'angle, comme sur les photos) dans lequel je passe le fil d'origine du ventilateur, je coupe le connecteur de celui-ci qui ne servira pas.
Pour régler le flux d'air et réduire le bruit du ventilateur, j'utilise une résistance variable que je colle proprement dans l'angle droit, de façon à ne pas gêner la coque supérieure lors du remontage de celle-ci.

Je soude ensuite le fil + de mon ventilateur au + de la résistance variable puis soude le fil - sur la masse de la carte d'alimentation de la console.
Je dois maintenant régler le flux d'air du ventilo, pour ça, je branche une alimentation de sony PSP sur la console et à l'aide de mon tournevis, je tourne sur la vis de réglage sur la résistance variable jusqu'à satisfaction. Je précise que le ventilateur sera dans une position qui lui permettra d'extraire l'air.

![Neo Geo X – La ventilation – photo 1](/images/neo-geo-x/img26-9.JPG) ![Neo Geo X – La ventilation – photo 2](/images/neo-geo-x/img20-12.JPG) ![Neo Geo X – La ventilation – photo 3](/images/neo-geo-x/img21-11.JPG)
![Neo Geo X – La ventilation – photo 4](/images/neo-geo-x/img22-11.JPG) ![Neo Geo X – La ventilation – photo 5](/images/neo-geo-x/img23-10.JPG) ![Neo Geo X – La ventilation – photo 6](/images/neo-geo-x/img24-11.JPG)
![Neo Geo X – La ventilation – photo 7](/images/neo-geo-x/img25-11.JPG) ![Neo Geo X – La ventilation – photo 8](/images/neo-geo-x/img27-9.JPG)

---
<h3 id="cable-alim">Câble d'alimentation</h3>

J'ai précisé un peu plus haut que la tension aux bornes du Raspberry n'était pas de `5v` mais de `4,80v`, certainement à cause des pertes dues à la qualité et au nombre de brins des 2 câbles. Il est donc nécessaire d'adopter une autre méthode.
Le connecteur jack d'origine destiné à la sortie vidéo ne me servira à rien, je décide donc de le supprimer pour laisser la place au câble d'alimentation destiné à alimenter le Raspberry.

Je soude et tire une seconde ligne qui part du + et du - de la carte USB du boîtier (comme pour le ventilateur), sauf que j'utilise du câble de qualité de 20 AWG avec, à son extrémité, un connecteur micro USB, il servira uniquement à alimenter le Raspberry.

---
<h3 id="rj45">Port RJ45</h3>

Pour intégrer un port RJ45 à la console, je découpe proprement un rectangle dans la coque, aux dimensions légèrement inférieures au port RJ45 du Raspberry puis je perce un trou bien centré de 5,5mm, à l'arrière.
Je prends et coupe ma rallonge RJ45 de façon à garder une dizaine de cm de longueur, je passe le câble dans le trou et dénude celui-ci afin de rendre visibles les fils qui sont à l'intérieur.

![Neo Geo X – Port RJ45 – photo 1](/images/neo-geo-x/img28-9.JPG) ![Neo Geo X – Port RJ45 – photo 2](/images/neo-geo-x/img29-9.JPG) ![Neo Geo X – Port RJ45 – photo 3](/images/neo-geo-x/img30-10.JPG)
![Neo Geo X – Port RJ45 – photo 4](/images/neo-geo-x/img31-10.JPG) ![Neo Geo X – Port RJ45 – photo 5](/images/neo-geo-x/img32-10.JPG)

Je prends ensuite un connecteur RJ45 à sertir, plug les fils en respectant l'ordre des couleurs de la norme standard T568B puis sertir le connecteur.
Je plug ensuite mon câble RJ45 au **Raspberry Pi**.

![Neo Geo X – Port RJ45 – photo 6](/images/neo-geo-x/img33-9.JPG) ![Neo Geo X – Port RJ45 – photo 7](/images/neo-geo-x/img34-10.JPG) ![Neo Geo X – Port RJ45 – photo 8](/images/neo-geo-x/img35-8.JPG)
![Neo Geo X – Port RJ45 – photo 9](/images/neo-geo-x/img36-9.JPG) ![Neo Geo X – Port RJ45 – photo 10](/images/neo-geo-x/img37-9.JPG) ![Neo Geo X – Port RJ45 – photo 11](/images/neo-geo-x/img38-7.JPG)
![Neo Geo X – Port RJ45 – photo 12](/images/neo-geo-x/img39-7.JPG) ![Neo Geo X – Port RJ45 – photo 13](/images/neo-geo-x/img40-7.JPG) ![Neo Geo X – Port RJ45 – photo 14](/images/neo-geo-x/img41-7.JPG)

![Neo Geo X – Port RJ45 – photo 15](/images/neo-geo-x/img42-8.JPG) ![Neo Geo X – Port RJ45 – photo 16](/images/neo-geo-x/img43-8.JPG) ![Neo Geo X – Port RJ45 – photo 17](/images/neo-geo-x/img44-8.JPG)

---
<h2 id="chap-3">3. Assemblage &amp; Alimentation</h2>

<h3 id="montage">Montage des éléments</h3>

Je plug le câble micro USB destiné à l'alimentation sur le Raspberry et je fixe celui-ci, sur les 4 plots de fixation avec des vis **6X2mm**.
J'emboîte les coques inférieures et supérieures ensemble en faisant attention de ne pas pincer les différents câbles et je remets les vis.

Je plug le câble micro USB 'femelle' (celui qui est soudé au Raspberry) dans celui de la console 'mâle'.
Je plug ensuite le câble `HDMI` ↔ mini `HDMI` entre le Pi et la console.

Je pose et fixe mon ventilateur sur le support avec 4 vis courtes et je rentre, en poussant avec une pince, le surplus de fil dans le trou.
Je rajoute des patins plus épais sous la console pour la surélever un peu afin que l'air passe plus facilement.
Voilà, tout est en place, la console est prête !

![Neo Geo X – Montage des éléments – photo 1](/images/neo-geo-x/img45-9.JPG) ![Neo Geo X – Montage des éléments – photo 2](/images/neo-geo-x/img46-9.JPG) ![Neo Geo X – Montage des éléments – photo 3](/images/neo-geo-x/img47-9.JPG)
![Neo Geo X – Montage des éléments – photo 4](/images/neo-geo-x/img48-7.JPG) ![Neo Geo X – Montage des éléments – photo 5](/images/neo-geo-x/img49-7.JPG)
![Neo Geo X – Montage des éléments – photo 6](/images/neo-geo-x/img50-7.JPG) ![Neo Geo X – Montage des éléments – photo 7](/images/neo-geo-x/img51-7.JPG)

---
<h3 id="alimentation">L'alimentation</h3>

Je prends mon alimentation de qualité et je coupe le connecteur micro USB à l'extrémité.
Je dénude les fils et les soude en respectant les polarités sur mon connecteur DC **4 X 1,7mm**.

Mon alim est prête elle aussi, c'est le moment de réaliser quelques tests !

![Neo Geo X – L'alimentation – photo 1](/images/neo-geo-x/img52-6.JPG) ![Neo Geo X – L'alimentation – photo 2](/images/neo-geo-x/img53-6.JPG)

---
<h3 id="bonus-power">Bonus Power ON/OFF</h3>

Après une longue nuit courte de sommeil, une idée me vint à l'esprit : Exploiter le bouton MENU pour allumer ou éteindre la console.
Un peu de réflexion ... et je conçois un support qui s'emboîte dans le support de fixation du Raspberry, (patte en bas à droite). Il contient un microswitch positionné juste en dessous l'axe contrôlé par le bouton menu, sur lequel j'ai soudé 2 fils reliés aux `GPIO` 3 et Ground du Pi.

Je vais maintenant dans le `recalbox.conf` de ma Recalbox afin d'activer le script permettant le power OFF et ON : `system.power.switch=PIN356ONOFFRESET`.
Lorsque l'on presse ce bouton, la console s'allume ou s'éteint, c'est plutôt pratique !

![Neo Geo X – Bonus Power ON/OFF – photo 1](/images/neo-geo-x/img54-4.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 2](/images/neo-geo-x/img55-6.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 3](/images/neo-geo-x/img56-6.JPG)
![Neo Geo X – Bonus Power ON/OFF – photo 4](/images/neo-geo-x/img57-6.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 5](/images/neo-geo-x/img58-5.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 6](/images/neo-geo-x/img59-5.JPG)
![Neo Geo X – Bonus Power ON/OFF – photo 7](/images/neo-geo-x/img60-5.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 8](/images/neo-geo-x/img61-4.JPG)

![Neo Geo X – Bonus Power ON/OFF – photo 9](/images/neo-geo-x/img67-3.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 10](/images/neo-geo-x/img62-4.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 11](/images/neo-geo-x/img63-4.JPG)
![Neo Geo X – Bonus Power ON/OFF – photo 12](/images/neo-geo-x/img64-4.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 13](/images/neo-geo-x/img65-4.JPG) ![Neo Geo X – Bonus Power ON/OFF – photo 14](/images/neo-geo-x/img66-4.JPG)

---
<h2 id="chap-4">4. Tests &amp; Résultat</h2>

<h3 id="resultat">Le résultat</h3>

Je branche mon alimentation, j'appuie sur 'ON', le ventilateur tourne, le Raspberry fonctionne, je vois le logo Recalbox apparaître sur ma TV. J'arrive à naviguer dans les menus, donc mon câble USB ↔ micro USB fait maison fonctionne !
La température interne est de 46°c, l'éclair de sous-alimentation a disparu, le pi est donc parfaitement alimenté ! (contrôlé à `5,10v`). Je plug ensuite mon câble RJ45, parfait j'ai bien le net !

![Neo Geo X – Le résultat – photo 1](/images/neo-geo-x/img68-3.JPG) ![Neo Geo X – Le résultat – photo 2](/images/neo-geo-x/img69-3.JPG) ![Neo Geo X – Le résultat – photo 3](/images/neo-geo-x/img70-3.JPG)
![Neo Geo X – Le résultat – photo 4](/images/neo-geo-x/img71-3.JPG) ![Neo Geo X – Le résultat – photo 5](/images/neo-geo-x/img72-3.JPG) ![Neo Geo X – Le résultat – photo 6](/images/neo-geo-x/img73-3.JPG)

Je teste à présent mon bouton power off-on, il fonctionne parfaitement !
Je peux donc affirmer que tous les problèmes ont été résolus !

Ma Neo Geo est opérationnelle pour de longues heures de netplay, dans de bonnes conditions ! Comme à la bonne époque ...

![Neo Geo X – Le résultat – photo 7](/images/neo-geo-x/img74-3.JPG)

