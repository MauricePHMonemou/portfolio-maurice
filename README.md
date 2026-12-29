# Portfolio de Maurice MONEMOU

Mon portfolio personnel : parcours, compétences, projets et contact, sur une seule page.

**Voir le site : [portfolio-maurice.vercel.app](https://portfolio-maurice.vercel.app)**

[![Aperçu du portfolio de Maurice MONEMOU](public/og-image.png)](https://portfolio-maurice.vercel.app)

## Fonctionnalités

- Fiches de projets détaillées, avec un filtre par catégorie
- CV en PDF généré dans le navigateur, téléchargeable en un clic
- Formulaire de contact relié à EmailJS, avec un champ piège contre les robots
- Fond animé en Canvas 2D
- Affichage adapté au téléphone, à la tablette et à l'ordinateur

## Technologies

| Usage | Outils |
|---|---|
| Interface | React 19, Tailwind CSS 4 |
| Animations | Framer Motion, Canvas 2D |
| Icônes | Lucide |
| CV en PDF | jsPDF |
| Formulaire | EmailJS |
| Compilation et qualité du code | Vite 7, ESLint 9 |
| Hébergement | Vercel |

## Lancer le projet

Il faut Node.js 20.19 ou plus récent dans la version 20, ou Node.js 22.12 et plus.

```bash
git clone https://github.com/MauricePHMonemou/portfolio-maurice.git
cd portfolio-maurice
npm install
cp .env.example .env.local
npm run dev
```

Le site s'ouvre sur http://localhost:5173.

Pour que le formulaire envoie des messages, renseignez dans `.env.local` les identifiants de votre compte [EmailJS](https://www.emailjs.com) :

| Variable | Valeur |
|---|---|
| `VITE_EMAILJS_SERVICE` | Identifiant du service |
| `VITE_EMAILJS_TEMPLATE` | Identifiant du modèle d'e-mail |
| `VITE_EMAILJS_KEY` | Clé publique |

Ces valeurs sont visibles dans le navigateur. N'y mettez jamais la clé privée EmailJS.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Démarrer le serveur de développement |
| `npm run build` | Compiler le site dans `dist/` |
| `npm run preview` | Afficher la version compilée en local |
| `npm run lint` | Vérifier le code avec ESLint |

## Organisation du code

```text
src/
├── components/   Sections de la page, menu, avatar et fond animé
├── data/         Contenu : projets, compétences, expériences, formation
├── hooks/        Animations au défilement et section active du menu
├── utils/        Génération du CV en PDF
└── App.jsx       Assemblage de la page
```

Chaque mise à jour de la branche `main` est publiée automatiquement par Vercel.

## Contact

- [LinkedIn](https://www.linkedin.com/in/maurice-ph-mon%C3%A8mou-585b55289/)
- [GitHub](https://github.com/MauricePHMonemou)
- [Formulaire de contact](https://portfolio-maurice.vercel.app/#contact)
