# Game Makers — nouveau site statique

Site Astro + Tailwind CSS v4 migré depuis l'ancienne install Ghost (`../content`).
Contenu éditable via le CMS (Sveltia) sur `/admin`.

## Commandes

- `npm run compile-cms` — compile `src/content/**/*.md` (Markdown + frontmatter YAML) vers `src/data/site.json`. À relancer après toute édition manuelle des `.md` (le CMS et la CI le font automatiquement).
- `npm run dev` — serveur de dev Astro (port 4321)
- `npm run build` — build statique dans `dist/` puis applique le filigrane `game-makers.fr` sur les images (`scripts/watermark.mjs` : jpg/png/webp ≥300px, bas-droite 28% ; optimise aussi : max 1600px, JPEG q82, PNG palette ; exclut `bom/`, GIF, logos, et les articles avec **`watermark: false`** — les images partagées y sont remplacées par des copies intactes sous `/images-nw/`)
- `npm run preview` — sert `dist/` en local

## Structure

- `src/content/posts/*.md`, `src/content/pages/*.md` — sources du contenu (frontmatter YAML + corps **Markdown** ; les blocs HTML bruts — embeds YouTube `gm-embed`, cartes partenaires — passent tels quels).
- `src/data/site.json` — contenu compilé. **Généré, ne pas éditer à la main.**
- `public/images/<slug-article>/` — photos d'un article (le CMS y envoie les uploads via `media_folder: public/images/{{slug}}`) ; `_commun/` = photos partagées entre articles, `_archive/` = orphelines conservées, `bom/` = vignettes BOM (pas de filigrane).
- `src/pages/projets/[slug].astro` — articles
- `src/pages/projets/index.astro` — galerie avec filtres `?tag=` (client-side)
- `src/pages/a-propos|contact|partenaires|montage-global-borne-outrun.astro` — pages
- `src/pages/admin/index.html` — charge Sveltia CMS (`config` : `public/admin/config.yml`, backend GitHub `edacraneo/game-makers`, OAuth `https://gm-cms-auth.edacraneo.workers.dev`)
- `scripts/compile-cms.mjs` — `.md` → `site.json`. Rend les corps Markdown en HTML via `marked` (images seules → `gm-figure`, images consécutives → `gm-gallery`, corps commençant par `<` passés tels quels).
- `scripts/html-to-md.mjs` — script one-shot ayant converti les corps Ghost HTML → Markdown (conservé pour référence).
- `worker/` — worker Cloudflare d'auth OAuth GitHub pour le CMS.
- Rollback pré-refactor Markdown : tag git `pre-markdown`.

## Conventions contenu

- Frontmatter `.md` : `---` seul sur sa ligne, corps Markdown après le 2e `---`.
- Ligne séparatrice : `---` sur une ligne vide. Image seule = figure, images consécutives sur la même ligne = rangée de galerie.
- La 1re image du corps identique à l'image à la une (`feature`) est dédupliquée à l'affichage (`EntryArticle.astro`) — `miniNN`/`imgNN` et suffixes `-N` Ghost reconnus comme même photo.
- Fichiers sans `visible: false` sont publiés ; `featured: true` épingle sur l'accueil.
- `license: true` affiche le bandeau licence CC BY-NC-ND en haut de l'article ; `watermark: false` exclut ses images du filigrane ; `support: true` affiche l'encart don « Liste de matériel Amazon » en bas d'article (cases dans le CMS, valeurs par défaut `true`). L'encart don est aussi permanent sur la page À propos (`forceSupport`).

## BOM (listes de matériel)

- Les `.docx` de `../documents/` servent à reconstruire la liste de matériel de chaque article correspondant, un par un, **uniquement après validation explicite de l'utilisateur**.
- Format : `<details class="gm-bom"><summary>📋 Voir la liste détaillée du matériel (BOM)</summary><table>` — 4 colonnes : Catégorie | Composant & Descriptif précis | Qté | Rechercher (lien de recherche Google pré-rempli, jamais de lien marchand).
- Photos de composants : `public/images/bom/`, référencées par `<img src="/images/bom/xxx.png">` dans la cellule du composant (vignette 52px, zoomable). **Réutiliser systématiquement une photo existante quand le même composant apparaît dans un autre article.**

## Environnement

Node.js n'est pas dans le PATH par défaut sous Git Bash : `export PATH="/c/Program Files/nodejs:$PATH"`.
