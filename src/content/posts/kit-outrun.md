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

- **D-Pad** : pour la navigation dans les menus, elle se trouve sur le tableau de bord
- **PCB de Contrôle** : pour les boutons A-B-X-Y-START-SELECT, qui se trouve en façade de la borne
- **OutRun Master Board (OMB)** : sur laquelle toutes les autres **PCB** sont raccordées, elle se branche directement sur les ports `GPIO` d'un **Raspberry Pi** modèles 2 et 3 (connecteur `GPIO` 40 broches).
- **D-Sub IN** : qui se fixe à l'intérieur de la borne et permet de communiquer avec les différents éléments du pédalier à l'aide d'un câble DB-9 (**RS232**) DROIT (broche à broche, surtout pas croisé).
- **D-Sub OUT** : qui se fixe à l'intérieur du pédalier et permet de communiquer avec la borne.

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

Les **PCB** du kit seront présentés sur **JLCPCB** : vous pourrez les faire fabriquer vous-même en passant commande directement auprès de leur service de fabrication — aucun composant n'est fourni.

<p class="gm-makerworld">BIENTÔT DISPONIBLE SUR JLCPCB !</p>
