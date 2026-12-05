export type Review = {
  author: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

// Avis Google reels de Usako (deux avis 5 etoiles).
// TODO : coller le texte EXACT de chaque avis dans "text", sans le modifier.
// Tant que le texte commence par "TODO", la carte est affichee comme un
// emplacement a remplir (bordure pointillee) et pas comme un vrai avis.
export const reviews: Review[] = [
  {
    author: "Emmanuel",
    role: "photographe",
    rating: 5,
    text: "TODO : coller ici le texte exact de l'avis Google d'Emmanuel.",
  },
  {
    author: "Elodie",
    role: "A&M Création",
    rating: 5,
    text: "TODO : coller ici le texte exact de l'avis Google d'Elodie.",
  },
];

export function estEmplacement(review: Review): boolean {
  return review.text.startsWith("TODO");
}
