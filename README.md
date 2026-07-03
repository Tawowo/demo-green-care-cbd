# GREEN CARE — Site vitrine CBD (démo)

Site e-commerce **vitrine** pour la boutique GREEN CARE (La Flèche, 72) : catalogue produits avec panier visuel, commande finalisée par téléphone/email. Aucun paiement en ligne, aucune gestion de stock.

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion

## Démarrer
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm run check-images  # vérifie que toutes les URLs Unsplash répondent
```

## Personnaliser
- **Produits, avis, articles, images, coordonnées** : tout est centralisé dans `src/lib/data.ts`.
- **Couleurs & typos** : `tailwind.config.ts` (cream / forest / gold / sage / ink / mint).

## Déployer sur Vercel
```bash
git init && git add -A && git commit -m "GREEN CARE — démo vitrine"
gh repo create demo-green-care-cbd --public --source=. --push
npx vercel --prod
```
(ou importer le repo GitHub depuis vercel.com — zéro configuration nécessaire)

## Mentions
Produits à base de CBD légaux (THC < 0.3%). Ces produits ne sont pas des médicaments. Site de démonstration — les avis et articles sont fictifs.
