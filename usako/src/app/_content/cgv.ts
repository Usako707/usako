import { plans, supportPlans } from "@/app/_content/home";
import { hebergementPlans } from "@/app/_content/offres";
import { PAYMENT_MENTIONS } from "@/lib/billing";
import {
  SITE_LEGAL_NAME,
  SITE_LOCALITY,
  SITE_POSTAL_CODE,
  SITE_SIRET,
} from "@/lib/site";

// Conditions generales de vente de usako.fr. Chaque article est une section,
// chaque paragraphe une chaine de texte. Les montants viennent des memes
// constantes que les pages d'offres, pour ne jamais diverger. Les mentions de
// paiement entre professionnels (article 4) reprennent a l'identique celles
// que impriment les PDF de facture (PAYMENT_MENTIONS dans lib/billing.ts) :
// cgv.test.ts verifie cette egalite.

export type CgvSection = {
  title: string;
  paragraphs: string[];
  // Modele de formulaire a recopier tel quel (une ligne par element).
  form?: { title: string; lines: string[] };
};

/** Date d'entree en vigueur de la version publiee. */
export const CGV_VERSION_DATE = "9 décembre 2026";

const CONTACT = "contact [at] usako.fr";

const formules = plans
  .map((plan) => `${plan.name.toLowerCase()} ${plan.price.toLowerCase()}`)
  .join(", ");

const forfaits = supportPlans
  .map((pack) => `${pack.name} à ${pack.price} (${pack.items[0].toLowerCase()})`)
  .join(" et ");

const abonnements = hebergementPlans
  .map((offre) => `${offre.name} à ${offre.price} par ${offre.period}`)
  .join(" et ");

