---
title: Rpi2DMD Framekit P5
slug: rpi2dmd-framekit-p5
date: 2019-06-22
tags:
  - MEDIA CENTER
authors:
  - eLLuiGi
  - BudDevil
featured: false
feature: /images/2021/01/img01-8.JPG
excerpt: "Une DMD-Clock — horloge évoluée affichant des animations de jeux
  vidéo, la date, l'heure et la météo sur 2 dalles RGB LED Matrix 64×32 P5,
  dans un framekit maison imprimé en 3D."
visible: true
---
![](/images/2021/03/img01-48.JPG)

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

Les fichiers .STL, les stickers, etc  sont disponibles :

[**FrameKit P5 for ~Rpi2DMD~**](https://cults3d.com/fr/mod%C3%A8le-3d/jeu/framekit-p5-for-rpi2dmd)

![](https://files.cults3d.com/uploaders/13841606/illustration-file/015b73fb-68cf-4b16-b76d-cf726b446673/youtube-video-gif_large.gif)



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

![](/images/2021/01/img02-17.JPG) ![](/images/2021/01/img03-16.JPG)


\- Equipé d'un port RJ45.
\- Equipé d'une extension micro SD.
\- Equipé d'aérateurs.
\- Equipé d'une alimentation externe avec un boîtier.
\- Equipé d'une protection acrylique transparente fumée.
\- Légèrement moins profond.

Le rendu final sera très proche du Framekit acrylique, c'est une solution alternative pour ceux qui possèdent une imprimante 3D de grosse taille.

![](/images/2021/01/img04-14.JPG) ![](/images/2021/01/img05-14.JPG) ![](/images/2021/01/img06-14.JPG)
![](/images/2021/01/img07-14.JPG) ![](/images/2021/01/img08-15.JPG) ![](/images/2021/01/img09-16.JPG)

---

#### Le boîtier d'alimentation :

J'ai choisi de déporter l'alimentation du boîtier principal pour réduire la chaleur et le poids.

Il sera toujours possible de régler la tension de l'alimentation à découpage, un orifice est prévu à cet effet sur la partie supérieure du boîtier. Cette démarche permet aussi d'avoir un fil un peu plus fin de l'horloge jusqu'à la prise électrique. Les aérations sur la partie inférieure et supérieure assurent une bonne ventilation naturelle, celle du dessus est un petit clin d'œil au projet.

![](/images/2021/01/img10-16.JPG) ![](/images/2021/01/img11-15.JPG)
![](/images/2021/01/img12-16.JPG) ![](/images/2021/01/img13-16.JPG)

---

#### La structure :

Le framekit est composé de 5 pièces imprimées dont 3 sur une CR-10 S5, 2 autres pièces ont été conçues afin de réaliser un boîtier d'alimentation déporté.

J'ai commandé, "sur mesure", une plaque de protection en acrylique transparent fumée. Elle est arrivée avec les trous déjà percés. Elle permettra de cacher et de protéger les dalles tout en leurs donnant un aspect esthétique classe et sobre. FULL Black, c'est la classe !

![](/images/2021/01/img14-14.JPG) ![](/images/2021/01/img15-14.JPG)

---

#### Assemblage des éléments :

J'ai simplement suivi l'excellent tutoriel fourni avec l'OS tout en y ajoutant mes pièces imprimées.
J'ai assemblé les 3 cadres ensemble puis les ai fixés sur les dalles DMD. J'ai ensuite disposé le Pi et la carte RGB sur leurs emplacements respectifs. Tout est parfaitement maintenu et solidement.

J'ai placé ensuite sur la structure : la prise RJ45 et la rallonge micro SD. Ces deux extensions permettent de pouvoir avoir accès facilement au réseau (en cas de problème WI-FI) et à l'OS (mise à jour) sans avoir à démonter quoi que ce soit. L'accès au réseau est important car la Team a créé une interface web qui permet de choisir plusieurs options comme le choix de la taille de vos dalles, les fréquences d'affichage de l'heure, la météo, la luminosité etc etc.
Cette interface est disponible en tapant //rpi2DMD sur votre navigateur sous peine d'avoir branché votre câble rj45, une fois sur l'interface, vous pourrez renseigner vos identifiants WI-FI.

J'ai placé ensuite les 2 panneaux Game Makers à l'arrière. L'horloge peut être fixée au mur ou tout simplement posée sur une étagère, une table ou toute surface plate.
La dernière étape consiste à poser la protection en acrylique sur la face de l'horloge, 6 vis "M3" à mettre avec 6 entretoises adaptées (ici elles ont été imprimées).

![](/images/2021/01/img16-14.JPG) ![](/images/2021/01/img17-14.JPG) ![](/images/2021/01/img18-14.JPG)
![](/images/2021/01/img19-13.JPG) ![](/images/2021/01/img20-14.JPG) ![](/images/2021/01/img21-13.JPG)

---

#### Aperçu du montage :

Toutes les pièces s'emboîtent parfaitement, Le boîtier d'alimentation déporté ajoute un certain charme, on peut le laisser visible sans aucun problème.
A ma grande surprise, l'horloge n'est pas si lourde que ça ! Elle se fixe facilement au mur et reste parfaitement verticale.

Je réalise un petit test de fonctionnement pour vérifier la température interne: 39°c après une heure d'utilisation, les aérateurs ventilent parfaitement la bête ! L'air circule donc bien.

![](/images/2021/01/img28-11.JPG) ![](/images/2021/01/img22-13.JPG) ![](/images/2021/01/img23-12.JPG)
![](/images/2021/01/img24-13.JPG) ![](/images/2021/01/img25-13.JPG)
![](/images/2021/01/img26-11.JPG) ![](/images/2021/01/img27-11.JPG)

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

![](/images/2021/01/img33-11.JPG) ![](/images/2021/01/img29-11.JPG) ![](/images/2021/01/img30-12.JPG)
![](/images/2021/01/img31-12.JPG) ![](/images/2021/01/img32-12.JPG)

![](/images/2021/01/img33-13.JPG) ![](/images/2021/01/img34-13.JPG) ![](/images/2021/01/img35-11.JPG)
![](/images/2021/01/img36-12.JPG) ![](/images/2021/01/img37-12.JPG)

---

#### Vidéo!

<figure class="gm-embed"><iframe width="560" height="315" src="https://www.youtube.com/embed/27_PRe-f8Fc" frameborder="0" allowfullscreen=""></iframe></figure>

---
