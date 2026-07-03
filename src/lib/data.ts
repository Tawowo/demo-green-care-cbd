/* ============================================================
   GREEN CARE — Données centralisées
   Toutes les images Unsplash sont regroupées dans IMAGES :
   pour remplacer une photo, changez UNE ligne ici.
   Vérification rapide : `npm run check-images`
   ============================================================ */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  hero: u("photo-1536689318884-51b1f5e0d0b5", 2000), // plants de chanvre, lumière naturelle
  fleur1: u("photo-1603909223429-69bb7101f420", 900),
  fleur2: u("photo-1616690248299-bcb3bcf51fbe", 900),
  fleur3: u("photo-1589884629038-b631346a23c0", 900),
  fleur4: u("photo-1567336273898-ebbf9eb3c3bf", 900),
  fleur5: u("photo-1620472926306-fbdb22c9a844", 900),
  fleur6: u("photo-1587049352846-4a222e784d38", 900),
  resine1: u("photo-1615486364135-e9f95e1dbfae", 900),
  resine2: u("photo-1612831455543-7e5f10d8fb47", 900),
  resine3: u("photo-1615485500704-8e990f9900f7", 900),
  resine4: u("photo-1612831197310-ff5cf7a211b6", 900),
  huile1: u("photo-1616690710400-a16d146927c5", 900),
  huile2: u("photo-1611070960566-b3b25c1e0132", 900),
  huile3: u("photo-1590114538379-4c34b3768cdc", 900),
  huile4: u("photo-1615485291234-9d694218aeb3", 900),
  acc1: u("photo-1560999448-1288ba701b1d", 900),
  acc2: u("photo-1585669245929-d9e0e93a6c0e", 900),
  acc3: u("photo-1587556930799-8dca6fad6d41", 900),
  boutique: u("photo-1471086569966-db3eebc25a59", 1400), // herboristerie / apothicaire
  botanique: u("photo-1466692476868-aef1dfb1e735", 1400), // plantes en lumière
  fleursSechees: u("photo-1519378058457-4c29a0a2efac", 1400), // fleurs séchées
  nature: u("photo-1416879595882-3373a0480b5b", 1400), // verdure au soleil
  blog1: u("photo-1512069772995-ec65ed45afd6", 1200), // nuit / sommeil apaisant
  blog2: u("photo-1603909223429-69bb7101f420", 1200),
  blog3: u("photo-1589578527966-fdac0f44566c", 1200), // justice / légalité
} as const;

/* ------------------------ Produits ------------------------ */

export type Category = "fleurs" | "resines" | "huiles" | "accessoires";

export const CATEGORIES: { id: Category | "tous"; label: string }[] = [
  { id: "tous", label: "Tous" },
  { id: "fleurs", label: "Fleurs CBD" },
  { id: "resines", label: "Résines" },
  { id: "huiles", label: "Huiles & Extraits" },
  { id: "accessoires", label: "Accessoires" },
];

export interface Product {
  id: string;
  name: string;
  category: Category;
  cbd?: string; // taux CBD affiché en badge
  desc: string;
  price: number;
  unit?: string; // "/g" ou vide
  rating: number; // 4.5 – 5
  badge?: "Populaire" | "Nouveau";
  image: string;
}

