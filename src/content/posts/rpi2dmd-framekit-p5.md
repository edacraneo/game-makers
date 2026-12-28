---
title: Rpi2DMD Framekit P5
slug: rpi2dmd-framekit-p5
date: 2019-06-22
updated: 2026-12-28
tags:
  - TECH MULTIMÉDIA
authors:
  - eLLuiGi
  - BudDevil
feature: /images/rpi2dmd-framekit-p5/img01-8.JPG
excerpt: 'Une DMD-Clock : horloge évoluée affichant des animations rétro sur panneau P5.'
featured: false
license: true
support: false
watermark: true
visible: true
---

![Rpi2DMD Framekit P5](/images/rpi2dmd-framekit-p5/img01-48.JPG)

<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3 B+"><strong>Raspberry Pi 3 modèle B+</strong> — 1 Go RAM</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B%2B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/carte-rgb-matrix.png" alt="Carte interface RGB Led Matrix"><strong>Carte d'interface RGB Led Matrix</strong> — pilote les dalles, inclut la <strong>pile CR1220</strong> (RTC)</td><td>1</td><td><a href="https://www.google.com/search?q=carte+interface+rgb+led+matrix+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-sandisk.png" alt="Carte microSD"><strong>Carte microSD 8 Go</strong> — OS rpi2DMD</td><td>1</td><td><a href="https://www.google.com/search?q=carte+micro+sd+8go" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/rallonge-microsd-tf.png" alt="Rallonge microSD"><strong>Rallonge microSD</strong> — accès à l'OS sans démontage</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+micro+sd+extension" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Affichage</td><td><img src="/images/bom/dalle-rgb-p5.png" alt="Dalles RGB LED Matrix 64x32 P5"><strong>2 dalles RGB LED Matrix 64×32 P5</strong> — affichage de l'horloge</td><td>2</td><td><a href="https://www.google.com/search?q=dalle+rgb+led+matrix+64x32+p5" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-meanwell-rs50.png" alt="Alimentation Mean Well 5V 50W"><strong>Alimentation Mean Well 5V / 10A / 50W</strong> — dans un boîtier externe déporté</td><td>1</td><td><a href="https://www.google.com/search?q=alimentation+5v+10a+50w" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/cordon-secteur-eu.png" alt="Cordon secteur 220V EU"><strong>Cordon d'alimentation secteur 220V</strong> (prise EU) + câbles électriques</td><td>1</td><td><a href="https://www.google.com/search?q=cordon+alimentation+secteur+220v+eu" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Réseau</td><td><img src="/images/bom/rallonge-rj45.png" alt="Rallonge RJ45"><strong>Rallonge RJ45</strong> panel mount — accès réseau / interface web sans démontage</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+rj45+panel+mount" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Habillage</td><td><img src="/images/bom/plaque-acrylique-fumee.png" alt="Plaque acrylique fumée"><strong>Plaque acrylique transparente fumée</strong> 675×190mm — sur mesure, orifices Ø4mm</td><td>1</td><td><a href="https://www.google.com/search?q=plaque+acrylique+transparente+fumee+sur+mesure" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-m3.png" alt="Vis M3"><strong>6 vis M3 + 6 entretoises</strong> — fixation de la plaque acrylique</td><td>6</td><td><a href="https://www.google.com/search?q=vis+m3+entretoises" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.


Les fichiers .STL, les stickers, etc :

<p class="gm-makerworld">BIENTÔT DISPONIBLE SUR MAKERWORLD !</p>

![Rpi2DMD Framekit P5 – photo 1](/images/_commun/img01-7.JPG)



**Présentation du projet :**

La **RpiTe@m** est très active dans le milieu de "l'arcade", elle réalise des projets incroyables et hors du commun !

