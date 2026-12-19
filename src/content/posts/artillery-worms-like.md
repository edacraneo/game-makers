---
title: Artillery (Worms like)
slug: artillery-worms-like
date: 2017-11-22
tags:
  - JEUX
authors:
  - Frakasss
featured: false
feature: /images/artillery-worms-like/img01-33.JPG
excerpt: "Un jeu d'artillerie au tour par tour façon Worms, pour s'affronter entre potes."
visible: true
license: false
support: false
watermark: true
---
![](/images/artillery-worms-like/img01-34.JPG)

---

## Histoire du jeu

A l'origine, je ne souhaitais faire qu'un petit jeu d'artillerie. Vous savez, ce petit jeu où l'on a chacun un canon d'un côté de la carte, et où l'on doit choisir l'angle et la puissance de tir.
Ça me semblait un jeu pas trop difficile à faire... Mais justement, c'était trop simple! Pourquoi ne pas rajouter des canons? Et pourquoi ne pas faire en sorte qu'ils puissent bouger? Et pourquoi ne pas rajouter des équipes?...

Au final, le jeu se rapproche plus d'un Worms auquel on peut même jouer jusqu'à 4 (sur la même console (la console portable open-source Gamebuino META), au tour par tour!)

---

## Description

### Les réglages

Avant de commencer une partie, il est possible de la paramétrer dans le menu 'Settings'. Les options suivantes sont disponibles:


\- **Player** : permet de choisir le nombre d'équipes sur le terrain (2, 3 ou 4)
\- **Units** : permet de choisir le nombre d'unités par équipe (1, 2, 3 ou 4)
\- **Life** : permet de définir le nombre de points de vie de chaque unité (1, 2, 3 ou 4)
\- **NbCPU** : nombre d'équipes dirigées par la console (au moins une équipe doit être dirigée par un humain)
\- **Gravity** : influence la trajectoire des projectiles

![](/images/artillery-worms-like/img02-31.JPG)

![](/images/artillery-worms-like/img03-30.JPG)

---

### Les niveaux

Dès le début, je voulais pouvoir choisir mon niveau. Or stocker une carte prend beaucoup d'espace mémoire. J'ai donc développé une fonction permettant de 'décompresser' une carte compressée 4 fois!
J'ai également développé le mécanisme permettant de choisir sa carte en début de partie, même sans savoir combien de niveaux j'allais pouvoir stocker en mémoire.

Une fois le développement des fonctions de jeu terminé (déplacement, tir, IA, ...) j'ai ajouté autant de cartes que la mémoire restante me le permettait.


C'est ainsi que l'on peut choisir parmi 26 cartes destructibles à souhait!

![](/images/artillery-worms-like/img04-27.JPG) ![](/images/artillery-worms-like/img05-23.JPG) ![](/images/artillery-worms-like/img06-22.JPG)
![](/images/artillery-worms-like/img07-22.JPG) ![](/images/artillery-worms-like/img08-21.JPG) ![](/images/artillery-worms-like/img09-22.JPG)
![](/images/artillery-worms-like/img10-21.JPG) ![](/images/artillery-worms-like/img11-18.JPG)

![](/images/artillery-worms-like/img12-19.JPG) ![](/images/artillery-worms-like/img13-19.JPG) ![](/images/artillery-worms-like/img14-16.JPG)
![](/images/artillery-worms-like/img15-16.JPG) ![](/images/artillery-worms-like/img16-16.JPG) ![](/images/artillery-worms-like/img17-16.JPG)
![](/images/artillery-worms-like/img18-16.JPG) ![](/images/artillery-worms-like/img19-15.JPG) ![](/images/artillery-worms-like/img29-13.JPG)

![](/images/artillery-worms-like/img20-16.JPG) ![](/images/artillery-worms-like/img21-15.JPG) ![](/images/artillery-worms-like/img22-15.JPG)
![](/images/artillery-worms-like/img23-13.JPG) ![](/images/artillery-worms-like/img24-14.JPG) ![](/images/artillery-worms-like/img25-14.JPG)
![](/images/artillery-worms-like/img26-12.JPG) ![](/images/artillery-worms-like/img27-12.JPG) ![](/images/artillery-worms-like/img28-12.JPG)

---

## Comment jouer

### Les Contrôles

![](/images/artillery-worms-like/img33-14.JPG) ![](/images/artillery-worms-like/img32-14.JPG)

---

Voici quelques conseils en image pour bien commencer :

![](/images/artillery-worms-like/img30-14.JPG) ![](/images/artillery-worms-like/img31-14.JPG)