export const PRODUCTS: Product[] = [
  // Fleurs CBD
  { id: "og-kush", name: "OG Kush CBD", category: "fleurs", cbd: "7.5% CBD", desc: "Arômes boisés et épicés", price: 8, unit: "/g", rating: 4.7, badge: "Populaire", image: IMAGES.fleur1 },
  { id: "amnesia", name: "Amnesia CBD", category: "fleurs", cbd: "12% CBD", desc: "Fraîche et citronnée", price: 10, unit: "/g", rating: 4.8, image: IMAGES.fleur2 },
  { id: "gorilla-glue", name: "Gorilla Glue CBD", category: "fleurs", cbd: "15% CBD", desc: "Puissante et terreuse", price: 12, unit: "/g", rating: 4.9, badge: "Populaire", image: IMAGES.fleur3 },
  { id: "white-widow", name: "White Widow CBD", category: "fleurs", cbd: "9% CBD", desc: "Florale et douce", price: 9, unit: "/g", rating: 4.6, image: IMAGES.fleur4 },
  { id: "purple-haze", name: "Purple Haze CBD", category: "fleurs", cbd: "11% CBD", desc: "Fruitée et sucrée", price: 11, unit: "/g", rating: 4.7, badge: "Nouveau", image: IMAGES.fleur5 },
  { id: "bubba-kush", name: "Bubba Kush CBD", category: "fleurs", cbd: "14% CBD", desc: "Relaxante et crémeuse", price: 13, unit: "/g", rating: 4.8, image: IMAGES.fleur6 },
  // Résines
  { id: "resine-afghane", name: "Résine Afghane CBD", category: "resines", cbd: "25% CBD", desc: "Texture souple", price: 15, unit: "/g", rating: 4.9, badge: "Populaire", image: IMAGES.resine1 },
  { id: "hash-marocain", name: "Hash Marocain CBD", category: "resines", cbd: "20% CBD", desc: "Traditionnel", price: 12, unit: "/g", rating: 4.6, image: IMAGES.resine2 },
  { id: "resine-blonde", name: "Résine Blonde CBD", category: "resines", cbd: "18% CBD", desc: "Légère et dorée", price: 13, unit: "/g", rating: 4.7, image: IMAGES.resine3 },
  { id: "pollen", name: "Pollen CBD Premium", category: "resines", cbd: "30% CBD", desc: "Ultra-concentré", price: 18, unit: "/g", rating: 5, badge: "Nouveau", image: IMAGES.resine4 },
  // Huiles & Extraits
  { id: "huile-5", name: "Huile CBD 5%", category: "huiles", cbd: "5% CBD", desc: "10 ml — idéale débutants", price: 25, rating: 4.6, image: IMAGES.huile1 },
  { id: "huile-10", name: "Huile CBD 10%", category: "huiles", cbd: "10% CBD", desc: "10 ml — usage quotidien", price: 45, rating: 4.8, badge: "Populaire", image: IMAGES.huile2 },
  { id: "huile-20", name: "Huile CBD 20%", category: "huiles", cbd: "20% CBD", desc: "10 ml — concentration forte", price: 80, rating: 4.9, image: IMAGES.huile3 },
  { id: "cristaux", name: "Cristaux CBD 99%", category: "huiles", cbd: "99% CBD", desc: "1 g — pureté maximale", price: 35, rating: 4.7, image: IMAGES.huile4 },
  // Accessoires
  { id: "vaporisateur", name: "Vaporisateur portable", category: "accessoires", desc: "Compatible fleurs", price: 45, rating: 4.5, image: IMAGES.acc1 },
  { id: "grinder", name: "Grinder premium", category: "accessoires", desc: "4 pièces", price: 18, rating: 4.6, image: IMAGES.acc2 },
  { id: "kit-decouverte", name: "Kit découverte CBD", category: "accessoires", desc: "Sélection de 3 variétés", price: 29, rating: 4.8, badge: "Nouveau", image: IMAGES.acc3 },
];

/* ------------------------ Avis clients ------------------------ */

export const REVIEWS = [
  { name: "Marie L.", city: "La Flèche", text: "Les fleurs CBD sont d'une qualité exceptionnelle. Olivia prend le temps de conseiller et d'expliquer. Je recommande vivement !" },
  { name: "Thomas R.", city: "Le Mans", text: "J'étais sceptique au départ mais les effets relaxants sont vraiment là. Super boutique !" },
  { name: "Sophie M.", city: "Saumur", text: "L'huile CBD 10% m'a aidée à mieux dormir. Emballage soigné, livraison rapide." },
  { name: "Pierre D.", city: "La Flèche", text: "Accueil chaleureux, produits de qualité. Le pollen CBD est exceptionnel." },
  { name: "Camille B.", city: "Tours", text: "Green Care est ma boutique de référence. Conseils toujours adaptés à mes besoins." },
  { name: "Lucas F.", city: "Angers", text: "Rapport qualité-prix imbattable. La résine afghane est parfaite." },
];

/* ------------------------ Boutique ------------------------ */

export const SHOP = {
  name: "GREEN CARE",
  tagline: "Le bien-être naturel",
  address: "12 Rue du Marché au Blé, 72200 La Flèche",
  phone: "02 43 94 90 21",
  email: "oliviaroussel13@gmail.com",
  owner: "Olivia Roussel",
  hours: [
    { days: "Mardi — Samedi", hours: "10h00 – 19h00" },
    { days: "Dimanche", hours: "10h00 – 13h00" },
    { days: "Lundi", hours: "Fermé" },
  ],
  rating: 4.6,
  reviewCount: 45,
};

/* ------------------------ Blog ------------------------ */

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  sections: { heading?: string; paragraphs: string[] }[];
}

