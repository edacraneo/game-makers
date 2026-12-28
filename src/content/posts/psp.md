---
title: PSπ
slug: psp
date: 2017-06-21
updated: 2026-12-28
tags:
  - CONSOLES
authors:
  - BudDevil
  - Frakasss
featured: false
feature: /images/psp/img59-4-1.JPG
excerpt: "Une PlayStation SCPH-1001 sauvée de la déchetterie et modernisée au Raspberry Pi."
visible: true
license: false
support: true
watermark: true
---
![PSπ](/images/psp/img59-4-1.JPG)

---

<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Kit</td><td><img src="/images/bom/kit-retro-emulation.jpg" alt="Kit Retro-Emulation"><strong>Kit Retro-Emulation</strong> — carte PCB d'alimentation + résistances variables, contient : rallonges RJ45 / microSD / jack 3,5mm / 4× USB 3.0 / HDMI, jack DC 5,5/2,1mm, switch, LED 5mm, socket USB-A, potentiomètres 100Ω+5kΩ, condo 2,2µF, fils H05V-K, câble micro USB, visserie — interrupteurs et LED du carter inclus</td><td>1</td><td><a href="https://www.google.com/search?q=retro-emulation+kit+ps1+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3"><strong>Raspberry Pi 3 modèle B+</strong> — 1 Go RAM</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B%2B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Kit radiateurs Raspberry Pi"><strong>Kit de radiateurs</strong> pour Raspberry Pi</td><td>1 lot</td><td><a href="https://www.google.com/search?q=kit+radiateurs+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-recalbox.png" alt="Carte microSD Recalbox"><strong>Carte microSD</strong> — Recalbox (plusieurs cartes prévues : une par système)</td><td>1+</td><td><a href="https://www.google.com/search?q=carte+micro+sd+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40×7mm 5V</strong> — flux d'air traversant la console</td><td>1</td><td><a href="https://www.google.com/search?q=ventilateur+40x40x7mm+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/micro-switch-tactile.png" alt="Bouton tactile 12x12"><strong>Bouton tactile 12×12×18H</strong> — DIP 4 broches, à souder — bouton Reset</td><td>1</td><td><a href="https://www.google.com/search?q=bouton+tactile+12x12x18h+dip+4+broches" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-5v3a-dc5521.png" alt="Alimentation 5V 3A DC"><strong>Alimentation 5V DC / 3A</strong> — connecteur 5,5/2,1mm</td><td>1</td><td><a href="https://www.google.com/search?q=alimentation+5v+3a+connecteur+5.5x2.1" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Divers</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal">Vis métal <strong>6×2mm</strong> (carter) + <strong>colliers de serrage</strong> + colle chaude</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+6x2mm+colliers+serrage" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.



---

**Présentation**

Lors d'une expédition à la déchèterie, je suis tombé sur l'un des premiers modèles de Playstation (SCPH-1001) dans un sale état. Triste fin pour cette console...?
Je ne crois pas, il est temps de lui donner une seconde vie.

Je sais que Frakasss adore la PS1, qu'il en a déjà quelques unes originales, mais aucune reconditionnée. En plus j'ai déjà repéré un mod sympa de PS1 sur le net : Retro-Emulation propose un kit de composants qui contient toute la partie électronique. Je n'ai qu'à imprimer en 3D les différents supports dispos sur Thingiverse, assembler le tout et le tour est joué!
En somme, un petit projet simple et rapide !

![PSπ – photo 1](/images/psp/img02-13.JPG)

---

**Sommaire :**