Cette fois, c'est avec leur [**rpi2DMD**](http://www.neo-arcadia.com/forum/viewtopic.php?f=14&t=66819) qu'on en a pris plein les yeux ...La question ne s'est même pas posée...il nous en fallait absolument un !
Mais avant d'aller plus loin, c'est quoi un rpi2DMD ?

C'est une "DMD-Clock", une horloge évoluée qui permet d'afficher des petites animations de jeux vidéo (ou autre) tout en alternant avec la date, l'heure et même la météo sur 2 dalles (DMD). C'est un accessoire original et indispensable dans une salle de jeux !
Je ne rentre pas dans les détails du projet puisque tout est parfaitement clair sur le post cité un peu plus haut, je vous conseille de lire le sujet en entier.

Après avoir acheté le matériel et suivi leur super tuto, nous avons construit le nôtre en taille P5. L'OS, créé par "**AJE\_FR**", est disponible gratuitement, on ne vous demande que de faire un don (somme de votre choix) à une association caritative, humanitaire ou animalière (Les restos du cœur, Spa, Unicef…). pour l'acquérir... Quelle noble cause ! On ne peut dire que : BRAVO ! Pour rappel 66% du montant est déductible du montant à payer de vos impôts (« Portez case 7 UF de la déclaration 2042 RICI le montant des versements faits à des organismes situés en France »)

Nous avons ensuite étudié les différents systèmes de fixation qui permettent de contenir la bête et de la fixer sur un mur et encore une fois, ils ont pensé à tout. Vous avez la possibilité de passer une commande de **"FRAMEKITS"** en acrylique suivant la taille de vos DMD. Si vous possèdez une imprimante 3D, les fichiers pour en réaliser un vous-même vous sont fournis ! Que demander de plus ?

Mais malgré cet excellent travail, nous n'avons pas pu résister à l'idée de concevoir notre propre FRAME kit pour DMD P5.

---

#### Le Design :

Il garde plus ou moins la même forme que ceux proposés sur le site avec les mêmes options, il sera donc :

![Rpi2DMD Framekit P5 – photo 2](/images/rpi2dmd-framekit-p5/img02-17.JPG) ![Rpi2DMD Framekit P5 – photo 3](/images/rpi2dmd-framekit-p5/img03-16.JPG)


\- Equipé d'un port RJ45.
\- Equipé d'une extension micro SD.
\- Equipé d'aérateurs.
\- Equipé d'une alimentation externe avec un boîtier.
\- Equipé d'une protection acrylique transparente fumée.
\- Légèrement moins profond.

Le rendu final sera très proche du Framekit acrylique, c'est une solution alternative pour ceux qui possèdent une imprimante 3D de grosse taille.

![Rpi2DMD Framekit P5 – photo 4](/images/rpi2dmd-framekit-p5/img04-14.JPG) ![Rpi2DMD Framekit P5 – photo 5](/images/rpi2dmd-framekit-p5/img05-14.JPG) ![Rpi2DMD Framekit P5 – photo 6](/images/rpi2dmd-framekit-p5/img06-14.JPG)
![Rpi2DMD Framekit P5 – photo 7](/images/rpi2dmd-framekit-p5/img07-14.JPG) ![Rpi2DMD Framekit P5 – photo 8](/images/rpi2dmd-framekit-p5/img08-15.JPG) ![Rpi2DMD Framekit P5 – photo 9](/images/rpi2dmd-framekit-p5/img09-16.JPG)

---

#### Le boîtier d'alimentation :

J'ai choisi de déporter l'alimentation du boîtier principal pour réduire la chaleur et le poids.

Il sera toujours possible de régler la tension de l'alimentation à découpage, un orifice est prévu à cet effet sur la partie supérieure du boîtier. Cette démarche permet aussi d'avoir un fil un peu plus fin de l'horloge jusqu'à la prise électrique. Les aérations sur la partie inférieure et supérieure assurent une bonne ventilation naturelle, celle du dessus est un petit clin d'œil au projet.

