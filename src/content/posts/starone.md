---
title: StarOne
slug: starone
date: 2017-06-21
updated: 2026-12-28
tags:
  - BARTOPS
authors:
  - BudDevil
  - Frakasss
featured: false
feature: /images/starone/mini01-9.JPG
excerpt: "Mini bartop Star Wars autonome : Raspberry Pi 3, écran tactile 5 pouces et Recalbox."
visible: true
license: true
support: true
watermark: true
---
![StarOne](/images/starone/img01-53.JPG)

---

<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary>
<table>
<tr><th>Catégorie</th><th>Composant &amp; Descriptif précis</th><th>Qté</th><th>Rechercher</th></tr>
<tr><td>Système</td><td><img src="/images/bom/raspberry-pi-3b.png" alt="Raspberry Pi 3 B+"><strong>Raspberry Pi 3 modèle B+</strong> — alim et audio soudés directement (PP2/PP5, PP6/PP25/PP26)</td><td>1</td><td><a href="https://www.google.com/search?q=raspberry+pi+3+modele+B%2B" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/radiateurs-pi.png" alt="Kit radiateurs"><strong>Kit de radiateurs</strong> pour Raspberry Pi</td><td>1 lot</td><td><a href="https://www.google.com/search?q=kit+radiateurs+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/microsd-recalbox.png" alt="Carte microSD"><strong>Carte microSD</strong> — Recalbox</td><td>1</td><td><a href="https://www.google.com/search?q=carte+micro+sd+raspberry+pi" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/rallonge-microsd-tf.png" alt="Rallonge microSD"><strong>Rallonge microSD</strong> — lecteur de carte accessible sans démontage</td><td>1</td><td><a href="https://www.google.com/search?q=rallonge+micro+sd+extension" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Système</td><td><img src="/images/bom/ventilateur-40x40x20.png" alt="Ventilateur 40mm"><strong>Ventilateur 40×40×7mm 5V</strong></td><td>1</td><td><a href="https://www.google.com/search?q=ventilateur+40x40x7mm+5v" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/alim-starone-5v5a.png" alt="Alimentation secteur 5V/5A"><strong>Alimentation secteur 5 V / 5 A (connecteur Jack DC 5,5 × 2,1 mm)</strong> — alimentation directe du bartop + recharge simultanée de la batterie</td><td>1</td><td><a href="https://www.google.com/search?q=alimentation+secteur+5v+5a+jack+dc+5.5x2.1" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/powerbank-imuto.png" alt="Power bank iMuto"><strong>Power bank iMuto X6 Pro 30 000mAh</strong> — 2 sorties USB 3,5A/2,5A — démontée : batteries + carte de gestion d'énergie + mini LCD</td><td>1</td><td><a href="https://www.google.com/search?q=power+bank+imuto+x6+pro+30000mah" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Alimentation</td><td><img src="/images/bom/connecteur-dc-5521-femelle.png" alt="Connecteur DC femelle 5,5/2,1"><strong>Connecteur DC femelle 5,5 / 2,1 mm</strong> — prise d'alimentation externe fixée sur la coque inférieure</td><td>1</td><td><a href="https://www.google.com/search?q=connecteur+dc+femelle+5.5x2.1+panel+mount" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/interrupteur-onoffon.png" alt="Interrupteur ON-OFF-ON"><strong>Interrupteur à bascule ON-OFF-ON</strong> — 6 broches DPDT ~21,5×15mm 10A : sélecteur d'alimentation Batterie / Off / Secteur</td><td>1</td><td><a href="https://www.google.com/search?q=interrupteur+bascule+on+off+on+6+broches+dpdt+10a" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Interrupteurs</td><td><img src="/images/bom/interrupteur-kcd11.png" alt="Interrupteur KCD11"><img src="/images/bom/kcd11-schema.png" alt="Schéma interrupteur KCD11"><strong>Interrupteur à bascule KCD11</strong> — SPST 2 broches, ON/OFF, 10×15mm, 3A/250V : active/coupe le circuit de recharge de la batterie depuis le chargeur secteur</td><td>1</td><td><a href="https://www.google.com/search?q=interrupteur+bascule+kcd11+spst+on+off" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Câblage</td><td><img src="/images/bom/fil-20awg.png" alt="Fil 20 AWG"><strong>Fil 20 AWG</strong> + connecteurs Dupont (GPIO) + colliers de serrage</td><td>—</td><td><a href="https://www.google.com/search?q=fil+20+awg+connecteurs+dupont" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/ecran-5-geeekpi.png" alt="Écran GeeekPi 5 pouces"><strong>Écran TFT 5" tactile 800×480</strong> — GeeekPi, alimenté via le câble HDMI — difficile à trouver : dispo <a href="https://52pi.com/products/52pi-5-inch-hdmi-lcd-touch-screen-800-480-tft-display-for-raspberry-pi-4b-3b-3b-2-model-b-pc-free-driver-plug-and-play" target="_blank" rel="noopener">ici</a></td><td>1</td><td><a href="https://www.google.com/search?q=geeekpi+ecran+5+pouces+hdmi+800x480+tactile" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Image</td><td><img src="/images/bom/flat-hdmi-fpv.png" alt="Câble HDMI FPV plat"><strong>Câble HDMI FPV plat</strong> — connecteurs A2 + A1</td><td>1</td><td><a href="https://www.google.com/search?q=cable+hdmi+fpv+plat+a2+a1" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/pam-8403.png" alt="Ampli PAM 8403"><img src="/images/bom/capuchon-potentiometre.png" alt="Capuchon potentiomètre"><strong>Module ampli PAM 8403</strong> + potentiomètre + <strong>capuchon blanc/noir</strong></td><td>1</td><td><a href="https://www.google.com/search?q=module+ampli+pam+8403+potentiometre" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/prise-jack-35.png" alt="Prise jack 3,5 stéréo à écrou"><strong>Prise jack 3,5mm stéréo chassis à écrou</strong> — sortie casque côté droit</td><td>1</td><td><a href="https://www.google.com/search?q=prise+jack+3.5mm+chassis+panel+mount" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Son</td><td><img src="/images/bom/hp-3w-8ohm.png" alt="Mini haut-parleurs 3W 8 ohms"><img src="/images/bom/hp-mini-3w.png" alt="Mini haut-parleur 3W câblé"><strong>2 mini haut-parleurs 3W 8Ω</strong> — 28×31×15mm</td><td>2</td><td><a href="https://www.google.com/search?q=mini+haut+parleur+3w+8+ohm+28x31mm" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/joystick-sanwa-jlf-tp-8y.png" alt="Joystick Sanwa JLF-TP-8Y"><img src="/images/bom/tige-sanwa.png" alt="Tige joystick"><strong>Joystick Sanwa JLF-TP-8Y</strong> « chez SmallCab » + <strong>tige allongée</strong> (à peindre en noir)</td><td>1</td><td><a href="https://www.google.com/search?q=joystick+sanwa+jlf-tp-8y+tige+allongee" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/seimitsu-24-blanc.png" alt="Boutons Seimitsu 24mm blanc"><strong>6 boutons Seimitsu Ø24mm blancs pourtour noir</strong> « chez SmallCab »</td><td>6</td><td><a href="https://www.google.com/search?q=bouton+seimitsu+24mm+blanc+pourtour+noir" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Contrôles</td><td><img src="/images/bom/rafi-boutons.png" alt="Boutons RAFI"><strong>2 boutons RAFI 1.10.107.011/0205</strong> — blancs, placés dans le bezel</td><td>2</td><td><a href="https://www.google.com/search?q=RAFI+1.10.107.011%2F0205+bouton+poussoir+blanc" target="_blank" rel="noopener">Rechercher</a></td></tr>
<tr><td>Visserie</td><td><img src="/images/bom/vis-metal.png" alt="Vis métal"><img src="/images/bom/patins.png" alt="Patins"><strong>Vis métal 2×10mm + 2×6mm</strong> + <strong>patins</strong> + colle forte</td><td>—</td><td><a href="https://www.google.com/search?q=vis+metal+2x10mm+2x6mm+patins" target="_blank" rel="noopener">Rechercher</a></td></tr>
</table>
</details>

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.


