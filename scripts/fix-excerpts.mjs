import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const E = {
  "artillery-worms-like": "Un jeu d'artillerie au tour par tour façon Worms, pour s'affronter entre potes.",
  "bam-board-v2-0": "La BAM! Board V2.0 : notre carte maison pour câbler boutons et joysticks en USB.",
  "bam-board": "La BAM! Board V3.1 : notre carte de câblage rapide maison, sans soudure.",
  "bartop-minitel-v1": "Un Minitel détourné en borne d'arcade : écran N&B d'origine, Recalbox et Sanwa.",
  "bartop-minitel-v2": "Le Bartop Minitel version 2 : écran 4/3, joystick Sanwa et Recalbox.",
  "bartop-ng": "Notre version XXL de la mini Neo G' officielle avec un écran 8 pouces 4/3 !",
  "boitier-de-protection-pour-game-watch-zelda": "Boitier de protection imprimé en 3D et son stand pour la Game & Watch Zelda.",
  "boitier-pour-game-watch": "Boitier de protection imprimé en 3D et son stand pour les Game & Watch 35th.",
  "copter-strike": "Un shoot d'hélico façon Choplifter pour Gamebuino : sauvez les otages !",
  "creez-votre-multimedia-center-pi3-son-spdif-librelec-et-hyperion": "Le multimedia center complet : Pi 3, son SPDIF, LibreElec et Hyperion.",
  "deal-imprime-piece": "Un de nos projets vous intéresse ? On vous imprime les pièces 3D sur demande.",
  "duck-hunt": "Le classique du pistolet Nintendo réinventé en jeu Gamebuino.",
  "gb-backlight-mod": "Mod rétroéclairage pour Game Boy : redonnez de la lisibilité à l'écran d'origine.",
  "gba-ags-101-mod": "Le fameux mod écran AGS-101 : un Game Boy Advance enfin rétroéclairé.",
  "isolateur-de-boucle-de-masse": "Un isolateur DIY pour éliminer les parasites du son analogique du Pi.",
  "jeutel-la-deuxieme": "Une seconde cocktail Jeutel restaurée, avec un budget plus conséquent.",
  "jeutel-la-premiere": "Notre première restauration de cocktail Jeutel : la borne qui a lancé la passion.",
  "kit-minitel": "Le kit complet pour transformer votre Minitel en borne d'arcade.",
  "kit-outrun": "Le kit de fabrication de la Mini OutRun : PCB maison et pièces pour monter la vôtre.",
  "kowdog": "Un petit jeu web maison pour travailler le code et le fun.",
  "la-big8": "La Big 8 : notre bartop à écran 8 pouces né d'une collaboration avec Frakasss.",
  "la-cocktail": "La restauration complète d'une borne cocktail : électronique, déco et finitions.",
  "la-deuxieme-wdk": "WDK, la deuxième : nouvelle borne pour la soirée arcade.",
  "la-ninja-assault-deluxe": "Une Ninja Assault Deluxe restaurée : rétroprojecteur 50 pouces et gun Namco.",
  "mini-aero": "Hommage à la mythique SEGA Aero City en version mini bartop.",
  "mini-new-astro-city": "La mythique SEGA New Astro City de 1993 miniaturisée en bartop imprimé en 3D.",
  "mini-sega-outrun": "Hommage à la borne SEGA OutRun : spinner, pédales, levier de vitesse et compteurs.",
  "mini-sega-swing": "La Sega Swing revisitée en mini bartop 2 joueurs.",
  "mini-tv-retro": "Une mini TV rétro pleine de surprises : jeux, LEDs et multimédia.",
  "mini-vewlix-v1-0": "Notre première mini Vewlix en version bartop : Pi 3, écran 8 pouces et Sanwa.",
  "mini-vewlix-v2-0": "La mini Vewlix v2.0 : écran 9,7 pouces, mini LCD au fronton et sides lumineuses.",
  "mousquetaires": "Un duel de mousquetaires jouable à deux sur Gamebuino : épée, esquive et panache.",
  "neo-geo-x": "Une Neo Geo X, la console mythique, modernisée avec un Raspberry Pi 3 B+.",
  "new-astro-city": "Restauration d'une vraie New Astro City : écran Toshiba 29 pouces et slot MVS.",
  "nstyl": "Restauration d'une N'Styl, la borne cocktail française d'Automatic.",
  "pc-zotac": "Un mini PC Zotac comme cœur de borne : compact, silencieux et puissant.",
  "pidimmboot-naomi": "Naomi NetBoot : lancez vos jeux Naomi depuis un Raspberry Pi, sans GD-ROM.",
  "pong": "Notre PONG : électronique, impression 3D et code réunis en hommage au premier jeu vidéo.",
  "pony-mark-ii": "La Jaleco Pony Mark II revisitée en mini bartop d'après le modèle original.",
  "prototype": "Un prototype de bartop un peu différent : le laboratoire de nos futurs projets.",
  "psp": "Une PlayStation SCPH-1001 sauvée de la déchetterie et modernisée au Raspberry Pi.",
  "rave-racer": "Restauration d'une Rave Racer : écran Sony Trinitron 76 cm et PCB d'époque.",
  "rene-pierre": "René Pierre : une borne française vintage remise en état de A à Z.",
  "rpi2dmd-framekit-p5": "Une DMD-Clock : horloge évoluée affichant des animations rétro sur panneau P5.",
  "sega-blast-city": "Restauration d'une Sega Blast City : écran Toshiba 29 pouces et tri-sync.",
  "starone": "Mini bartop Star Wars autonome : Raspberry Pi 3, écran tactile 5 pouces et Recalbox.",
  "street-boxer-i": "Street Boxer : notre jeu de boxe pour Gamebuino — crochet, esquive, KO.",
  "street-boxer-ii": "Street Boxer II : la suite de notre jeu de boxe Gamebuino, plus technique.",
  "taito-vewlix-l-a-m-i": "Une Vewlix L a.m.i récupérée en bon état et restaurée : la borne japonaise moderne.",
  "votre-multimedia-center-a-base-dodroid-n2": "Le multimedia center version Odroid N2+ : impression 3D, son SPDIF et Ambilight.",
  "wdk-la-premiere": "WDK, la première : la borne surprise offerte à mon frère.",
  "zombie-escape-meta": "Zombie Escape META : notre beat'em all de zombies pour la console META.",
  "zombie-escape": "Zombie Escape : notre premier beat'em all développé sur Gamebuino.",
};

const dir = 'src/content/posts';
let ok = 0;
const missing = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, '');
  if (!E[slug]) { missing.push(slug); continue; }
  const p = join(dir, f);
  let s = readFileSync(p, 'utf8');
  const esc = E[slug].replace(/"/g, '\\"');
  s = s.replace(/^excerpt:[^\r\n]*(\r?\n[ \t]+[^\r\n]*)*/m, `excerpt: "${esc}"`);
  writeFileSync(p, s);
  ok++;
}
console.log('maj:', ok, '| sans mapping:', missing.join(',') || 'aucun');
