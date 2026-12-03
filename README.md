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

## Prise de rendez-vous (`/rendez-vous/`)

La page intègre l'agenda **Cal.com** (embed inline, thème sombre aux couleurs du site). Cal.com gère les créneaux, la synchro avec votre agenda, les confirmations, rappels, reports et annulations.

Configuration dans `src/data/site.ts` :

```ts
cal: {
  link: 'votre-utilisateur/appel-decouverte', // lien de l'événement, sans le domaine
  origin: 'https://app.cal.com',               // ou l'URL de votre instance Cal.diy
},
```

Tant que `link` est vide, la page affiche le téléphone et l'e-mail à la place de l'agenda.

Le résumé des horaires affiché à côté de l'agenda se trouve dans `src/data/availability.ts` : gardez-le en phase avec vos disponibilités Cal.com.

**Cal.diy** (version open source auto-hébergée) : renseignez l'URL de votre instance dans `origin`, le script est chargé depuis `<origin>/embed/embed.js`.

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
