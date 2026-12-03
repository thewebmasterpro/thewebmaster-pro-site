# thewebmaster.pro

Site vitrine de **The Webmaster** (Bruxelles), construit avec [Astro](https://astro.build), Tailwind CSS 4 et daisyUI 5. Thème sombre « Échiquier » (noir, or, ivoire).

## Démarrer

```bash
npm install
cp .env.example .env   # puis remplir ADMIN_PASSWORD et SESSION_SECRET
npm run dev            # http://localhost:4321
npm run build          # pages statiques + serveur Node dans dist/
npm start              # lance le serveur de production
```

Node 22.13 ou plus récent est requis (SQLite intégré à Node).

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| Téléphone, e-mail, lien de prise de RDV, réseaux sociaux | `src/data/site.ts` |
| Couleurs du thème daisyUI | `src/styles/global.css` |
| Services | `src/components/Services.astro` |
| First & Last Miles | `src/components/Miles.astro` |
| Formations DIT | `src/components/Dit.astro` |
| FAQ | `src/components/Faq.astro` |

## Prise de rendez-vous et admin

- **`/rendez-vous/`** : le visiteur choisit un jour, un créneau de 30 min (heure de Bruxelles), puis donne prénom, nom, téléphone et e-mail. La demande est enregistrée « en attente » et le créneau disparaît de l'agenda.
- **`/admin/`** (protégée par `ADMIN_PASSWORD`) : liste des demandes, boutons **Valider** / **Refuser**. Après validation, un e-mail de confirmation pré-rempli s'ouvre pour le client. Un refus ou une annulation libère le créneau.
- **Horaires** : `src/data/availability.ts` (lun–ven 7h–9h et 16h–22h, sam–dim 8h–22h, délai minimum 12 h, 21 jours affichés). Le même fichier sert à l'affichage et à la vérification côté serveur.
- **Données** : un fichier SQLite (`DATABASE_PATH`, par défaut `data/bookings.db`), créé automatiquement. Pensez à le sauvegarder (un simple `cp` ou `sqlite3 data/bookings.db .backup`).

| Variable | Rôle |
| --- | --- |
| `ADMIN_PASSWORD` | Mot de passe de l'admin (12 caractères minimum) |
| `SESSION_SECRET` | Secret de signature du cookie (`openssl rand -hex 32`) |
| `DATABASE_PATH` | Chemin du fichier SQLite |
| `HOST`, `PORT` | Adresse d'écoute du serveur Node (`127.0.0.1:4321`) |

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

## Déploiement sur un VPS

```bash
git clone https://github.com/thewebmasterpro/thewebmaster-pro-site /var/www/thewebmaster-pro-site
cd /var/www/thewebmaster-pro-site
npm ci && npm run build
cp .env.example .env && nano .env      # ADMIN_PASSWORD, SESSION_SECRET
sudo chown -R www-data: /var/www/thewebmaster-pro-site
sudo cp deploy/thewebmaster.service /etc/systemd/system/ && sudo systemctl enable --now thewebmaster
sudo cp deploy/nginx.conf /etc/nginx/sites-available/thewebmaster.pro
sudo ln -s /etc/nginx/sites-available/thewebmaster.pro /etc/nginx/sites-enabled/
sudo certbot --nginx -d thewebmaster.pro -d www.thewebmaster.pro
```

Mise à jour : `git pull && npm ci && npm run build && sudo systemctl restart thewebmaster`.
