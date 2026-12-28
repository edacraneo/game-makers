---
title: Kit Minitel !
slug: kit-minitel
date: 2017-01-28
updated: 2026-12-28
tags:
  - BARTOPS
authors:
  - BudDevil
feature: /images/kit-minitel/img01-2.PNG
excerpt: Le kit complet pour transformer votre Minitel en borne d'arcade.
featured: false
license: true
watermark: true
support: true
visible: true
---

Nous avons conçu un ensemble complet de pièces modulaires imprimables en 3D pour transformer un Minitel 1B (La Radiotechnique) en bartop arcade, sans avoir à bricoler des fixations internes hasardeuses. Chaque pièce possède un rôle précis et plusieurs variantes (alimentation, connectique arrière, panel) selon votre configuration.

Les fichiers .STL de tous ces modules :

<p class="gm-dl"><a class="gm-dl-btn" href="https://makerworld.com/fr/models/3944716-minitel-arcade" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 21 7.5v9l-9 5-9-5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.5"/></svg><span>KIT MINITEL SUR MAKERWORLD<small>Fichiers STL · profils d'impression — cliquez pour télécharger</small></span></a></p>

Pour concevoir un Bartop Minitel secteur sur mesure, sélectionnez les options voulues dans le profil `Bartop_Minitel_Secteur_Options` sur MakerWorld.

Pour voir l'assemblage complet étape par étape, consultez également nos tutoriels dédiés : [Bartop Minitel (v2) →](/projets/bartop-minitel-v2/) et [Bartop Minitel (v1) →](/projets/bartop-minitel-v1/).

Pour voir l'assemblage complet étape par étape, consultez également nos tutoriels dédiés : [Bartop Minitel (v2) →](/projets/bartop-minitel-v2/) et [Bartop Minitel (v1) →](/projets/bartop-minitel-v1/).

## Pré-requis

- **Avoir un Minitel type La Radiotechnique** — *pas évident à trouver, et à des prix parfois exorbitants…*
- **Être un peu bricoleur** — *les pièces imprimées en 3D (FDM) ne sont pas parfaitement lisses. Il faudra donc les poncer afin d'obtenir une finition parfaite.*
- **Être patient** — *vous vous lancez dans un projet qui n'est pas « plug and play ». Nous donnons des conseils et répondons à toutes vos questions pour limiter les difficultés liées à certaines étapes délicates.*

***

**Sommaire :**