![Rpi2DMD Framekit P5 – photo 10](/images/rpi2dmd-framekit-p5/img10-16.JPG) ![Rpi2DMD Framekit P5 – photo 11](/images/rpi2dmd-framekit-p5/img11-15.JPG)
![Rpi2DMD Framekit P5 – photo 12](/images/rpi2dmd-framekit-p5/img12-16.JPG) ![Rpi2DMD Framekit P5 – photo 13](/images/rpi2dmd-framekit-p5/img13-16.JPG)

---

#### La structure :

Le framekit est composé de 5 pièces imprimées dont 3 sur une CR-10 S5, 2 autres pièces ont été conçues afin de réaliser un boîtier d'alimentation déporté.

J'ai commandé, "sur mesure", une plaque de protection en acrylique transparent fumée. Elle est arrivée avec les trous déjà percés. Elle permettra de cacher et de protéger les dalles tout en leurs donnant un aspect esthétique classe et sobre. FULL Black, c'est la classe !

![Rpi2DMD Framekit P5 – photo 14](/images/rpi2dmd-framekit-p5/img14-14.JPG) ![Rpi2DMD Framekit P5 – photo 15](/images/rpi2dmd-framekit-p5/img15-14.JPG)

---

#### Assemblage des éléments :

J'ai simplement suivi l'excellent tutoriel fourni avec l'OS tout en y ajoutant mes pièces imprimées.
J'ai assemblé les 3 cadres ensemble puis les ai fixés sur les dalles DMD. J'ai ensuite disposé le Pi et la carte RGB sur leurs emplacements respectifs. Tout est parfaitement maintenu et solidement.

J'ai placé ensuite sur la structure : la prise RJ45 et la rallonge micro SD. Ces deux extensions permettent de pouvoir avoir accès facilement au réseau (en cas de problème WI-FI) et à l'OS (mise à jour) sans avoir à démonter quoi que ce soit. L'accès au réseau est important car la Team a créé une interface web qui permet de choisir plusieurs options comme le choix de la taille de vos dalles, les fréquences d'affichage de l'heure, la météo, la luminosité etc etc.
Cette interface est disponible en tapant //rpi2DMD sur votre navigateur sous peine d'avoir branché votre câble rj45, une fois sur l'interface, vous pourrez renseigner vos identifiants WI-FI.

J'ai placé ensuite les 2 panneaux Game Makers à l'arrière. L'horloge peut être fixée au mur ou tout simplement posée sur une étagère, une table ou toute surface plate.
La dernière étape consiste à poser la protection en acrylique sur la face de l'horloge, 6 vis "M3" à mettre avec 6 entretoises adaptées (ici elles ont été imprimées).

![Rpi2DMD Framekit P5 – photo 16](/images/rpi2dmd-framekit-p5/img16-14.JPG) ![Rpi2DMD Framekit P5 – photo 17](/images/rpi2dmd-framekit-p5/img17-14.JPG) ![Rpi2DMD Framekit P5 – photo 18](/images/rpi2dmd-framekit-p5/img18-14.JPG)
![Rpi2DMD Framekit P5 – photo 19](/images/rpi2dmd-framekit-p5/img19-13.JPG) ![Rpi2DMD Framekit P5 – photo 20](/images/rpi2dmd-framekit-p5/img20-14.JPG) ![Rpi2DMD Framekit P5 – photo 21](/images/rpi2dmd-framekit-p5/img21-13.JPG)

---

#### Aperçu du montage :

Toutes les pièces s'emboîtent parfaitement, Le boîtier d'alimentation déporté ajoute un certain charme, on peut le laisser visible sans aucun problème.
A ma grande surprise, l'horloge n'est pas si lourde que ça ! Elle se fixe facilement au mur et reste parfaitement verticale.

Je réalise un petit test de fonctionnement pour vérifier la température interne: 39°c après une heure d'utilisation, les aérateurs ventilent parfaitement la bête ! L'air circule donc bien.