1. [Cahier des charges &amp; Préparation](#chap-1)
   - [Projet à la Frakasss](#projet-frakasss)
   - [/!/ Erreur /!/](#erreur)
   - [/!/ Fatal Error /!/](#fatal-error)
   - [[i] Reboot [i]](#reboot)
   - [La base du MOD : le Kit](#base-mod-kit)
   - [Préparation de la coque](#preparation-coque)
   - [Les pièces imprimées en 3D](#pieces-3d)
2. [Boutons &amp; Contrôles en façade](#chap-2)
   - [Le bouton Open](#bouton-open)
   - [Le bouton Power](#bouton-power)
   - [Le bouton Reset](#bouton-reset)
   - [Mise en place](#mise-en-place)
3. [Électronique, Ventilation &amp; Câblage](#chap-3)
   - [Raspberry Pi et câblage](#raspberry-cablage)
   - [PCB d'alimentation](#pcb-alimentation)
   - [LED et interrupteur du carter](#led-interrupteur)
   - [Fixer les supports amovibles](#supports-amovibles)
   - [Les slots pour les manettes](#slots-manettes)
   - [Colliers de serrage](#colliers-serrage)
4. [Résultat](#chap-4)
   - [Le résultat](#resultat)

---

<h2 id="chap-1">1. Cahier des charges &amp; Préparation</h2>

<h3 id="projet-frakasss">Projet à la Frakasss</h3>

**/!/ Erreur /!/**

J'ai oublié que réaliser un projet pour Frakasss, c'est se tirer une balle dans le pied!
Frakasss n'aime pas trop l'aspect général de la console avec le kit tout fait... Il souhaite le même aspect que la vraie, avec les ports USB camouflés dans des prises similaires aux prises des manettes PS1 et que la façade reprenne les trous des cartes mémoires.

J'essaie vaguement de le raisonner, sachant parfaitement que c'est peine perdue... Après tout il n'a pas tout à fait tort, ça fera sympa une belle façade comme sur la vraie. Et puis refaire quelques modifs sur un projet existant ne me coutera pas trop de temps; le projet reste simple.
<h3 id="erreur">/!/ Erreur /!/</h3>

Et le voila qui rallonge la liste...

_Le bouton reset il sera fonctionnel hein? Je pourrai faire un reboot en appuyant dessus?._ 
Euh... Mais ça te servira à quoi au juste?
_Je sais pas, pour faire comme l'originale. Et dans le capot qui s'ouvrira, tu pourras me mettre les ports USB pour les joueurs 3 et 4?_
Mais... Aucun des projets de reconditionnement de PS1 que j'ai vu n'a gardé la fonctionnalité du capot!
_J'ai confiance, surprend moi!_
Fait chier... C'est plus du tout un projet simple ça...
<h3 id="fatal-error">/!/ Fatal Error /!/</h3>

Après les premiers tests d'impression, je me rends compte que les pièces 3D proposées dans le kit ne sont pas compatibles avec ma version de PS1 (SCPH-1001)...
Je suis fait comme un rat.
<h3 id="reboot">[i] Reboot [i]</h3>

Du coup, nous avons essayé d'améliorer le concept initial :

\- on garde l'ouverture du capot afin d'y incorporer quelques fonctions utiles.
\- on garde toutes les fonctionnalités des boutons d'origine
\- on essaie de se rapprocher au plus près de l'esthétique de la facade de la PS1 (slots cartes mémoires et prises manettes originales)

---
<h3 id="base-mod-kit">La base du MOD : le Kit</h3>

En 3 commandes sur Internet, j'ai tout ce qu'il me faut: le kit complet de composants, la rallonge double USB et le Raspberry PI3B+. Voici le contenu du kit :

\- RJ-45 extension câble 0,3m
\- micro SD card extension câble 0,25m
\- 3,5mm audio extension câble 0,3m
\- 4x USB 3.0 extension câble 0,3m
\- `HDMI` extension câble 0,3m
\- DC power jack 5,5/2,1mm
\- Switch
\- 5mm LED, Color green/yellow
\- Circuit board
\- USB-A socket
\- Rotatable potentiometer 100 Ohm
\- Rotatable potentiometer 5kOhm
\- 2,2µF capacitor
\- 3-Pole connector
\- 1m H05V-K 0,5mm² black
\- 1m H05V-K 0,5mm² red
\- micro USB câble
\- Screws.

![PSπ – La base du MOD : le Kit – photo 1](/images/psp/img03-12.JPG) ![PSπ – La base du MOD : le Kit – photo 2](/images/psp/img04-10.JPG) ![PSπ – La base du MOD : le Kit – photo 3](/images/psp/img05-10.JPG)

---
<h3 id="preparation-coque">Préparation de la coque</h3>

Je vide la console complètement, et je coupe la patte du côté droit (cf Photo).

Je fais la même chose pour les 3 pattes du lecteur CD de la coque supérieure en faisant attention à ne couper que la partie supérieure.
Dans ce qui reste des pattes, je perce des trous avec un forêt de 2mm.

![PSπ – Préparation de la coque – photo 1](/images/psp/img06-10.JPG)

![PSπ – Préparation de la coque – photo 2](/images/psp/img07-10.JPG) ![PSπ – Préparation de la coque – photo 3](/images/psp/img08-11.JPG) ![PSπ – Préparation de la coque – photo 4](/images/psp/img09-11.JPG)
![PSπ – Préparation de la coque – photo 5](/images/psp/img10-12.JPG) ![PSπ – Préparation de la coque – photo 6](/images/psp/img11-11.JPG) ![PSπ – Préparation de la coque – photo 7](/images/psp/img12-12.JPG)
![PSπ – Préparation de la coque – photo 8](/images/psp/img13-12.JPG) ![PSπ – Préparation de la coque – photo 9](/images/psp/img14-11.JPG) ![PSπ – Préparation de la coque – photo 10](/images/psp/img15-11.JPG)

---
<h3 id="pieces-3d">Les pièces imprimées en 3D</h3>

Je conçois un nouvel ensemble de pièces 3D qui s'adapte parfaitement à la SCPH-1001.
J'en profite pour apporter quelques améliorations surtout au niveau des fixations que je trouve un peu limite. 
La partie électronique déjà commandée, j'adapte toutes mes pièces à ces composants.

Le fait que le capot s'ouvre m'oblige à concevoir un carter pour remplacer le lecteur CD de la console.
La forme du trou étant un peu compliquée à reproduire à vue d'oeil, j'improvise une technique un peu barbare mais qui a l'avantage de marcher: je calque les contours sur un papier, je colorie l'intérieur de cette forme et je la scanne. Une fois importée dans l'outil de modélisation 3D, j'ajoute les divers éléments réclamés par Frakasss:


\- emplacement pour les deux ports USB
\- six emplacements pour des cartes micro-SD (il souhaite séparer ses systèmes de jeux "une SD pour les jeux PS, une SD pour N64 etc etc")
\- emplacement pour une LED et son interrupteur (les cartes SD sont stockées à l'intérieur, l'éclairage permettra de choisir sa carte dans le noir)

Je fixe le carter avec trois vis **6x2mm** à mettre dans les trous percés lors de la préparation de la coque.
j'ai rogné légèrement le bas du gros bloc USB de la rallonge double afin qu'il ne touche pas la coque inférieure lorsque j'assemblerai les deux coques. J'ai ensuite utilisé des serre-câbles pour bien maintenir les câbles ensemble.

![PSπ – Les pièces imprimées en 3D – photo 1](/images/psp/img16-11.JPG) ![PSπ – Les pièces imprimées en 3D – photo 2](/images/psp/img17-11.JPG) ![PSπ – Les pièces imprimées en 3D – photo 3](/images/psp/img18-11.JPG)
![PSπ – Les pièces imprimées en 3D – photo 4](/images/psp/img19-10.JPG) ![PSπ – Les pièces imprimées en 3D – photo 5](/images/psp/img20-11.JPG)
![PSπ – Les pièces imprimées en 3D – photo 6](/images/psp/img21-10.JPG) ![PSπ – Les pièces imprimées en 3D – photo 7](/images/psp/img22-10.JPG)

---
<h2 id="chap-2">2. Boutons &amp; Contrôles en façade</h2>


<h3 id="bouton-open">Le bouton Open</h3>

Il conserve sa fonction et le mécanisme d'origine. Je n'ai rien à faire de ce côté là.
<h3 id="bouton-power">Le bouton Power</h3>

Le montage est simple : le bouton rouge va au centre du support, la LED va devant et le condensateur va derrière.
Je soude les différents éléments en faisant attention à la polarité de la LED \[Grande patte : +\]. Vérifiez le type de condensateur : s'il est électrolytique (cylindrique), respectez sa polarité (bande `-` sur le côté) ; s'il est céramique, il n'est pas polarisé.
Rien de plus simple en suivant les [instructions vidéos](https://www.youtube.com/watch?v=6eOFiuv2PGQ&t=1232s) du fournisseur.
<h3 id="bouton-reset">Le bouton Reset</h3>

Sur le support du bouton power, il y a un second emplacement pour le microswitch. Je l'installe, et je soude deux fils dessus; ils iront sur Raspberry plus tard.
Le bouton Reset fonctionnera avec un script disponible dans la Recalbox (à activer dans `recalbox.conf` via `system.power.switch=PIN356ONOFFRESET`).
<h3 id="mise-en-place">Mise en place</h3>

Je mets enfin le support à sa place, dans la coque inférieure de la console.

![PSπ – Mise en place – photo 1](/images/psp/img23-9.JPG) ![PSπ – Mise en place – photo 2](/images/psp/img24-10.JPG) ![PSπ – Mise en place – photo 3](/images/psp/img25-10.JPG)
![PSπ – Mise en place – photo 4](/images/psp/img26-8.JPG) ![PSπ – Mise en place – photo 5](/images/psp/img27-8.JPG) ![PSπ – Mise en place – photo 6](/images/psp/img28-8.JPG)
![PSπ – Mise en place – photo 7](/images/psp/img29-8.JPG) ![PSπ – Mise en place – photo 8](/images/psp/img30-9.JPG)

---
<h2 id="chap-3">3. Électronique, Ventilation &amp; Câblage</h2>

<h3 id="raspberry-cablage">Raspberry Pi et câblage</h3>

Je visse le raspberry sur son support et je pose l'ensemble dans la coque inférieure.

Après un passage en peinture, je prends les différents supports et j'y insére les câbles que je fixe ensuite sur la coque inférieure.

![PSπ – Raspberry Pi et câblage – photo 1](/images/psp/img31-9.JPG) ![PSπ – Raspberry Pi et câblage – photo 2](/images/psp/img32-9.JPG)
![PSπ – Raspberry Pi et câblage – photo 3](/images/psp/img33-8.JPG) ![PSπ – Raspberry Pi et câblage – photo 4](/images/psp/img34-9.JPG)

---
<h3 id="pcb-alimentation">PCB d'alimentation</h3>

La **PCB** fournie avec le Kit est top car elle est équipée de résistances variables, on peut contrôler facilement la puissance des LEDs et la vitesse de ventilation.
Le montage est simple avec les [instructions vidéo](https://www.youtube.com/watch?v=6eOFiuv2PGQ&t=1232s).

![PSπ – PCB d'alimentation – photo 1](/images/psp/img35-7.JPG) ![PSπ – PCB d'alimentation – photo 2](/images/psp/img36-8.JPG)

---
<h3 id="led-interrupteur">LED et interrupteur du carter</h3>

J'installe l'interrupteur sur le carter et je soude un fil rouge sur l'une de ses pattes.
Je soude l'autre bout du fil rouge au _plus (+)_ sur la **PCB** d'alim (slot réservé au ventilateur).

J'installe la LED dans le trou prévu dans le carter.
Je soude un fil rouge sur la patte longue _plus (+)_ de la LED
Je soude l'autre bout de ce fil sur la deuxième patte de l'interrupteur.

Je soude un fil noir à la patte courte _moins (-)_ de la LED.
L'autre bout du fil noir va sur la **PCB**, sur le slot _moins (-)_ réservé au ventilateur.

_Pour mieux repérer les câbles, j'ai changé les couleurs: rouge devient violet, noir devient bleu._

![PSπ – LED et interrupteur du carter – photo 1](/images/psp/img37-8.JPG) ![PSπ – LED et interrupteur du carter – photo 2](/images/psp/img38-6.JPG)

---
<h3 id="supports-amovibles">Fixer les supports amovibles</h3>

Certains supports bougent encore. Je les immobilise à coup de pistolet à colle.

![PSπ – Fixer les supports amovibles – photo 1](/images/psp/img39-6.JPG) ![PSπ – Fixer les supports amovibles – photo 2](/images/psp/img40-6.JPG) ![PSπ – Fixer les supports amovibles – photo 3](/images/psp/img41-6.JPG)

---
<h3 id="slots-manettes">Les slots pour les manettes</h3>

Une fois imprimés, j'insère les deux câbles USB dans les slots puis je visse les plaques de maintien derrière. 
Je les fixe ensuite sur la coque inférieure puis je relie les câbles USB au Raspberry.

![PSπ – Les slots pour les manettes – photo 1](/images/psp/img42-7.JPG) ![PSπ – Les slots pour les manettes – photo 2](/images/psp/img43-7.JPG) ![PSπ – Les slots pour les manettes – photo 3](/images/psp/img44-7.JPG)

Le ventilateur s'insère dans le double support qui permet de tenir à la fois la **PCB** et le ventilateur. Le flux d'air traverse la console. Il refroidit au passage les résistances variables et le **Raspberry Pi 3B+**. L'air ressort enfin par les aérateurs latéraux.
La console est parfaitement ventilée.

![PSπ – Les slots pour les manettes – photo 4](/images/psp/img45-7.JPG) ![PSπ – Les slots pour les manettes – photo 5](/images/psp/img46-7.JPG)

---
<h3 id="colliers-serrage">Colliers de serrage</h3>

J'utilise un maximum de colliers de serrage pour rendre solidaire les câbles entre eux.
Le manque de place implique une organisation parfaite; tout doit être en ordre et à sa place.

![PSπ – Colliers de serrage – photo 1](/images/psp/img47-7.JPG) ![PSπ – Colliers de serrage – photo 2](/images/psp/img48-6.JPG) ![PSπ – Colliers de serrage – photo 3](/images/psp/img49-6.JPG)
![PSπ – Colliers de serrage – photo 4](/images/psp/img50-6.JPG) ![PSπ – Colliers de serrage – photo 5](/images/psp/img51-6.JPG)
![PSπ – Colliers de serrage – photo 6](/images/psp/img52-5.JPG) ![PSπ – Colliers de serrage – photo 7](/images/psp/img53-5.JPG)

---
<h2 id="chap-4">4. Résultat</h2>

<h3 id="resultat">Le résultat</h3>

La PlayStation est fonctionnelle. Je la présente à Frakasss et il l'adore!
Tous les défis ont été relevés :

\- Rendre le bouton Reset fonctionnel 
\- Garder le bouton d'ouverture du capot fonctionnel
\- Dissimuler le trou du lecteur CDrom et exploiter l'espace sous le capot
\- Ventiler correctement le **Raspberry Pi 3B+**
\- Gérer l'espace correctement pour ne pas gêner les différents mécanismes

La gestion de l'espace n'était pas une étape évidente, dans les différents 'Mod' PlayStation disponibles sur le net, le 'Capot' et le bouton 'Reset' étaient condamnés tout simplement. Nous avons étudié minutieusement la disposition des différents éléments afin de ne pas gêner les mécanismes d'ouverture et fermeture de la console. Je pense qu'on a réussi !

![PSπ – Le résultat – photo 1](/images/psp/img55-5.JPG) ![PSπ – Le résultat – photo 2](/images/psp/img56-5.JPG) ![PSπ – Le résultat – photo 3](/images/psp/img57-5.JPG)
![PSπ – Le résultat – photo 4](/images/psp/img58-4.JPG) ![PSπ – Le résultat – photo 5](/images/psp/img59-4.JPG) ![PSπ – Le résultat – photo 6](/images/psp/img60-4.JPG)

---

---