1. [Châssis interne & Supports électroniques](#chap-1)
   - [Support principal (Raspberry Pi & Carte vidéo)](#support-principal)
   - [MODULE 1 : Sous-support gauche (Alimentation ou Universel)](#module-1)
   - [MODULE 2 : Sous-support droit (Alimentation, Splitter ou Universel)](#module-2)
   - [Support des haut-parleurs](#support-hp)
2. [Écran & Bezel](#chap-2)
   - [Le Bezel (cadre d'écran)](#bezel)
3. [Le Panel de contrôle (3 variantes)](#chap-3)
   - [Choix du Panel](#panel)
4. [Plaque arrière & Connectique (9 variantes)](#chap-4)
   - [Choix de la plaque arrière](#plaque-arriere)
5. [Pièces diverses & Finitions](#chap-5)
   - [Accessoires de montage et d'habillage](#divers)

***

<h2 id="chap-1">1. Châssis interne &amp; Supports électroniques</h2>

<h3 id="support-principal">Support principal (Raspberry Pi &amp; Carte vidéo)</h3>

**Fichier : `MODULE_SUPPORT.stl`**

Ce support vous permettra de fixer divers éléments :
- Le **Raspberry Pi**
- La **carte vidéo** de l'écran LCD
- Le MODULE 1 *(à choisir parmi les variantes ci-dessous)*
- Le MODULE 2 *(à choisir parmi les variantes ci-dessous)*

> **À noter :** ce projet a été réalisé et testé avec un Raspberry Pi 2 ou 3 — les versions supérieures (Pi 4, Pi 5…) n'ont pas été testées.

![Kit Minitel !](/images/kit-minitel/img02-2.png)

***

<h3 id="module-1">MODULE 1 : Sous-support gauche (Alimentation ou Universel)</h3>

Fixé sous le support **Raspberry Pi** (côté gauche), deux variantes à imprimer selon votre configuration :

- **Variante Alimentation — `MODULE1_ALIM.stl`** : permet de visser directement une alimentation **Mean Well** **RS-25-5** (celle utilisée dans notre [Bartop Minitel v2](/projets/bartop-minitel-v2/#alim)).
- **Variante Universelle — `MODULE1_UNIV.stl`** : permet de fixer ce que vous voulez à l'aide de colliers de serrage (splitter `HDMI` différent, alim plus grande, …).

![Kit Minitel ! – MODULE 1 : Sous-support gauche (Alimentation ou Universel) – photo 1](/images/kit-minitel/img03-1_1.png) ![Kit Minitel ! – MODULE 1 : Sous-support gauche (Alimentation ou Universel) – photo 2](/images/kit-minitel/img04-1.png)

***

<h3 id="module-2">MODULE 2 : Sous-support droit (Alimentation, Splitter ou Universel)</h3>

Fixé sous le support de la **carte vidéo** (côté droit), trois variantes à imprimer selon votre configuration :

- **Variante Alimentation — `MODULE2_ALIM.stl`** : permet de visser directement une alimentation **Mean Well** **RS-25-5** (celle utilisée dans notre [Bartop Minitel v2](/projets/bartop-minitel-v2/#alim)).
- **Variante Splitter — `MODULE2_SPLITTER.stl`** : permet de fixer le splitter `HDMI`.
- **Variante Universelle — `MODULE2_UNIV.stl`** : permet de fixer ce que vous voulez à l'aide de colliers de serrage (splitter `HDMI` différent, alim plus grande, …).

![Kit Minitel ! – MODULE 2 : Sous-support droit (Alimentation, Splitter ou Universel) – photo 1](/images/kit-minitel/img05_1.png) ![Kit Minitel ! – MODULE 2 : Sous-support droit (Alimentation, Splitter ou Universel) – photo 2](/images/kit-minitel/img06_1.png) ![Kit Minitel ! – MODULE 2 : Sous-support droit (Alimentation, Splitter ou Universel) – photo 3](/images/kit-minitel/img07_1.png)

***

<h3 id="support-hp">Support des haut-parleurs</h3>

**Fichier : `MODULE_SPEAKER.stl`**

Ce module sert de support aux haut-parleurs.
*Une aération est prévue pour optimiser le refroidissement du système.*

![Kit Minitel ! – Support des haut-parleurs – photo 1](/images/kit-minitel/img08.png)

***

<h2 id="chap-2">2. Écran &amp; Bezel</h2>

<h3 id="bezel">Le Bezel (cadre d'écran)</h3>

**Fichier : `BEZEL.stl`**

Ce module permet de fixer l'écran plat tout en respectant parfaitement l'aspect bombé d'origine du Minitel.
*Cette pièce a été conceptualisée par [**Glook**](https://forum.recalbox.com/user/glook).*

![Kit Minitel ! – Le Bezel (cadre d'écran) – photo 1](/images/kit-minitel/img09_1.png)

***

<h2 id="chap-3">3. Le Panel de contrôle (3 variantes)</h2>

<h3 id="panel">Choix du Panel</h3>

Trois variantes de panel à imprimer selon votre configuration :

- **Panel Standard — `PANEL_STD.stl`** :
  - 1 emplacement joystick
  - 6 trous ø 30 mm (disposition standard)
- **Panel LS — `PANEL_LS.stl`** :
  - 1 emplacement joystick
  - 6 trous ø 30 mm, *disposition resserrée type Sega/Astro*
- **Panel 8 boutons — `PANEL_8BT.stl`** :
  - 1 emplacement joystick
  - 6 trous ø 30 mm
  - 2 trous ø 16 mm pour les boutons « start » et « select »

![Kit Minitel ! – Choix du Panel – photo 1](/images/kit-minitel/img10_1.png) ![Kit Minitel ! – Choix du Panel – photo 2](/images/kit-minitel/img11_1.png) ![Kit Minitel ! – Choix du Panel – photo 3](/images/kit-minitel/img12.png)

***

<h2 id="chap-4">4. Plaque arrière &amp; Connectique (9 variantes)</h2>

<h3 id="plaque-arriere">Choix de la plaque arrière</h3>

Neuf variantes de plaque arrière à imprimer selon la connectique souhaitée. **Toutes les plaques intègrent d'origine les découpes pour l'embase secteur C14 et la rallonge microSD.**

- `PLAQUE_NAKED.stl` — aucune connectique
- `PLAQUE_SGLUSBx1.stl` — 1 emplacement port USB simple
- `PLAQUE_SGLUSBx2.stl` — 2 emplacements port USB simple
- `PLAQUE_SGLUSBx1_NTRK.stl` — 1 emplacement port USB simple + 1 emplacement Neutrik
- `PLAQUE_SGLUSBx4_NTRK.stl` — 4 emplacements port USB simple + 1 emplacement Neutrik
- `PLAQUE_DBLUSBx1.stl` — 1 emplacement port USB double
- `PLAQUE_DBLUSBx1_NTRK.stl` — 1 emplacement port USB double + 1 emplacement Neutrik
- `PLAQUE_DBLUSBx2.stl` — 2 emplacements port USB double
- `PLAQUE_DBLUSBx2_NTRK.stl` — 2 emplacements port USB double + 1 emplacement Neutrik

![Kit Minitel ! – Choix de la plaque arrière – photo 1](/images/kit-minitel/img13_1.png) ![Kit Minitel ! – Choix de la plaque arrière – photo 2](/images/kit-minitel/img14.png) ![Kit Minitel ! – Choix de la plaque arrière – photo 3](/images/kit-minitel/img15_1.png)
![Kit Minitel ! – Choix de la plaque arrière – photo 4](/images/kit-minitel/img16_1.png) ![Kit Minitel ! – Choix de la plaque arrière – photo 5](/images/kit-minitel/img17.png) ![Kit Minitel ! – Choix de la plaque arrière – photo 6](/images/kit-minitel/img18_1.png)
![Kit Minitel ! – Choix de la plaque arrière – photo 7](/images/kit-minitel/img19.png) ![Kit Minitel ! – Choix de la plaque arrière – photo 8](/images/kit-minitel/img20.png) ![Kit Minitel ! – Choix de la plaque arrière – photo 9](/images/kit-minitel/img21.png)

***

<h2 id="chap-5">5. Pièces diverses &amp; Finitions</h2>

<h3 id="divers">Accessoires de montage et d'habillage</h3>

- **`DIVERS_CLIPS.stl` (×8)** — clips permettant de fixer l'écran LCD sur le Bezel
- **`DIVERS_TELECMD_GABARIT.stl`** — gabarit pour percer la coque au bon endroit
- **`DIVERS_TELECMD_SUPPORT.stl`** — support pour maintenir la télécommande de l'écran en place
- **`DIVERS_WHEEL.stl`** — molette audio pour remplacer la wheel d'origine
- **`DIVERS_CACHE.stl`** — cache pour colmater le trou sous le Minitel (entre les grilles, à l'avant)

![Kit Minitel ! – Accessoires de montage et d'habillage – photo 1](/images/kit-minitel/img22.png) ![Kit Minitel ! – Accessoires de montage et d'habillage – photo 2](/images/kit-minitel/img23.png) ![Kit Minitel ! – Accessoires de montage et d'habillage – photo 3](/images/kit-minitel/img24.png)
![Kit Minitel ! – Accessoires de montage et d'habillage – photo 4](/images/kit-minitel/img25.png) ![Kit Minitel ! – Accessoires de montage et d'habillage – photo 5](/images/kit-minitel/img26.png)
