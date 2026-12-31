---
title: Kit OutRun
slug: kit-outrun
date: 2021-01-25
updated: 2026-12-28
tags:
  - CIRCUITS IMPRIMÉS
authors:
  - BudDevil
featured: false
feature: /images/kit-outrun/IMG_20201023_173712.jpg
excerpt: "Le kit de fabrication de la Mini OutRun : PCB maison et pièces pour monter la vôtre."
visible: true
license: true
support: false
watermark: true
---
Afin de faciliter la fabrication de notre [Mini OutRun](/projets/mini-sega-outrun/), nous avons réalisé 5 **PCB** :

- **[D-Pad](https://oshwlab.com/edacraneo/outrun)** : pour la navigation dans les menus, elle se trouve sur le tableau de bord
- **[PCB de Contrôle](https://oshwlab.com/edacraneo/outrun-board)** : pour les boutons A-B-X-Y-START-SELECT, qui se trouve en façade de la borne
- **[OutRun Master Board (OMB)](https://oshwlab.com/edacraneo/outrun-pcb)** : sur laquelle toutes les autres **PCB** sont raccordées, elle se branche directement sur les ports `GPIO` d'un **Raspberry Pi** modèles 2 et 3 (connecteur `GPIO` 40 broches).
- **[D-Sub IN](https://oshwlab.com/edacraneo/rj45)** : qui se fixe à l'intérieur de la borne et permet de communiquer avec les différents éléments du pédalier à l'aide d'un câble DB-9 (**RS232**) DROIT (broche à broche, surtout pas croisé).
- **[D-Sub OUT](https://oshwlab.com/edacraneo/outrun-rj45-out)** : qui se fixe à l'intérieur du pédalier et permet de communiquer avec la borne.

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.

![Kit OutRun](/images/_commun/IMG_20201023_173702.jpg) ![Kit OutRun – photo 1](/images/_commun/IMG_20201023_173712-1.jpg)

---

**Sommaire :**

1. [Principe de fonctionnement](#chap-1)
2. [OutRun Master Board (OMB)](#chap-2)
3. [Quelques photos supplémentaires](#chap-3)
4. [PCB à l'intérieur de la borne](#chap-4)
5. [Où les faire fabriquer ?](#chap-5)

---

<h2 id="chap-1">1. Principe de fonctionnement</h2>

La simplicité même ! Il suffit de plugger les nappes de câbles **JST** sur les différentes **PCB** jusqu'à la **Master Board** qui est elle-même pluggée sur les `GPIO` du **Raspberry Pi**.


On active ensuite l'option `GPIO`=1 dans le Recalbox.conf et c'est terminé !


![Kit OutRun – 1. Principe de fonctionnement – photo 1](/images/_commun/IMG_20201023_174308.jpg) ![Kit OutRun – 1. Principe de fonctionnement – photo 2](/images/_commun/IMG_20201023_174310.jpg)
![Kit OutRun – 1. Principe de fonctionnement – photo 3](/images/_commun/IMG_20201023_174314.jpg) ![Kit OutRun – 1. Principe de fonctionnement – photo 4](/images/_commun/IMG_20201023_174318.jpg)

![Kit OutRun – 1. Principe de fonctionnement – photo 5](/images/kit-outrun/IMG_20201023_173846-1.jpg) ![Kit OutRun – 1. Principe de fonctionnement – photo 6](/images/kit-outrun/IMG_20201023_173841-1.jpg)

---

<h2 id="chap-2">2. OutRun Master Board (OMB)</h2>

C'est la **PCB** principale, la **Master Board** est alimentée par du `5V` à travers les connecteurs bleus et permet :

\- D'alimenter le **Raspberry Pi** en `5v` à travers les `GPIO`. (s'assurer de la bonne tension de l'alimentation)
\- De brancher et contrôler la vitesse d'un ventilateur `5v`, vous pouvez réduire le bruit et contrôler le flux d'air.
\- De brancher et d'alimenter directement les leds de la borne (Topper)
\- De supprimer les parasites sonores grâce aux filtres incorporés, il suffit de brancher la prise jack sortie du **Raspberry Pi** à la **Master Board** puis repartir vers l'amplificateur. Le son sera atténué mais pur !

![Kit OutRun – 2. OutRun Master Board (OMB) – photo 1](/images/_commun/IMG_20201023_173841-2.jpg) ![Kit OutRun – 2. OutRun Master Board (OMB) – photo 2](/images/_commun/IMG_20201023_173846-2.jpg)

---

<h2 id="chap-3">3. Quelques photos supplémentaires</h2>

![Kit OutRun – 3. Quelques photos supplémentaires – photo 1](/images/kit-outrun/IMG_20210111_122635.jpg) ![Kit OutRun – 3. Quelques photos supplémentaires – photo 2](/images/kit-outrun/IMG_20210111_122544.jpg)

---

<h2 id="chap-4">4. PCB à l'intérieur de la borne</h2>

![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 1](/images/kit-outrun/IMG_20201222_145900.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 2](/images/kit-outrun/20201130_205941.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 3](/images/kit-outrun/20201130_210023.jpg)
![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 4](/images/kit-outrun/IMG_20201130_205912.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 5](/images/kit-outrun/IMG_20201201_160721.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 6](/images/kit-outrun/IMG_20201201_160740.jpg)
![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 7](/images/kit-outrun/IMG_20201221_210856.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 8](/images/kit-outrun/IMG_20201221_210900.jpg)

![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 9](/images/kit-outrun/IMG_20201227_183340.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 10](/images/kit-outrun/IMG_20201222_153802.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 11](/images/kit-outrun/IMG_20201221_210120.jpg)
![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 12](/images/kit-outrun/IMG_20201226_135134.jpg) ![Kit OutRun – 4. PCB à l'intérieur de la borne – photo 13](/images/kit-outrun/IMG_20201226_135138.jpg)

---

<h2 id="chap-5">5. Où les faire fabriquer ?</h2>

Les **PCB** du kit sont partagées en open hardware : les 5 cartes sont disponibles sur **OSHWLab** et vous pouvez les faire fabriquer vous-même en passant commande directement auprès du service de fabrication de votre choix (**JLCPCB**, PCBWay…), aucun composant n'est fourni (câbles **JST**, etc.).

**Les 5 cartes du kit sur OSHWLab :**

1. **[OutRun Master Board (OMB)](https://oshwlab.com/edacraneo/outrun-pcb)** — Carte principale sur GPIO Raspberry Pi
2. **[PCB de Contrôle (OutRun Controls)](https://oshwlab.com/edacraneo/outrun-board)** — Boutons A, B, X, Y, Start, Select et levier de vitesse
3. **[OutRun D-Pad](https://oshwlab.com/edacraneo/outrun)** — Croix directionnelle de navigation sur le tableau de bord
4. **[OutRun D-SUB IN](https://oshwlab.com/edacraneo/rj45)** — Interface interne DB-9 (RS-232) avec le pédalier, relais Breeze et audio
5. **[OutRun D-SUB OUT](https://oshwlab.com/edacraneo/outrun-rj45-out)** — Interface logée dans le pédalier (pédales, vibrations, LEDs RGB, haut-parleur)

<p class="gm-makerworld">FICHIERS DE FABRICATION DISPONIBLES SUR OSHWLAB !</p>

**Comment commander les cartes sur OSHWLab / JLCPCB ?**

Sur la page OSHWLab, il n'y a pas de bouton « Acheter » direct : il faut ouvrir le circuit dans l'éditeur en ligne pour envoyer les fichiers vers le fabricant (**JLCPCB**). Voici la marche à suivre en 4 étapes :

1. **Ouvrir le projet :** sur la fiche OSHWLab, cliquez sur le bouton bleu **Open the Design Drawing** (ou **Open in Editor**) pour charger le circuit dans EasyEDA *(aucun compte n'est obligatoire pour exporter les fichiers)*.
2. **Générer les fichiers de fabrication :** une fois le **PCB** affiché à l'écran, cliquez dans le menu du haut sur **Fabrication** > **PCB Fabrication File (Gerber)** (ou appuyez sur `Ctrl + G`), puis validez par **No, Generate Gerber**.
3. **Envoyer vers JLCPCB :** dans la fenêtre qui s'ouvre, cliquez sur le bouton bleu **Order at JLCPCB**. Vos fichiers Gerber sont chargés automatiquement dans le panier.
4. **Choisir vos options :** sélectionnez la quantité souhaitée (**5 cartes minimum** chez JLCPCB), la couleur du **PCB** (vert par défaut), et laissez l'option **PCB Assembly** désactivée si vous souhaitez souder vous-même vos composants.

_💡 **Astuce douane / TVA :** au moment de payer sur JLCPCB, privilégiez la livraison **EuroPacket** (ou Global Standard Direct Line) avec TVA prépayée (IOSS) pour éviter tout frais de dossier à l'arrivée en France._

**Remarque :** si un composant est en rupture chez LCSC lors de la commande SMT, vous pouvez le remplacer par un composant équivalent ou l'acheter séparément et souder manuellement.
