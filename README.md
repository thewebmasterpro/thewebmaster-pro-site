# thewebmaster.pro

Site vitrine de **The Webmaster** (Bruxelles), construit avec [Astro](https://astro.build), Tailwind CSS 4 et daisyUI 5. Thème sombre « Échiquier » (noir, or, ivoire).

## Démarrer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # site statique dans dist/
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Téléphone, e-mail, lien de prise de RDV, réseaux sociaux | `src/data/site.ts` |
| Couleurs du thème daisyUI | `src/styles/global.css` |
| Services | `src/components/Services.astro` |
| First & Last Miles | `src/components/Miles.astro` |
| Formations DIT | `src/components/Dit.astro` |
| FAQ | `src/components/Faq.astro` |

## Ajouter une démo au portfolio

Créez un fichier Markdown dans `src/content/demos/`, par exemple `ma-demo.md` :

```md
---
title: "Nom de la démo"
summary: "Une phrase qui résume la démo."
category: "Site vitrine"   # Site vitrine | E-commerce | Application sur-mesure | SEO | SEA | Réseaux sociaux
stack: ["WordPress", "WooCommerce"]
piece: "tour"              # roi | dame | tour | fou | cavalier | pion (vignette si pas d'image)
cover: "/demos/ma-demo.jpg" # optionnel, image placée dans public/demos/
demoUrl: "https://demo.exemple.be" # optionnel
order: 50                  # ordre d'affichage
draft: false               # true pour masquer
---

Le texte de la page de la démo, en Markdown.
```

La démo apparaît automatiquement sur l'accueil et obtient sa page `/portfolio/ma-demo/`.

## Déploiement

Sortie 100 % statique (`dist/`) : compatible Netlify, Vercel, Cloudflare Pages, GitHub Pages ou un hébergement classique.
