export type Review = {
  author: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

// Avis Google reels de Usako (deux avis 5 etoiles).
// Textes copies tels quels depuis la fiche Google.
// Tant que le texte commence par "TODO", la carte est affichee comme un
// emplacement a remplir (bordure pointillee) et pas comme un vrai avis.
export const reviews: Review[] = [
  {
    author: "Emmanuel",
    role: "photographe",
    rating: 5,
    text: "Je suis photographe, et j'ai confié la réalisation de mon site web à Usako. Elle a tout de suite compris mon besoin, qui était un peu technique et complexe, car en plus d'un site vitrine je voulais pouvoir partager les photos à mes clients via des albums privés. Usako a travaillé rapidement, et a réussi à relever les nombreux défis techniques de ce projet, en trouvant toujours des solutions ! Je suis très fier de mon site, et de pouvoir le partager à mes clients. Je la recommande donc aux particuliers, ainsi qu'aux entreprises pour tous types de projets web. Encore merci Usako !",
  },
  {
    author: "Elodie (tea team)",
    role: "A&M Création",
    rating: 5,
    text: "Usako nous a accompagné dans la création de notre site commercial. A l écoute , pro, réactive ! Je recommande pour toute création de site !",
  },
];

export function estEmplacement(review: Review): boolean {
  return review.text.startsWith("TODO");
}