export const ARTICLES: Article[] = [
  {
    slug: "cbd-et-sommeil",
    title: "CBD et sommeil : comment améliorer vos nuits naturellement ?",
    excerpt: "Difficultés d'endormissement, réveils nocturnes… Découvrez comment le CBD peut accompagner un sommeil plus serein, et comment bien le choisir.",
    date: "12 juin 2026",
    readTime: "4 min",
    image: IMAGES.blog1,
    sections: [
      {
        paragraphs: [
          "Un Français sur trois déclare mal dormir. Entre le stress du quotidien, les écrans le soir et les rythmes de vie soutenus, trouver un sommeil réparateur devient un vrai défi. De plus en plus de personnes se tournent vers des solutions naturelles pour retrouver des nuits paisibles — et le CBD fait partie des pistes les plus explorées.",
        ],
      },
      {
        heading: "Pourquoi le CBD intéresse-t-il autant pour le sommeil ?",
        paragraphs: [
          "Le CBD (cannabidiol) est un composé naturel extrait du chanvre. Contrairement au THC, il n'a aucun effet psychotrope : il ne « fait pas planer ». En revanche, de nombreux utilisateurs rapportent une sensation d'apaisement et de détente qui facilite l'endormissement.",
          "Le CBD interagit avec le système endocannabinoïde, un réseau de récepteurs présent dans tout le corps qui participe à la régulation du stress, de l'humeur et des cycles veille-sommeil. En favorisant un état de relaxation en fin de journée, le CBD peut aider à créer les conditions d'un endormissement plus naturel, sans la sensation de « brouillard » que certains somnifères peuvent laisser au réveil.",
        ],
      },
      {
        heading: "Quel produit choisir pour la nuit ?",
        paragraphs: [
          "Pour le sommeil, l'huile de CBD reste le format le plus simple et le plus précis. Quelques gouttes sous la langue, 30 à 45 minutes avant le coucher, permettent un dosage facile à ajuster. Une huile à 10 % constitue un bon point de départ pour un usage régulier ; les personnes plus sensibles peuvent commencer avec une huile à 5 %.",
          "Les infusions de fleurs de CBD sont une belle alternative pour installer un rituel du soir : une tisane chaude, une lumière tamisée, et le corps comprend qu'il est l'heure de ralentir. Certaines variétés aux profils relaxants, comme la Bubba Kush, sont particulièrement appréciées en fin de journée.",
        ],
      },
      {
        heading: "Nos conseils pour des nuits plus sereines",
        paragraphs: [
          "Le CBD n'est pas une baguette magique : il s'inscrit dans une bonne hygiène de sommeil. Couchez-vous à heures régulières, limitez les écrans une heure avant de dormir, évitez la caféine après 16 h et gardez une chambre fraîche et sombre. Le CBD vient alors renforcer cette routine, pas la remplacer.",
          "Commencez toujours par un petit dosage, observez vos sensations pendant quelques jours, puis ajustez progressivement. Chaque personne réagit différemment : c'est justement pour cela qu'un conseil personnalisé en boutique fait toute la différence.",
          "Chez Green Care, à La Flèche, Olivia vous accompagne pour trouver le produit et le dosage adaptés à votre profil. Passez nous voir au 12 Rue du Marché au Blé — la première étape vers de meilleures nuits commence souvent par une bonne conversation.",
        ],
      },
    ],
  },
  {
    slug: "fleurs-vs-resines-cbd",
    title: "Fleurs CBD vs résines CBD : quelle différence et comment choisir ?",
    excerpt: "Fleurs ou résines ? Deux familles de produits, deux expériences différentes. On vous explique tout pour choisir en toute confiance.",
    date: "28 mai 2026",
    readTime: "4 min",
    image: IMAGES.blog2,
    sections: [
      {
        paragraphs: [
          "Quand on pousse la porte d'une boutique de CBD pour la première fois, une question revient presque toujours : « Quelle est la différence entre les fleurs et les résines ? » Les deux proviennent du même végétal — le chanvre — mais elles offrent des expériences bien distinctes. Voici de quoi y voir clair.",
        ],
      },
      {
        heading: "Les fleurs de CBD : le produit brut, au plus près de la plante",
        paragraphs: [
          "Les fleurs de CBD sont les sommités florales du chanvre, récoltées puis séchées avec soin. C'est le produit le plus « nature » qui soit : rien n'est ajouté, rien n'est transformé. Chaque variété possède son propre profil aromatique — boisé pour une OG Kush, citronné pour une Amnesia, fruité pour une Purple Haze.",
          "Les taux de CBD des fleurs se situent généralement entre 7 et 15 %. Elles se consomment le plus souvent en infusion (avec un corps gras comme une cuillère de lait ou d'huile de coco) ou en vaporisation à basse température, qui préserve les arômes et les composés actifs.",
        ],
      },
      {
        heading: "Les résines de CBD : concentration et onctuosité",
        paragraphs: [
          "Les résines (ou hash CBD) sont obtenues en séparant puis en compressant les trichomes, ces petites glandes qui concentrent les cannabinoïdes et les terpènes. Résultat : des taux de CBD nettement plus élevés, souvent entre 18 et 30 %, et des textures qui vont du souple au friable.",
          "La résine afghane séduit par sa texture malléable et ses notes profondes, le hash marocain par son caractère traditionnel, la résine blonde par sa légèreté dorée. Quant au pollen, ultra-concentré, il s'adresse aux amateurs qui recherchent une expérience plus intense.",
        ],
      },
      {
        heading: "Alors, fleurs ou résines ?",
        paragraphs: [
          "Tout dépend de ce que vous recherchez. Pour découvrir le CBD, apprécier des arômes variés et un usage doux au quotidien, les fleurs sont un excellent point d'entrée. Pour un effet plus marqué et une concentration supérieure, les résines prennent le relais.",
          "Beaucoup de nos clients alternent d'ailleurs les deux : fleurs en journée, résine le soir. Le mieux reste d'essayer — c'est exactement pour cela que nous avons créé notre Kit découverte, qui réunit trois variétés sélectionnées.",
          "Et si vous hésitez encore, passez simplement nous voir chez Green Care à La Flèche : sentir, comparer et poser vos questions reste la meilleure façon de choisir.",
        ],
      },
    ],
  },
  {
    slug: "cbd-legal-france-2026",
    title: "Le CBD est-il légal en France en 2026 ? Tout ce que vous devez savoir",
    excerpt: "THC, réglementation, produits autorisés : le point complet et sans jargon sur la légalité du CBD en France en 2026.",
    date: "10 mai 2026",
    readTime: "5 min",
    image: IMAGES.blog3,
    sections: [
      {
        paragraphs: [
          "C'est LA question que l'on nous pose le plus en boutique : « C'est vraiment légal, le CBD ? » La réponse est oui — et depuis plusieurs années maintenant. Mais comme la réglementation a beaucoup évolué, un point clair s'impose.",
        ],
      },
      {
        heading: "Ce que dit la loi française",
        paragraphs: [
          "En France, la vente et la consommation de produits à base de CBD sont légales, à une condition essentielle : leur teneur en THC (le composé psychotrope du cannabis) doit rester inférieure à 0,3 %. Ce seuil, aligné sur la réglementation européenne, garantit que les produits n'ont aucun effet stupéfiant.",
          "La jurisprudence européenne, notamment l'arrêt « Kanavape » de la Cour de justice de l'Union européenne en 2020, a confirmé que le CBD n'est pas un stupéfiant et que sa libre circulation ne peut être entravée. En France, le Conseil d'État a ensuite consolidé ce cadre en autorisant la vente des fleurs et feuilles de chanvre respectant le seuil de THC.",
        ],
      },
      {
        heading: "Quels produits sont autorisés ?",
        paragraphs: [
          "Concrètement, sont légaux en 2026 : les fleurs et résines de CBD issues de variétés de chanvre autorisées, les huiles et extraits, les infusions, ainsi que les cosmétiques au CBD — toujours sous réserve du fameux seuil de 0,3 % de THC.",
          "Un point important : le CBD n'est pas un médicament. Les boutiques sérieuses ne font aucune promesse thérapeutique et vous orienteront toujours vers un professionnel de santé pour toute question médicale, notamment en cas de traitement en cours, de grossesse ou d'allaitement.",
        ],
      },
      {
        heading: "Comment reconnaître une boutique fiable ?",
        paragraphs: [
          "Exigez la transparence. Un commerçant de confiance doit pouvoir vous présenter les certificats d'analyse de ses produits, réalisés par des laboratoires indépendants, attestant du taux de CBD et de la conformité du taux de THC.",
          "Méfiez-vous des prix anormalement bas et des origines floues. La traçabilité — savoir d'où vient le chanvre et comment il a été cultivé — est le meilleur indicateur de qualité.",
          "Chez Green Care, chaque produit est sélectionné avec exigence et accompagné de ses analyses laboratoire. C'est notre engagement depuis le premier jour : vous proposer des produits légaux, sûrs et de qualité premium, avec un conseil honnête. Une question sur un produit ? Poussez la porte du 12 Rue du Marché au Blé à La Flèche — on vous explique tout, sans jargon.",
        ],
      },
    ],
  },
];
