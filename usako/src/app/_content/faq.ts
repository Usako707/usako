export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Comment ça se passe concrètement ?",
    answer:
      "On commence par un échange par message pour comprendre votre besoin, vos inspirations et vos objectifs. Je vous envoie ensuite un cadrage écrit et un devis détaillé. Vous validez, puis je développe, je mets en ligne et je vous accompagne à la prise en main.",
  },
  {
    question: "Quels sont les délais ?",
    answer:
      "Ils dépendent du périmètre. Une landing page ou un site vitrine demande une à trois semaines. Une application sur mesure avec back-office, plusieurs semaines. Le délai exact figure dans le devis, avant que vous vous engagiez.",
  },
  {
    question: "Intervenez-vous à Annecy, Sillingy et à distance ?",
    answer:
      "Oui. La zone locale, c'est Sillingy, Annecy et les alentours (agglomération / Haute-Savoie). J'accompagne aussi des clients à distance, en France et plus loin si le projet s'y prête. Tout se fait par message, à votre rythme, pas besoin de rendez-vous sur place.",
  },
  {
    question: "Pourquoi pas d'appel téléphonique ?",
    answer:
      "Je travaille exclusivement par message (email). Ça permet des échanges plus réfléchis, une trace écrite de chaque décision, et vous pouvez me contacter à votre rythme sans bloquer de créneau.",
  },
  {
    question: "Que comprend le prix ?",
    answer:
      "Le design sur mesure, le développement, le responsive (mobile/tablette), le SEO de base, la mise en ligne et 30 jours de support après livraison. Pas de frais cachés.",
  },
  {
    question: "Et si je veux des modifications après la livraison ?",
    answer:
      "Vous avez 30 jours de support inclus. Au-delà, des packs support (Light ou Confort) sont disponibles pour des modifications mineures. Les évolutions majeures font l'objet d'un nouveau devis.",
  },
  {
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Virement bancaire ou paiement en ligne par carte bancaire ou PayPal. Un acompte de 30 % est demandé au démarrage, le solde à la livraison.",
  },
  {
    question: "Est-ce que je suis propriétaire de mon site ?",
    answer:
      "Oui, à 100 %. Une fois le projet livré et payé, le code source, le design et le contenu vous appartiennent. Vous êtes libre de le faire évoluer comme vous le souhaitez.",
  },
];