![Rpi2DMD Framekit P5 – photo 22](/images/rpi2dmd-framekit-p5/img28-11.JPG) ![Rpi2DMD Framekit P5 – photo 23](/images/rpi2dmd-framekit-p5/img22-13.JPG) ![Rpi2DMD Framekit P5 – photo 24](/images/rpi2dmd-framekit-p5/img23-12.JPG)
![Rpi2DMD Framekit P5 – photo 25](/images/rpi2dmd-framekit-p5/img24-13.JPG) ![Rpi2DMD Framekit P5 – photo 26](/images/rpi2dmd-framekit-p5/img25-13.JPG)
![Rpi2DMD Framekit P5 – photo 27](/images/rpi2dmd-framekit-p5/img26-11.JPG) ![Rpi2DMD Framekit P5 – photo 28](/images/rpi2dmd-framekit-p5/img27-11.JPG)

---

#### Résultat :

**Ma-gni-fique** ! N'est-ce pas ? Les DMD 3528 sont vraiment bien lumineuses et très colorées ! J'avais quelques craintes sur la luminosité et la perte des couleurs à travers la protection fumée... Mais non, c'est juste nickel ! J'ai décidé de monter quand même l'intensité à 90% pour en prendre plein les yeux. Pour cette manip je suis passé par l'interface web disponible sous : //rpi2DMD.

Des mises à jour contenant des milliers de .gif supplémentaires sont régulièrement proposées, il ne faut pas les louper !

Voilà le genre de projet mené par la **RpiTe@m**, Je vous invite à venir en découvrir d'autres sur le forum de [**Neo-Arcadia**](http://www.neo-arcadia.com/forum-acces/).

En attendant, Nous adressons un grand merci aux membres de la team :

[**aje\_fr**](http://www.neo-arcadia.com/forum/memberlist.php?mode=viewprofile&u=12295), King of Development.
[**eLLuiGi**](http://www.neo-arcadia.com/forum/memberlist.php?mode=viewprofile&u=13356), King of Gifs.
**Guido Kong**, King of frames.
**Rattenjager**, King of Gifs.
**Sunday**, King Penguin.
**NEO**, King of Design.
ainsi qu'à toutes les personnes qui ont participé à ce super projet.

Vous pouvez les soutenir et leur faire un don via Paypal "en gift" à cette adresse : **rpi2jamma@gmail.com**.

![Rpi2DMD Framekit P5 – photo 29](/images/rpi2dmd-framekit-p5/img33-11.JPG) ![Rpi2DMD Framekit P5 – photo 30](/images/rpi2dmd-framekit-p5/img29-11.JPG) ![Rpi2DMD Framekit P5 – photo 31](/images/rpi2dmd-framekit-p5/img30-12.JPG)
![Rpi2DMD Framekit P5 – photo 32](/images/rpi2dmd-framekit-p5/img31-12.JPG) ![Rpi2DMD Framekit P5 – photo 33](/images/rpi2dmd-framekit-p5/img32-12.JPG)

![Rpi2DMD Framekit P5 – photo 34](/images/rpi2dmd-framekit-p5/img33-13.JPG) ![Rpi2DMD Framekit P5 – photo 35](/images/rpi2dmd-framekit-p5/img34-13.JPG) ![Rpi2DMD Framekit P5 – photo 36](/images/rpi2dmd-framekit-p5/img35-11.JPG)
![Rpi2DMD Framekit P5 – photo 37](/images/rpi2dmd-framekit-p5/img36-12.JPG) ![Rpi2DMD Framekit P5 – photo 38](/images/rpi2dmd-framekit-p5/img37-12.JPG)

---

#### Vidéo!

<figure class="gm-embed"><iframe width="560" height="315" src="https://www.youtube.com/embed/27_PRe-f8Fc" frameborder="0" allowfullscreen=""></iframe></figure>

---
