---
title: Isolateur de boucle de masse
slug: isolateur-de-boucle-de-masse
date: 2018-02-22
updated: 2026-12-28
tags:
  - CIRCUITS IMPRIMÉS
authors:
  - BudDevil
featured: false
feature: /images/isolateur-de-boucle-de-masse/img01-10.JPG
excerpt: "Un isolateur DIY pour éliminer les parasites du son analogique du Pi."
visible: true
license: true
support: false
watermark: true
---
![Isolateur de boucle de masse](/images/isolateur-de-boucle-de-masse/img01-11.JPG)



## Présentation du projet

Le son analogique des **Raspberry Pi** n'a pas très bonne réputation, des parasites perturbent la qualité du signal et on se retrouve souvent avec un bourdonnement désagréable. Certains de ces parasites sont dus à l'effet boucle de masse qui se produit lorsque l'on branche le **Raspberry Pi** et l'amplificateur sur la même alimentation.

Fatalité ? Mais non !

![Isolateur de boucle de masse – photo 1](/images/isolateur-de-boucle-de-masse/img02-19.JPG) ![Isolateur de boucle de masse – photo 2](/images/isolateur-de-boucle-de-masse/img03-18.JPG)

---

## Isolateur de boucle de masse (GLI)

Pour résoudre ce problème, nous avons réalisé notre propre **"Isolateur de boucle de masse"**, en anglais "Ground Loop Isolator", qui filtre ces parasites. Ce type de filtre existe dans le commerce un peu partout mais on a quand même voulu réaliser le nôtre !

Le son est légèrement atténué mais de meilleure qualité. Ce petit module est complémentaire à notre carte et se branche directement de la sortie jack du **Raspberry Pi** à l'entrée jack de la [**BAM! Board**](/projets/bam-board/) (qui intègre désormais directement ce filtre dans sa version V3.1).

Vous pouvez aussi le brancher directement entre le **Raspberry Pi** (ou n'importe quel autre appareil disposant d'une sortie similaire) et l'amplificateur.

![Isolateur de boucle de masse – photo 3](/images/isolateur-de-boucle-de-masse/img04-16.JPG)

---

## Caractéristiques

Carte qui se branche sur la sortie analogique (Jack) d'un **Raspberry Pi** ou tout autre appareil disposant de ce type de sortie vers un amplificateur.

Le **PCB** est livré nu : seuls 4 composants traversants sont à souder :

- **2 embases jack stéréo 3,5 mm femelles** (montage traversant **PCB**)
- **2 transformateurs audio d'isolement 1:1 (600 Ω / 600 Ω, format EI14)**

![Isolateur de boucle de masse – photo 4](/images/isolateur-de-boucle-de-masse/img05-16.JPG) ![Isolateur de boucle de masse – photo 5](/images/isolateur-de-boucle-de-masse/img06-16.JPG)

---

## Où la faire fabriquer ?

Nos cartes seront présentées sur **JLCPCB** : vous pourrez les faire fabriquer vous-même en passant commande directement auprès de leur service de fabrication — aucun composant n'est fourni.

<p class="gm-makerworld">BIENTÔT DISPONIBLE SUR JLCPCB !</p>

![Isolateur de boucle de masse – photo 6](/images/isolateur-de-boucle-de-masse/img07-16.JPG)
