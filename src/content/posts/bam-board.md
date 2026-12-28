---
title: Bam! Board V3.1
slug: bam-board
date: 2019-04-09
updated: 2026-12-28
tags:
  - CIRCUITS IMPRIMÉS
authors:
  - BudDevil
feature: /images/bam-board/img06-3.JPG
excerpt: 'La BAM! Board V3.1 : notre carte de câblage rapide maison, sans soudure.'
featured: false
license: true
watermark: true
support: true
visible: true
---

![Bam! Board V3.1](/images/bam-board/img01-62.JPG)

> **ℹ À noter :** cet article et ses photos illustrent la **version 3.1** de la BAM! Board. La dernière révision **V3.3**, disponible sur [OSHWLab](https://oshwlab.com/edacraneo/bam-board-v3-0), intègre en plus un port `ON/OFF` permettant l'extinction propre de Recalbox via script.

***

## Genèse

Après avoir mené à terme différents projets longs et ambitieux, nous avons constaté lors du montage, que certaines étapes étaient coûteuses en temps et pouvaient être simplifiées !
Nous nous sommes focalisés sur les différentes phases qui entourent le **Raspberry Pi** et constatons que certaines sont assez chronophages comme :

\- **Le câblage des boutons** qui nous impose d'avoir le schéma de montage des connecteurs gpio sous les yeux pour ne pas faire d'erreur.
\- **Fabriquer des câbles** avec des cosses et des connecteurs Dupont afin de pouvoir relier le Pi aux différents boutons et joysticks.
\- Il est souvent nécessaire de **souder**.
\- Les réglages de **l'intensité des Leds** et **la vitesse du ventilateur** qui fait souvent trop de bruit.
\- **Dénuder** l'une des extrémités d'un câble jack, afin de récupérer le Ground, Left, Right pour l'amplificateur (**PAM8403**).

Nous avons ensuite cherché un moyen de simplifier au maximum toutes ces étapes, une solution nous est alors parue évidente...

**Sommaire :**

1. [Présentation du projet](#presentation)
2. [La BAM! Board V3.1](#bam-board)
3. [Caractéristiques](#caracteristiques)
4. [Isolateur de boucle de masse (GLI) intégré](#isolateur)
5. [Montage](#montage)
6. [Où la faire fabriquer ?](#fabrication)

***

<h2 id="presentation">Présentation du projet</h2>

**"PCB"** signifie Printed Circuit Board, en Français un circuit imprimé ! C'est le meilleur choix selon nous pour simplifier un peu plus la fabrication de nos bartops.
Pour ça nous avons réfléchi et posé nos idées, nous en avons gardé certaines, jeté d'autres.... puis nous avons rédigé un cahier des charges en respectant ces maîtres mots : **simple, pratique, rapide**.

La **BAM! Board V3.1 est le fruit de cette réflexion.**
Nous avons soumis notre projet à l'équipe de **Recalbox©** qui a trouvé l'idée plutôt bonne ! Il n'en fallait pas plus pour nous lancer dans cette nouvelle aventure......

Maisss concrètement, il fait quoi ce **PCB** !?

![Bam! Board V3.1 – Présentation du projet – photo 1](/images/bam-board/img02-2.JPG) ![Bam! Board V3.1 – Présentation du projet – photo 2](/images/bam-board/img03-2.JPG) ![Bam! Board V3.1 – Présentation du projet – photo 3](/images/bam-board/img04-2.JPG)

<h2 id="bam-board">La BAM! Board V3.1</h2>

Cette petite carte est avant tout **pratique**, elle permet un câblage **simple** et **rapide**. Elle est spécifique à **Recalbox©** et se **"BAM !**" (plug) directement sur les ports `GPIO` du **Raspberry Pi** (modèles 2 et 3, connecteur `GPIO` 40 broches).

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.

Elle permet :

**- D'identifier clairement toutes les touches de fonctionnement de Recalbox© pour 1 ou 2 joueurs avec la configuration de base des `GPIO` (map1,2) de Recalbox©**. Plus besoin d'avoir le schéma de câblage des gpio sous les yeux, tout est écrit sur la carte, Il suffit de plug les connecteurs rapides sur les boutons correspondants. C'est simple, rapide et sans erreurs ! (PS: Si vous utilisez une configuration custom des gpio, certaines touches risquent de ne plus être aux emplacements indiqués sur la carte.)

**- De plugger facilement vos joysticks**. La carte dispose de 2 types de connecteurs pour brancher vos joys : des borniers à vis ou des pins. Peu importe le câblage que vous avez , vous pouvez le brancher facilement dessus. Les directions sont clairement identifiées, vous ne pouvez pas vous tromper lors des branchements.

**- De brancher et gérer l'intensité de Leds**. Un emplacement est prévu pour le branchement de Leds (attention à la limitation du courant par pin imposée par le chipset du **Raspberry Pi**, sous peine d'endommager celui-ci), une résistance variable vous permet de régler facilement la luminosité, il suffit de tourner la vis de réglage à l'aide d'un tournevis jusqu'à l'intensité désirée et Hop! C'est fini !

**- De brancher et gérer la vitesse de rotation du ventilateur (bruit)**. Un emplacement est prévu pour le branchement d'un ventilateur `5v`, une résistance variable vous permet de régler facilement la vitesse de rotation de celui-ci, il suffit de tourner la vis de réglage à l'aide d'un tournevis jusqu'à la vitesse désirée et Hop! C'est fini !

**- De disposer de 2 sorties audio (jack et bornier à vis) équipée de bobines qui filtrent les parasites dus à la boucle de masse**. Plus besoin de dénuder l'extrémité d'un câble jack pour récupérer les fils à mettre sur l'ampli (L.G.R), il suffit simplement de brancher votre câble jack sortant du **Raspberry Pi** dans l'entrée audio de la carte pour ressortir sur des borniers à vis ou une prise jack (la carte dispose de 2 sorties son), vous n'avez plus qu'à brancher 3 fils ou le câble jack dans la sortie dédiée jusqu'à votre amplificateur. le filtre GLI réduira de 80 à 90% les parasites, le son est légèrement atténué mais de meilleure qualité.

**- De disposer de 2 ports : `5v` et `3,3v`.** Vous avez à disposition 2 borniers à vis qui délivrent du `5v` et du `3,3v` (attention à la limitation du courant par pin imposée par le chipset du **Raspberry Pi**, sous peine d'endommager celui-ci). ils peuvent être utilisés pour alimenter d'autres modules comme par exemple un mini LCD `I2C` en `5v`.

**- De choisir parmi 2 modes d'alimentation :**

**1°) SOIT le Raspberry Pi alimente la BAM! board.** Si vous alimentez le **Raspberry Pi** via son port micro usb dédié (avec une alimentation 3 ampères), la BAM! Board et ses divers éléments seront alimentés également.

**2°) SOIT la BAM! board alimente le Raspberry Pi.** Si vous alimentez la BAM! Board avec une alimentation à découpage sur le bornier `5V` de celle-ci (bornier bleu), le **Raspberry Pi** sera alimenté également.

**ATTENTION**, si vous alimentez votre **Raspberry Pi** par la BAM! Board, vous devez **impérativement contrôler la tension de sortie de votre alimentation à `5,15v` max** sous peine de griller votre **Raspberry Pi**. En effet, en passant par ce mode d'alimentation, le Pi ne dispose pas de protection contre les surtensions.

=&gt; Cette nouvelle version de la BAM! Board concentre **les 2 cartes de la V2 en une**, l'épaisseur des **pistes en cuivre est doublée** pour diminuer la production de chaleur, la carte dispose maintenant de **plusieurs perforations** qui permettent de dissiper la chaleur de manière plus efficace.

Vous l'aurez compris, notre **BAM! Board** est avant tout pratique, permet un câblage propre et rapide, sans erreurs de branchement, vous dispense de certaines soudures, permet de changer de **Raspberry Pi** facilement (plug/deplug). Fabriquer un bartop 1 ou 2 joueurs devient alors plus facile pour ceux qui ne sont pas à l'aise avec certaines parties techniques.

![Bam! Board V3.1 – La BAM! Board V3.1 – photo 1](/images/bam-board/img09-2.JPG) ![Bam! Board V3.1 – La BAM! Board V3.1 – photo 2](/images/bam-board/img05-2.JPG) ![Bam! Board V3.1 – La BAM! Board V3.1 – photo 3](/images/bam-board/img06-2.JPG)
![Bam! Board V3.1 – La BAM! Board V3.1 – photo 4](/images/bam-board/img07-2.JPG) ![Bam! Board V3.1 – La BAM! Board V3.1 – photo 5](/images/bam-board/img08-2.JPG)

***

<h2 id="caracteristiques">Caractéristiques</h2>

Carte spécifique à **Recalbox©**, qui se branche sur les ports `GPIO` d'un **Raspberry Pi** modèles 2 et 3 (connecteur `GPIO` 40 broches), vous devez activer l'option `GPIO`=1 dans le fichier .conf disponible dans **Recalbox©**.

\- 18 connecteurs rapides type **JST-XH** 2 broches : 18 pour les boutons joueurs.
\- 2 jumpers (**non fournis**). (**Ne pas laisser les jumpers sur la carte si vous n'utilisez pas les sorties LED et FAN**).
**- Isolateur de boucle de masse intégré**.

**Bam! Board n'est pas compatible avec les autres modèles de Raspberry Pi.**

![Bam! Board V3.1 – Caractéristiques – photo 1](/images/bam-board/img10-2.JPG) ![Bam! Board V3.1 – Caractéristiques – photo 2](/images/bam-board/img11-2.JPG) ![Bam! Board V3.1 – Caractéristiques – photo 3](/images/bam-board/img12-2.JPG)
![Bam! Board V3.1 – Caractéristiques – photo 4](/images/bam-board/img13-2.JPG) ![Bam! Board V3.1 – Caractéristiques – photo 5](/images/bam-board/img14-2.JPG) ![Bam! Board V3.1 – Caractéristiques – photo 6](/images/bam-board/img15-2.JPG)
![Bam! Board V3.1 – Caractéristiques – photo 7](/images/bam-board/img16-2.JPG) ![Bam! Board V3.1 – Caractéristiques – photo 8](/images/bam-board/img17-2.JPG) ![Bam! Board V3.1 – Caractéristiques – photo 9](/images/bam-board/img18-3.JPG)

***

<h2 id="isolateur">Isolateur de boucle de masse (GLI) intégré</h2>

Le son analogique des **Raspberry Pi** n'a pas très bonne réputation, des parasites perturbent la qualité du signal et on se retrouve souvent avec un bourdonnement désagréable. Certains de ces parasites sont dus à l'effet boucle de masse qui prend effet lorsque l'on branche le **Raspberry Pi** et l'amplificateur sur la même alimentation.

Pour résoudre ce problème, nous avons réalisé notre propre **"Isolateur de boucle de masse"** qui filtre ces parasites, le son est légèrement atténué mais de meilleure qualité. Ce petit module est intégré directement dans notre **BAM! Board V3.1**.

***

<h2 id="montage">Montage</h2>

Voici quelques exemples de montages réalisés avec :

**- Notre BAM! Board V2.0 :**

![Bam! Board V3.1 – Montage – photo 1](/images/bam-board/img19-2.JPG) ![Bam! Board V3.1 – Montage – photo 2](/images/bam-board/img20-3.JPG)
![Bam! Board V3.1 – Montage – photo 3](/images/bam-board/img21-2.JPG) ![Bam! Board V3.1 – Montage – photo 4](/images/bam-board/img22-2.JPG)

**- Notre BAM! Board V3.0 :** (prototype sans perforations)

_(Le câblage de la V3.1 est strictement identique à celui de la V3.0 ci-dessous.)_

![Bam! Board V3.1 – Montage – photo 5](/images/bam-board/img23-2.JPG) ![Bam! Board V3.1 – Montage – photo 6](/images/bam-board/img24-3.JPG) ![Bam! Board V3.1 – Montage – photo 7](/images/bam-board/img25-2.JPG)

***

<h2 id="fabrication">Où la faire fabriquer ?</h2>

La **BAM! Board** est partagée en open hardware : le lien ci-dessous pointe vers la **dernière révision (V3.3)** — vous pouvez la faire fabriquer vous-même en passant commande directement auprès du service de fabrication de votre choix (JLCPCB, PCBWay…), aucun composant n'est fourni (câbles **JST**, jumpers…).

_NB : conception réalisée par un amateur — le circuit est testé et fonctionnel, mais sans prétention industrielle et professionnelle._

<p class="gm-makerworld"><a href="https://oshwlab.com/edacraneo/bam-board-v3-0" target="_blank" rel="noopener">FICHIERS DE FABRICATION DISPONIBLES SUR OSHWLAB !</a></p>

**Comment commander la carte sur OSHWLab / JLCPCB ?**

Sur la page OSHWLab, il n'y a pas de bouton « Acheter » direct : il faut ouvrir le circuit dans l'éditeur en ligne pour envoyer les fichiers vers le fabricant (**JLCPCB**). Voici la marche à suivre en 4 étapes :

1. **Ouvrir le projet :** sur la fiche OSHWLab, cliquez sur le bouton bleu **Open the Design Drawing** (ou **Open in Editor**) pour charger le circuit dans EasyEDA *(aucun compte n'est obligatoire pour exporter les fichiers)*.
2. **Générer les fichiers de fabrication :** une fois le **PCB** affiché à l'écran, cliquez dans le menu du haut sur **Fabrication** > **PCB Fabrication File (Gerber)** (ou appuyez sur `Ctrl + G`), puis validez par **No, Generate Gerber**.
3. **Envoyer vers JLCPCB :** dans la fenêtre qui s'ouvre, cliquez sur le bouton bleu **Order at JLCPCB**. Vos fichiers Gerber sont chargés automatiquement dans le panier.
4. **Choisir vos options :** sélectionnez la quantité souhaitée (**5 cartes minimum** chez JLCPCB), la couleur du **PCB** (vert par défaut), et laissez l'option **PCB Assembly** désactivée si vous souhaitez souder vous-même vos composants.

_💡 **Astuce douane / TVA :** au moment de payer sur JLCPCB, privilégiez la livraison **EuroPacket** (ou Global Standard Direct Line) avec TVA prépayée (IOSS) pour éviter tout frais de dossier à l'arrivée en France._

**Matériel manquant dans la BOM (à commander séparément) :**

- **2x Transformateurs audio EI14 600:600 Ohm (4 broches)** pour `U1` et `U2` : [Commander sur AliExpress](https://fr.aliexpress.com/item/1005005174765209.html)
- **19x Connecteurs JST-XH 2 broches (embases mâles + câbles femelles)** pour les boutons et le port `ON/OFF` : [Commander sur Amazon](https://www.amazon.fr/HUAZIZ-Connecteur-Broches-Femelle-%C3%89lectrique/dp/B0CTLT39XH) — [version avec cosses sur AliExpress](https://fr.aliexpress.com/item/1005007627960342.html)
- **2x Cavaliers (jumpers) pas 2,54 mm** pour activer `LED` et `FAN` _(à retirer impérativement si ces sorties ne sont pas utilisées)_ : [Commander sur AliExpress](https://fr.aliexpress.com/item/1005004388282797.html)