export const cgvSections: CgvSection[] = [
  {
    title: "Article 1. Identité du prestataire et champ d'application",
    paragraphs: [
      `Les présentes conditions générales de vente (les « CGV ») s'appliquent aux prestations proposées sur le site usako.fr par ${SITE_LEGAL_NAME}, micro-entrepreneur, SIRET ${SITE_SIRET}, dont l'adresse est indiquée dans les mentions légales (${SITE_POSTAL_CODE} ${SITE_LOCALITY}, France), ci-après « le Prestataire ».`,
      "Elles s'appliquent à tout client, qu'il soit un professionnel (entreprise, artisan, commerçant, association) ou un particulier agissant en dehors de son activité professionnelle (le « Consommateur »). Le terme « Client » désigne les deux. Certains articles ne concernent que le Consommateur ou que les Clients professionnels et le disent expressément.",
      "Les prestations sont : la création de sites internet (landing page, site vitrine, boutique en ligne), le développement d'applications métier sur mesure, les forfaits Support décrits à l'article 10 et les abonnements mensuels d'hébergement et de maintenance décrits à l'article 11.",
      "Le fait de signer ou d'accepter un devis par écrit emporte l'acceptation des CGV. Elles prévalent sur les conditions d'achat du Client, sauf accord écrit contraire.",
    ],
  },
  {
    title: "Article 2. Devis et commande",
    paragraphs: [
      "Tout projet commence par un échange par message pour comprendre le besoin du Client. Le Prestataire envoie ensuite un cadrage écrit et un devis détaillé qui précisent le périmètre du projet, le prix et le délai.",
      "Le devis est valable un mois à compter de sa date d'émission. Passé ce délai, il doit être confirmé ou renouvelé par le Prestataire. La commande est ferme lorsque le Client a accepté le devis par écrit (signature ou réponse écrite sans réserve par message) et versé l'acompte prévu à l'article 4.",
      "Toute demande qui sort du périmètre du devis fait l'objet d'un avenant ou d'un nouveau devis, accepté par le Client avant d'être réalisé.",
    ],
  },
  {
    title: "Article 3. Prix",
    paragraphs: [
      `Les prix sont exprimés en euros. Les formules présentées sur le site sont des prix de départ : ${formules}. Le prix applicable est celui du devis accepté.`,
      "TVA non applicable, article 293 B du Code général des impôts. Le prix indiqué au devis est donc le prix que le Client paie.",
      `Les forfaits Support sont proposés aux tarifs suivants : ${forfaits}. Les abonnements mensuels sont proposés aux tarifs suivants : ${abonnements}. En dehors d'un forfait, une demande de support est facturée 70 € de l'heure.`,
    ],
  },
  {
    title: "Article 4. Paiement et acompte",
    paragraphs: [
      "Moyens de paiement acceptés : virement bancaire ou carte bancaire. Les paiements par carte sont traités par Stripe : les données bancaires ne transitent pas par les serveurs du Prestataire.",
      "Un acompte de 30 % du prix du devis est exigible à la signature du devis. Le solde est payable sous 15 jours à réception de la facture, une fois le Client satisfait du site de test (article 7). La mise en ligne définitive intervient après le paiement du solde.",
      "Les sommes versées à la signature sont un acompte et non des arrhes : conformément à l'article 1590 du Code civil et à l'article L214-1 du Code de la consommation, les parties le conviennent expressément. L'acompte engage donc les deux parties à exécuter le contrat. Si le Client arrête le projet après le début des travaux, l'acompte reste acquis au Prestataire et les travaux réalisés au-delà de son montant sont facturés (article 14). Cette règle s'applique sous réserve du droit de rétractation du Consommateur (article 15).",
      `Clients professionnels, retard de paiement : ${PAYMENT_MENTIONS.join(" ")}`,
      "Tant que le prix n'est pas intégralement payé, le Prestataire peut suspendre ses prestations et les droits prévus à l'article 8 ne sont pas cédés.",
    ],
  },
  {
    title: "Article 5. Délais",
    paragraphs: [
      "Les délais annoncés sont indicatifs et figurent au devis. À titre d'information, une landing page ou un site vitrine demande généralement une à trois semaines, et une application sur mesure plusieurs semaines.",
      "Le délai ne court qu'à partir de la commande ferme, du versement de l'acompte et de la réception de tous les éléments à fournir par le Client (article 6). Tout retard du Client décale d'autant la livraison.",
      "Un retard raisonnable du Prestataire ne donne pas lieu à pénalité, sauf stipulation contraire du devis. Le Consommateur conserve les droits que lui donnent les articles L216-1 et suivants du Code de la consommation en cas de retard de livraison.",
    ],
  },
  {
    title: "Article 6. Obligations du Client",
    paragraphs: [
      "Le Client fournit dans les délais les textes, images, logos, accès et informations nécessaires au projet, répond aux questions du Prestataire et valide les étapes dans des délais raisonnables.",
      "Le Client garantit qu'il détient les droits sur les contenus qu'il fournit (textes, photographies, marques) et que leur utilisation ne porte atteinte aux droits d'aucun tiers. Il reste responsable de la conformité légale de son activité et du contenu de son site (mentions légales, conditions de vente, etc.).",
      "Les échanges se font par écrit, par message, ce qui garde une trace de chaque décision.",
    ],
  },
  {
    title: "Article 7. Site de test, validation et mise en ligne",
    paragraphs: [
      "Une fois le site terminé, le Prestataire le met à disposition du Client sur une adresse de test privée, hébergée par le Prestataire et non référencée par les moteurs de recherche. Le Client vérifie que le résultat correspond au devis.",
      "Le Client dispose de 15 jours à compter de la mise à disposition du site de test pour signaler par écrit les anomalies par rapport au devis. Le Prestataire les corrige. Sans réponse du Client dans ce délai, le site est réputé validé.",
      "Après la validation, le Prestataire émet la facture du solde. Dès que le solde est payé, le Prestataire procède à une seule mise en ligne, sur le nom de domaine définitif du Client.",
      "Si le Client souhaite héberger son site chez un autre hébergeur que le Prestataire, le Prestataire ne lui remet une copie du site (code et contenus) qu'après le paiement du solde.",
    ],
  },
  {
    title: "Article 8. Propriété intellectuelle : le site appartient au Client",
    paragraphs: [
      "Une fois le projet livré et le prix intégralement payé, le Client est propriétaire de son site : le code source, le design et le contenu lui appartiennent. Le nom de domaine du site est enregistré au nom du Client. Le Client est libre de faire évoluer son site comme il le souhaite, ou de le confier à un autre prestataire.",
      "Conformément aux articles L112-2 et L131-3 du Code de la propriété intellectuelle, le Prestataire cède au Client, uniquement après le paiement intégral du prix, les droits d'auteur sur le code et le design créés spécifiquement pour lui. Étendue : les droits de reproduction, de représentation, de modification et d'adaptation. Destination : l'exploitation du site et de l'application du Client, y compris leur évolution. Territoire : le monde entier. Durée : la durée de protection des droits d'auteur. Cette cession est consentie à titre exclusif et son prix est compris dans le prix du devis. Avant le paiement intégral, aucun droit d'exploitation n'est cédé : le Client dispose seulement du droit de consulter le site de test pour le valider.",
      "Restent soumis à leurs propres licences les bibliothèques, frameworks et logiciels libres ou tiers utilisés (par exemple Symfony, React, Next.js). Le Prestataire conserve ses outils, méthodes et composants génériques, qu'il peut réutiliser pour d'autres projets.",
      "Référence : par défaut, le Prestataire peut présenter le projet dans son portfolio (nom du site, capture d'écran) et placer dans le pied de page du site un lien « Site réalisé par Usako ». Le Client peut refuser l'un ou l'autre, ou les deux, par écrit, à la signature du devis ou plus tard. Le Prestataire retire alors la mention concernée dans un délai raisonnable.",
    ],
  },
  {
    title: "Article 9. Corrections offertes pendant 30 jours",
    paragraphs: [
      "Après la mise en ligne, le Prestataire corrige gratuitement les bugs (anomalie de fonctionnement par rapport au devis) pendant 30 jours. Ces 30 jours de corrections offertes sont inclus dans chaque offre.",
      "Ils ne comprennent que les corrections de bugs. Toute nouvelle demande (nouvelle fonctionnalité, nouvelle page, changement de texte, de couleur ou d'image, refonte) est traitée en support, à 70 € de l'heure ou dans le cadre d'un forfait Support. Ils ne couvrent pas non plus la réparation de problèmes causés par une modification faite par le Client ou par un tiers (hébergeur, service externe).",
      "Les corrections offertes sont distinctes des forfaits Support : elles sont gratuites, durent 30 jours à compter de la mise en ligne, et les forfaits Support prennent le relais ensuite.",
    ],
  },
  {
    title: "Article 10. Forfaits Support",
    paragraphs: [
      `Les forfaits Support, payants, permettent de demander un nombre d'heures défini de modifications mineures (ajout de texte, changement de couleurs, ajustements légers) : ${forfaits}. Les demandes plus importantes sont estimées séparément. Au-delà des heures incluses, ou sans forfait, la facturation est de 70 € de l'heure.`,
      "Le forfait est payé en une fois à la commande. Il est valable 3 mois à compter de la date de son paiement. Il n'est pas reconduit automatiquement : pour continuer, le Client commande un nouveau forfait. Les heures non utilisées à la fin des 3 mois sont perdues : elles ne sont ni reportées ni remboursées.",
      "Le Prestataire répond aux demandes dans le délai prévu à l'article 12.",
    ],
  },
  {
    title: "Article 11. Abonnements mensuels d'hébergement et de maintenance",
    paragraphs: [
      `Le Client peut souscrire un abonnement mensuel : ${abonnements}. Le contenu de chaque formule est décrit sur la page Offres. L'abonnement est payable chaque mois.`,
      "L'abonnement est sans engagement de durée. Le Client le résilie à tout moment par courriel envoyé à " + CONTACT + ". La résiliation prend effet à la fin de la période mensuelle en cours. Le mois commencé est dû et n'est pas remboursé.",
      "Au départ du Client, le Prestataire lui transfère son site ou lui en remet une copie complète (code et contenus), et le nom de domaine, enregistré au nom du Client, reste à lui.",
    ],
  },
  {
    title: "Article 12. Délai de réponse, accès et maintenance",
    paragraphs: [
      "Le Prestataire répond aux demandes de support et de maintenance du Client dans un délai de 2 jours ouvrés. Il s'agit d'un délai de première réponse : le délai de réalisation dépend de la demande et est annoncé au Client dans la réponse.",
      "La maintenance suppose que le Prestataire conserve les accès nécessaires au site (hébergement, code, nom de domaine, comptes liés). Si le Client retire ces accès, les modifie ou confie le site à un tiers, la responsabilité du Prestataire pour la maintenance, la sécurité et le bon fonctionnement du site prend fin à compter de ce retrait.",
    ],
  },
  {
    title: "Article 13. Responsabilité",
    paragraphs: [
      "Le Prestataire est tenu à une obligation de moyens. Il apporte tout le soin nécessaire à la réalisation des prestations mais ne garantit pas un résultat commercial : notamment, il ne peut pas garantir une position précise dans Google ou dans les assistants IA, dont le fonctionnement ne dépend pas de lui.",
      "Clients professionnels uniquement : la responsabilité du Prestataire est limitée au montant payé par le Client pour la prestation concernée, et le Prestataire ne répond pas des dommages indirects (par exemple une perte de chiffre d'affaires, de clientèle ou de données non sauvegardées). Ces limites ne s'appliquent pas en cas de faute grave du Prestataire.",
      "Ces limites ne s'appliquent pas au Consommateur : une clause qui réduirait son droit à réparation serait abusive (article R212-1, 6°, du Code de la consommation) et ne lui est pas opposable. Le Consommateur conserve tous ses droits légaux.",
      "Le Prestataire n'est pas responsable des interruptions causées par des services tiers (hébergeur, fournisseur de paiement, moteurs de recherche), sans préjudice des droits légaux du Consommateur. Aucune des parties n'est responsable d'un manquement dû à un cas de force majeure au sens de l'article 1218 du Code civil.",
    ],
  },
  {
    title: "Article 14. Résiliation et arrêt du projet",
    paragraphs: [
      "En cas de manquement grave d'une partie, l'autre partie peut résilier le contrat par écrit après une mise en demeure restée sans effet pendant 15 jours.",
      "Si le Client arrête le projet après le début des travaux, l'acompte reste acquis au Prestataire (article 4) et les travaux déjà réalisés au-delà du montant de l'acompte sont facturés au Client, au prorata de l'avancement. Les droits d'auteur sur les éléments non payés ne sont pas cédés. Le Consommateur qui se rétracte dans le délai légal est régi par l'article 15.",
    ],
  },
  {
    title: "Article 15. Droit de rétractation (Consommateurs uniquement)",
    paragraphs: [
      "Lorsque le contrat est conclu à distance ou hors établissement avec un Consommateur, celui-ci dispose d'un délai de 14 jours à compter de la conclusion du contrat pour se rétracter, sans avoir à se justifier (article L221-18 du Code de la consommation). Pour l'exercer, il informe le Prestataire de sa décision par une déclaration dénuée d'ambiguïté, par courriel à " + CONTACT + " ou par courrier à l'adresse indiquée dans les mentions légales. Il peut utiliser le modèle de formulaire ci-dessous (article L221-5 du Code de la consommation), mais ce n'est pas obligatoire.",
      "Le Consommateur qui souhaite que la prestation commence avant la fin du délai de 14 jours doit en faire la demande expresse, sur support durable : le devis comporte pour cela une case « Je demande que les travaux commencent avant la fin du délai de rétractation ». S'il se rétracte après le début de la prestation, il paie un montant proportionnel à ce qui a été fourni jusqu'à la communication de sa décision, par rapport à l'ensemble de la prestation prévue (article L221-25 du Code de la consommation). Le Prestataire rembourse le reste, y compris l'acompte dans la mesure où il excède ce montant, dans un délai de 14 jours (article L221-24).",
      "Une fois la prestation entièrement exécutée, avec l'accord préalable exprès du Consommateur et sa renonciation à son droit de rétractation, ce droit ne peut plus être exercé (article L221-28 du Code de la consommation).",
      "Ce droit ne bénéficie pas aux Clients professionnels.",
    ],
    form: {
      title: "Modèle de formulaire de rétractation",
      lines: [
        "À l'attention de " + SITE_LEGAL_NAME + ", " + SITE_POSTAL_CODE + " " + SITE_LOCALITY + ", " + CONTACT + " :",
        "Je vous notifie par la présente ma rétractation du contrat portant sur la prestation de services ci-dessous :",
        "Commandé le :",
        "Nom du consommateur :",
        "Adresse du consommateur :",
        "Signature du consommateur (uniquement en cas de notification du présent formulaire sur papier) :",
        "Date :",
      ],
    },
  },
  {
    title: "Article 16. Données personnelles",
    paragraphs: [
      "Le Prestataire traite les données personnelles du Client pour répondre à sa demande, établir le devis, facturer et assurer le suivi du projet. Les informations sur les données collectées, leur durée de conservation et les droits du Client figurent dans la politique de confidentialité du site.",
    ],
  },
  {
    title: "Article 17. Médiation de la consommation (Consommateurs uniquement)",
    paragraphs: [
      "Tout professionnel doit garantir au Consommateur le recours effectif à un dispositif de médiation de la consommation (article L612-1 du Code de la consommation). En cas de litige non résolu avec le Prestataire, le Consommateur peut, après une réclamation écrite restée sans réponse satisfaisante, saisir gratuitement le médiateur suivant.",
      "CM2C, Centre de la Médiation de la Consommation de Conciliateurs de Justice, 49 rue de Ponthieu, 75008 Paris. Téléphone : 01 89 47 00 14. Courriel : litiges [at] cm2c.net. Site : https://www.cm2c.net/declarer-un-litige.php.",
    ],
  },
  {
    title: "Article 18. Droit applicable, litiges et entrée en vigueur",
    paragraphs: [
      "Les CGV sont soumises au droit français. En cas de litige, les parties cherchent d'abord une solution amiable par écrit.",
      "À défaut, pour les Clients professionnels, les tribunaux d'Annecy sont compétents. Le Consommateur peut, avant toute action en justice, recourir au médiateur de la consommation (article 17), puis saisir le tribunal compétent selon les règles de droit commun, notamment celui de son domicile.",
      `Version des CGV en vigueur à compter du ${CGV_VERSION_DATE}.`,
    ],
  },
];