Les fichiers .STL, les stickers, etc :

- **`StarOne.3mf`** : profil complet avec l'emplacement sur la coque supérieure pour le mini afficheur LCD (pourcentage de batterie).
- **`StarOne_No_LCD.3mf`** (pièce `Coque Sup No LCD.stl`) : profil sans emplacement LCD sur la coque supérieure (pour montage sans batterie ou avec une batterie externe de remplacement).

<p class="gm-dl"><a class="gm-dl-btn" href="https://makerworld.com/fr/models/3966352-starone#profileId-4624827" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 21 7.5v9l-9 5-9-5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.5"/></svg><span>STARONE SUR MAKERWORLD<small>Fichiers STL · stickers · profils d'impression — cliquez pour télécharger</small></span></a></p>

---

**Présentation du projet :**

L'univers Star Wars est un incontournable. Les films, les séries, les produits dérivés, les jeux vidéo sont légion.
Nous avons été déçus de ne pas voir aboutir le superbe projet StarForcePi _(lui-même inspiré du StarForce, Grandstand de 1984)_ sur Kickstarter.

Du coup, quoi de plus logique que de nous lancer, à notre niveau, dans un nouveau projet de bartop inspiré de ces réalisations?!?

---

**Sommaire :**

1. [Conception & Impression 3D](#chap-1)
   - [Le Design](#design)
   - [Le cahier des charges](#cahier-des-charges)
   - [Conception de la Structure](#structure)
   - [Impression 3D](#impression-3d)
2. [Préparation & Finitions](#chap-2)
   - [Assemblage](#assemblage)
   - [Coque supérieure](#coque-superieure)
   - [Bezel et Ecran](#bezel-ecran)
3. [Électronique, Batterie & Câblage](#chap-3)
   - [Système](#systeme)
   - [Coque inférieure](#coque-inferieure)
   - [Boutons et Joystick](#boutons-joystick)
   - [Alimentation electrique](#alimentation)
   - [Câblage](#cablage)
   - [Support batteries](#support-batteries)
4. [Audio, Tests finaux & Bilan](#chap-4)
   - [Du son!](#son)
   - [Derniers Tests](#derniers-tests)
   - [Bilan](#bilan)
   - [Vidéo!](#video)

---

<h2 id="chap-1">1. Conception &amp; Impression 3D</h2>

<h3 id="design">Le Design</h3>

Les codes de l'Empire sont clairs: pas de fioritures, le design sera sobre et épuré. Deux couleurs représentatives, des formes simples et fonctionnelles, une sensation de robustesse et d'invulnérabilité.

![StarOne – Le Design – photo 1](/images/starone/img02-12.JPG)

---
<h3 id="cahier-des-charges">Le cahier des charges</h3>

**_**Descriptif :**_**
Mini bartop autonome, compact, avec un design proche des Stormtroopers. 

> _Détails techniques:_
> Fonctionne sur Batteries 30 000 mah
> Petit écran 5"
> Lecteur de carte Micro SD
> 6 boutons
>
>

> _Mesures:_
> Longueur: 290 mm
> Largeur: 225mm
> Hauteur: 170 mm
> Poids: 1k600g 
>

---
<h3 id="structure">Conception de la Structure</h3>

Afin d'être certain de ne pas manquer de place, j'ai commencé par simuler en 3D les divers éléments techniques qui doivent prendre place dans le bartop.

Ensuite, à l'aide de photos du StarForce, j'ai modélisé les éléments à imprimer à l'imprimante 3D. Pour optimiser la qualité du rendu final, j'ai limité le nombre de pièces au strict minimum.

![StarOne – Conception de la Structure – photo 1](/images/starone/img03-11.JPG) ![StarOne – Conception de la Structure – photo 2](/images/starone/img04-9.JPG)

---
<h3 id="impression-3d">Impression 3D</h3>

Le fait de réduire le nombre de pièces implique que les différentes parties sont bien plus grandes... Et du coup les impressions sont longues... Très longues :

\- Deux jours pour la coque supérieure
\- Deux jours pour la coque inférieure
\- Une paire d'heures pour toutes les autres pièces...

Mais le rendu final sera à la fois plus solide et beaucoup plus beau!

![StarOne – Impression 3D – photo 1](/images/starone/img05-9.JPG) ![StarOne – Impression 3D – photo 2](/images/starone/img06-9.JPG) ![StarOne – Impression 3D – photo 3](/images/starone/img07-9.JPG)
![StarOne – Impression 3D – photo 4](/images/starone/img08-10.JPG) ![StarOne – Impression 3D – photo 5](/images/starone/img09-10.JPG) ![StarOne – Impression 3D – photo 6](/images/starone/img10-11.JPG)

---
<h2 id="chap-2">2. Préparation &amp; Finitions</h2>

<h3 id="assemblage">Assemblage</h3>

Après l'impression de toutes les pièces, et avant de poursuivre, je veux être certain que tout s'assemble comme prévu : ça ne sert à rien de continuer si tout ne s'emboîte pas parfaitement.
C'est donc parti pour une multitude d'heures de ponçage, de masticage, de vérifications, d'ajustements...

<p><strong>- #Test 01 - Assemblage de toutes les pièces. - #Test 01 - OK</strong></p>

![StarOne – Assemblage – photo 1](/images/starone/img11-10.JPG) ![StarOne – Assemblage – photo 2](/images/starone/img12-11.JPG) ![StarOne – Assemblage – photo 3](/images/starone/img13-11.JPG)
![StarOne – Assemblage – photo 4](/images/starone/img14-10.JPG) ![StarOne – Assemblage – photo 5](/images/starone/img15-10.JPG) ![StarOne – Assemblage – photo 6](/images/starone/img16-10.JPG)
![StarOne – Assemblage – photo 7](/images/starone/img17-10.JPG) ![StarOne – Assemblage – photo 8](/images/starone/img18-10.JPG) ![StarOne – Assemblage – photo 9](/images/starone/img19-9.JPG)

---
<h3 id="coque-superieure">Coque supérieure</h3>

La coque supérieure sera la plus visible et la plus sollicitée par les manipulations. Il est donc important que la finition soit impeccable! Je ne lésine donc pas : je mastique et je ponce pour faire disparaître les traces de l'impression , je peins, je vernis.

Pas moins de 15 couches de blanc satiné et 5 couches de vernis pour que j'estime le rendu parfait. Oui, je suis perfectionniste...

![StarOne – Coque supérieure – photo 1](/images/starone/img20-10.JPG) ![StarOne – Coque supérieure – photo 2](/images/starone/img21-9.JPG) ![StarOne – Coque supérieure – photo 3](/images/starone/img22-9.JPG)

---
<h3 id="bezel-ecran">Bezel et Ecran</h3>

Le Bezel est imprimé en deux parties : la partie visible en façade, et une seconde partie qui permettra de maintenir l'écran.

Je clipse tout de suite le câble `HDMI` dans l'écran : il faut absolument effectuer cette étape avant de fixer le Bezel à la coque supérieure.
Ces deux éléments s'emboîtent au dixième de millimètre près et seront fixés à la colle forte un peu plus tard.

![StarOne – Bezel et Ecran – photo 1](/images/starone/img23-8.JPG) ![StarOne – Bezel et Ecran – photo 2](/images/starone/img24-9.JPG) ![StarOne – Bezel et Ecran – photo 3](/images/starone/img25-9.JPG)
![StarOne – Bezel et Ecran – photo 4](/images/starone/img26-7.JPG) ![StarOne – Bezel et Ecran – photo 5](/images/starone/img27-7.JPG) ![StarOne – Bezel et Ecran – photo 6](/images/starone/img28-7.JPG)
![StarOne – Bezel et Ecran – photo 7](/images/starone/img29-7.JPG) ![StarOne – Bezel et Ecran – photo 8](/images/starone/img30-8.JPG)

---
<h2 id="chap-3">3. Électronique, Batterie &amp; Câblage</h2>

<h3 id="systeme">Système</h3>

Ça sera encore une fois un **Raspberry Pi 3 modèle B** qui sera la base du bartop. Je décide de tout souder sur ce dernier (contrairement à d'autres projets pour lesquels j'avais fait le choix d'utiliser des connecteurs).

Les fils rouge et noir soudés sur `PP2` et `PP5` alimenteront le PI.
Pour gérer l'audio, 3 soudures de 3 fils supplémentaires sur `PP6` (ground), `PP26` et `PP25` seront nécessaires.

| Point de test | Fonction | Destination / Câblage | Précaution |
| --- | --- | --- | --- |
| **PP2** | Alimentation **+5 V** | Fil **rouge** vers sortie +5 V du sélecteur DPDT | ⚠️ PP2 est en amont du polyfuse (PP7 est en aval) : ce câblage contourne la protection. Recommandé : installer un fusible en ligne. |
| **PP5** | Masse (**GND**) | Fil **noir** vers sortie GND du sélecteur DPDT | Soudure courte pour éviter tout court-circuit. |
| **PP6** | Masse Audio (**GND**) | Vers broche **GND** du socle jack 3,5 mm côté droit (puis PAM8403) | Masse commune au signal audio. |
| **PP25** | Audio **Canal Gauche (L)** | Vers entrée **L** du socle jack 3,5 mm côté droit | Signal analogique stéréo. |
| **PP26** | Audio **Canal Droit (R)** | Vers entrée **R** du socle jack 3,5 mm côté droit | Signal analogique stéréo. |

*NB : la tige du joystick **Sanwa** est allongée (et peinte en noir) pour compenser l'épaisseur de la coque imprimée.*

A l'autre extrémité de ces 3 fils se trouve l'ampli **PAM8403**. Sur ce dernier, je soude l'alimentation (le + et le -) ainsi que les 4 sorties qui seront reliées aux haut-parleurs. L'ampli **PAM8403** et le ventilateur 40×40×7mm 5V sont tous deux alimentés par la sortie du sélecteur DPDT (secteur ou batterie).

![StarOne – Système – photo 1](/images/starone/img31-8.JPG) ![StarOne – Système – photo 2](/images/starone/img32-8.JPG) ![StarOne – Système – photo 3](/images/starone/img33-7.JPG)
![StarOne – Système – photo 4](/images/starone/img34-8.JPG) ![StarOne – Système – photo 5](/images/starone/img35-6.JPG) ![StarOne – Système – photo 6](/images/starone/img36-7.JPG)

---
<h3 id="coque-inferieure">Coque inférieure</h3>

La coque inférieure sert de support aux éléments suivants:

\- Le Raspberry Pi 3 modèle B et l'ampli **PAM8403** que je viens de souder
\- La rallonge microSD
\- La prise casque
\- L'interrupteur KCD11 (pour activer/couper la recharge de la batterie)
\- L'interrupteur 3 positions (pour choisir le type d'alimentation du StarOne \[Batterie -- Off -- Secteur\])
\- Le connecteur DC femelle 5,5 / 2,1 mm (prise d'alimentation externe)

Tout se place comme je l'ai prévu.

<p><strong>- #Test 02 - Test sur secteur : je branche l'écran qui ne nécessite pas d'alimentation particulière (tout passe par le câble HDMI) et j'allume le tout. - #Test 02 - OK</strong></p>

![StarOne – Coque inférieure – photo 1](/images/starone/img37-7.JPG) ![StarOne – Coque inférieure – photo 2](/images/starone/img38-5.JPG) ![StarOne – Coque inférieure – photo 3](/images/starone/img39-5.JPG)
![StarOne – Coque inférieure – photo 4](/images/starone/img40-5.JPG) ![StarOne – Coque inférieure – photo 5](/images/starone/img41-5.JPG) ![StarOne – Coque inférieure – photo 6](/images/starone/img42-6.JPG)
![StarOne – Coque inférieure – photo 7](/images/starone/img43-6.JPG) ![StarOne – Coque inférieure – photo 8](/images/starone/img44-6.JPG) ![StarOne – Coque inférieure – photo 9](/images/starone/img45-6.JPG)

![StarOne – Coque inférieure – photo 10](/images/starone/img46-6.JPG)

---
<h3 id="boutons-joystick">Boutons et Joystick</h3>

Dans mon design, deux boutons RAFI sont placés dans le Bezel. Je soude 2 fils sur chacun d'entre eux avant de les fixer définitivement.

Je procède au collage du Bezel dans la coque supérieure.

Je mets en place boutons et Joystick.

![StarOne – Boutons et Joystick – photo 1](/images/starone/img47-6.JPG)

---
<h3 id="alimentation">Alimentation électrique</h3>

J'ai choisi la power bank IMUTO 30 000 mAh car elle possède deux ports USB : un de 3,5A et un de 2,5A. C'est parfait pour alimenter le PI, l'écran, le ventilateur et l'ampli.

Pour recharger ou pour jouer sur secteur, j'utilise une **alimentation secteur 5 V / 5 A (connecteur Jack DC 5,5 × 2,1 mm)** qui permet à la fois d'alimenter directement le bartop et de recharger la batterie simultanément grâce à sa capacité de 5 A. Le branchement s'effectue sur la prise châssis DC femelle fixée sur la coque inférieure.

Le câblage des alimentations repose sur deux interrupteurs pour gérer les différents scénarios d'utilisation :

- **Jeu nomade (sélecteur DPDT sur Batterie, KCD11 sur OFF)** : le bartop puise son énergie uniquement sur la batterie iMuto.
- **Jeu sur secteur seul (sélecteur DPDT sur Secteur, KCD11 sur OFF)** : le bartop est alimenté directement par l'alimentation 5 V / 5 A sans solliciter ni recharger la batterie.
- **Jeu sur secteur + recharge simultanée (sélecteur DPDT sur Secteur, KCD11 sur ON)** : grâce à sa capacité de 5 A, l'alimentation secteur alimente le bartop en fonctionnement tout en rechargeant la batterie iMuto en même temps.

La position centrale OFF du sélecteur DPDT garantit une isolation de sécurité : les sorties 5 V de la batterie et de l'alimentation secteur ne sont jamais reliées ensemble en parallèle.

> **Mise à jour — Disponibilité de la power bank iMuto X6 Pro :**
> La batterie externe **iMuto X6 Pro 30 000 mAh** utilisée lors de la fabrication n'est plus commercialisée. Deux options s'offrent à vous pour monter le StarOne aujourd'hui :
>
> 1. **Fonctionnement sur secteur uniquement (sans batterie)** : utilisez le profil **`StarOne_No_LCD.3mf`** (`Coque Sup No LCD.stl`) et remplacez l'interrupteur sélecteur 3 positions (DPDT Batterie/Off/Secteur) par un **interrupteur à bascule ON/OFF de mêmes dimensions (21,5 × 15 mm)**. Le KCD11 devient alors inutile. Le bartop fonctionne exclusivement avec l'alimentation secteur 5 V / 5 A (connecteur Jack DC 5,5 × 2,1 mm) et le nouvel interrupteur coupe le +5 V entre le jack DC et le Pi, l'ampli et le ventilateur.
> 2. **Utiliser une autre power bank 30 000 mAh (sans déporter l'afficheur LCD)** : choisissez un modèle capable de fournir au moins **`5 V` / 3 A** (par exemple en 22,5 W ou plus) qui gère la charge et la décharge simultanées pour jouer en rechargeant, et imprimez directement le profil **`StarOne_No_LCD.3mf`** (`Coque Sup No LCD.stl`) qui supprime proprement l'emplacement du mini afficheur sur la coque supérieure.

> **⚠ Attention : le démontage d'une batterie externe (accus Li-ion) comporte des risques de court-circuit et d'incendie — manipulez les cellules avec une extrême prudence sans jamais percer ni court-circuiter les pôles. Isolez chaque fil dessoudé (scotch isolant ou gaine thermorétractable) avant de poursuivre.**

Je me lance encore une fois dans la dangereuse étape du démontage de celle-ci pour en récupérer les batteries, la carte de gestion d'énergie et le mini LCD.
Je soude les différents fils sur la carte et sur le mini LCD puis je place ce dernier à sa place sur la coque supérieure.

<p><strong>- #Test 03 - Vérification du bon fonctionnement du DIGIT. Je rebranche les batteries et le DIGIT, et je contrôle que l'écran avec le pourcentage de charge s'allume comme prévu. - #Test 03 - OK</strong></p>

<p><strong>- #Test 04 - Vérification du bon fonctionnement des batteries. Je connecte mon téléphone pour vérifier que la charge s'y fait correctement. - #Test 04 - OK</strong></p>

Les tests étant concluants, je fixe la carte de gestion d'énergie sur la coque inférieure.

![StarOne – Alimentation electrique – photo 1](/images/starone/img48-5.JPG) ![StarOne – Alimentation electrique – photo 2](/images/starone/img49-5.JPG) ![StarOne – Alimentation electrique – photo 3](/images/starone/img50-5.JPG)
![StarOne – Alimentation electrique – photo 4](/images/starone/img51-5.JPG) ![StarOne – Alimentation electrique – photo 5](/images/starone/img52-4.JPG) ![StarOne – Alimentation electrique – photo 6](/images/starone/img53-4.JPG)
![StarOne – Alimentation electrique – photo 7](/images/starone/img54-3.JPG) ![StarOne – Alimentation electrique – photo 8](/images/starone/img55-4.JPG) ![StarOne – Alimentation electrique – photo 9](/images/starone/img56-4.JPG)

---
<h3 id="cablage">Câblage</h3>

Je relie l'interrupteur 3 positions à 2 ports USB de la carte de gestion de l'énergie.

**Interrupteur 3 positions ON-OFF-ON (DPDT 6 broches) :** il permet d'isoler complètement les deux sources d'alimentation (position centrale OFF) afin que le `5V` du chargeur secteur et le `5V` de la batterie ne soient jamais reliés ensemble en parallèle.

Après ça je câble les boutons avec des connecteurs DUPONT qui iront se loger sur les ports `GPIO` du RaspberryPI3 suivant le schéma de câblage dispo sur le site Recalbox.
Et pour avoir un câblage impeccable, je fixe les fils entre eux à l'aide de collier de serrage. La perfection réside dans les détails!

![StarOne – Schéma électrique complet (Batterie / Secteur)](/images/starone/schema-electrique-batterie-secteur.jpg)

Le schéma électrique ci-dessus montre la double liaison de l'alimentation secteur 5 V / 5 A : elle alimente le bartop via le sélecteur DPDT et peut recharger la batterie iMuto indépendamment ou simultanément via l'interrupteur KCD11 (selon la position de ce dernier).

L'ampli **PAM8403** et le ventilateur 40×40×7mm 5V sont tous deux alimentés par la sortie du sélecteur DPDT (secteur ou batterie).

**Câblage audio avec prise jack 3,5 mm :**

Le signal audio issu du Raspberry Pi (`PP6`, `PP25`, `PP26`) passe par le **socle jack 3,5 mm femelle** installé sur le côté droit près de l'ampli **PAM8403**.

| Contrôle StarOne | Fonction Recalbox | Broche physique (Pin) | Numéro BCM (GPIO) |
| --- | --- | --- | --- |
| **Joystick Haut** | Up | **Pin 7** | GPIO 4 |
| **Joystick Bas** | Down | **Pin 11** | GPIO 17 |
| **Joystick Gauche** | Left | **Pin 13** | GPIO 27 |
| **Joystick Droite** | Right | **Pin 15** | GPIO 22 |
| **Bouton 1** | B | **Pin 18** | GPIO 24 |
| **Bouton 2** | A | **Pin 22** | GPIO 25 |
| **Bouton 3** | Y | **Pin 12** | GPIO 18 |
| **Bouton 4** | X | **Pin 10** | GPIO 15 |
| **Bouton 5** | L1 | **Pin 8** | GPIO 14 |
| **Bouton 6** | R1 | **Pin 16** | GPIO 23 |
| **Bouton RAFI 1** | **START** | **Pin 19** | GPIO 10 |
| **Bouton RAFI 2** | **SELECT / COIN** | **Pin 21** | GPIO 9 |
| **Masse commune** | **GND** | **Pin 6** (ou autre GND) | GND |

*(Note : Penser à activer le pilote GPIO dans `recalbox.conf` via `controllers.gpio.enabled=1`.)*

<h4>Logiciel</h4>

Le bartop fonctionne avec **Recalbox 4.0.x** (version stable de l'époque).

- **Carte microSD** : 8 Go ou plus conseillés.
- **GPIO** : activer `controllers.gpio.enabled=1` dans `recalbox.conf`.
- **Résolution écran** : si l'image n'est pas à la bonne résolution, modifier `config.txt` :
  ```
  hdmi_group=2
  hdmi_mode=87
  hdmi_cvt=800 480 60 6 0 0 0
  ```

![StarOne – Câblage – photo 1](/images/starone/img57-4.JPG) ![StarOne – Câblage – photo 2](/images/starone/img58-3.JPG) ![StarOne – Câblage – photo 3](/images/starone/img59-3.JPG)
![StarOne – Câblage – photo 4](/images/starone/img60-3.JPG) ![StarOne – Câblage – photo 5](/images/starone/img61-3.JPG) ![StarOne – Câblage – photo 6](/images/starone/img62-3.JPG)
![StarOne – Câblage – photo 7](/images/starone/img63-3.JPG) ![StarOne – Câblage – photo 8](/images/starone/img64-3.JPG) ![StarOne – Câblage – photo 9](/images/starone/img65-3.JPG)

![StarOne – Câblage – photo 10](/images/starone/img66-3.JPG) ![StarOne – Câblage – photo 11](/images/starone/img67-2.JPG) ![StarOne – Câblage – photo 12](/images/starone/img68-2.JPG)
![StarOne – Câblage – photo 13](/images/starone/img69-2.JPG) ![StarOne – Câblage – photo 14](/images/starone/img70-2.JPG) ![StarOne – Câblage – photo 15](/images/starone/img71-2.JPG)
![StarOne – Câblage – photo 16](/images/starone/img72-2.JPG) ![StarOne – Câblage – photo 17](/images/starone/img73-2.JPG)

---
<h3 id="support-batteries">Support batteries</h3>

Il faut maintenant que je fasse rentrer les batteries. Mon support imprimé, je le visse sur la coque inférieure, au-dessus du RaspberryPI3, à l'aide de vis 6x2.
Je passe les fils des accus dans le trou que j'ai prévu à cet effet, et je les fais rejoindre la carte de gestion d'énergie.

Une fois les batteries en place, je referme le boitier pour les maintenir bien en place.

![StarOne – Support batteries – photo 1](/images/starone/img74-2.JPG) ![StarOne – Support batteries – photo 2](/images/starone/img75-2.JPG)
![StarOne – Support batteries – photo 3](/images/starone/img76-2.JPG) ![StarOne – Support batteries – photo 4](/images/starone/img77-2.JPG)

---
<h2 id="chap-4">4. Audio, Tests finaux &amp; Bilan</h2>

<h3 id="son">Du son!</h3>

J'ai prévu deux supports pour rehausser les haut-parleurs pour qu'ils soient bien en face des sorties prévues sur la coque supérieure.
Une fois ces supports fixés sur le capot du compartiment batteries, il suffit d'emboîter les haut-parleurs à leur place.

![StarOne – Du son! – photo 1](/images/starone/img78-2.JPG) ![StarOne – Du son! – photo 2](/images/starone/img79-1.JPG) ![StarOne – Du son! – photo 3](/images/starone/img80-1.JPG)

---
<h3 id="derniers-tests">Derniers Tests</h3>

<p><strong>- #Test 05 - Test global avant de refermer le StarOne. Tout tourne comme prévu, on va pouvoir refermer ! - #Test 05 - OK</strong></p>

Je fixe enfin la coque supérieure et la coque inférieure à l'aide de vis 10x2. Pour un plus grand confort, je mets aussi des patins transparents en dessous (ça évitera que le bartop s'en aille lors de parties un peu mouvementées).

Le StarOne est prêt!

![StarOne – Derniers Tests – photo 1](/images/starone/img81-1.JPG)

---
<h3 id="bilan">Bilan</h3>

Le StarOne est un projet réalisé en coop' avec Frakasss. Nous sommes très contents du rendu final. L'écran est petit, mais bien proportionné à la taille globale du bartop.

Sa taille et son autonomie de 8h en font un bartop transportable partout! Le panel est assez grand pour assurer une bonne jouabilité.

Nous allons maintenant présenter le résultat de notre travail à Dark Vador... Espérons qu'il soit clément... Que la Force soit avec nous!

![StarOne – Bilan – photo 1](/images/starone/img82-1.JPG) ![StarOne – Bilan – photo 2](/images/starone/img83-1.JPG) ![StarOne – Bilan – photo 3](/images/starone/img84-1.JPG)
![StarOne – Bilan – photo 4](/images/starone/img85-1.JPG) ![StarOne – Bilan – photo 5](/images/starone/img86-1.JPG) ![StarOne – Bilan – photo 6](/images/starone/img87-1.JPG)
![StarOne – Bilan – photo 7](/images/starone/img88-1.JPG) ![StarOne – Bilan – photo 8](/images/starone/img89-1.JPG)

---
<h3 id="video">Vidéo!</h3>

<figure class="gm-embed"><iframe width="560" height="315" src="https://www.youtube.com/embed/kp9E6sOM90w" frameborder="0" allowfullscreen=""></iframe></figure>

---

