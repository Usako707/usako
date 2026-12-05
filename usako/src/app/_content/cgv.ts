import { plans, supportPlans } from "@/app/_content/home";
import {
  SITE_LEGAL_NAME,
  SITE_LOCALITY,
  SITE_POSTAL_CODE,
  SITE_SIRET,
} from "@/lib/site";

// PROJET de conditions generales de vente, non publie.
// Tout ce qui est entre crochets (type "ph") est un point que Usako doit
// decider ou confirmer avant toute mise en ligne. Ne rien inventer ici : si
// une information n'existe pas dans le depot, elle reste un emplacement.

// Un paragraphe est une suite de morceaux : du texte, ou un emplacement a
// remplir ({ ph: "..." }).
export type CgvPart = string | { ph: string };
export type CgvParagraph = CgvPart[];

export type CgvSection = {
  title: string;
  paragraphs: CgvParagraph[];
};

const formules = plans
  .map((plan) => `${plan.name.toLowerCase()} ${plan.price.toLowerCase()}`)
  .join(", ");

const packs = supportPlans
  .map((pack) => `${pack.name} (${pack.price} pour ${pack.duration}, ${pack.items[0].toLowerCase()})`)
  .join(" et ");

export const cgvSections: CgvSection[] = [
  {
    title: "Article 1. Identité du prestataire et champ d'application",
    paragraphs: [
      [
        `Les présentes conditions générales de vente (les « CGV ») s'appliquent aux prestations proposées sur le site usako.fr par ${SITE_LEGAL_NAME}, micro-entrepreneur, SIRET ${SITE_SIRET}, dont l'adresse est indiquée dans les mentions légales (${SITE_POSTAL_CODE} ${SITE_LOCALITY}, France), ci-après « le Prestataire ».`,
      ],
      [
        "Elles s'appliquent à tout client, qu'il soit un professionnel (entreprise, artisan, commerçant, association) ou un particulier agissant en dehors de son activité professionnelle (le « Consommateur »). Le terme « Client » désigne les deux. Certains articles ne concernent que le Consommateur et le disent expressément.",
      ],
      [
        "Les prestations sont : la création de sites internet (landing page, site vitrine, boutique en ligne), le développement d'applications métier sur mesure, et les packs Support décrits à l'article 10.",
      ],
      [
        "Le fait de signer ou d'accepter un devis par écrit emporte l'acceptation des CGV. Elles prévalent sur les conditions d'achat du Client, sauf accord écrit contraire.",
      ],
    ],
  },
  {
    title: "Article 2. Devis et commande",
    paragraphs: [
      [
        "Tout projet commence par un échange par message pour comprendre le besoin du Client. Le Prestataire envoie ensuite un cadrage écrit et un devis détaillé qui précisent le périmètre du projet, le prix et le délai.",
      ],
      [
        "Le devis est valable ",
        { ph: "À DÉCIDER : durée de validité du devis, par exemple 30 jours" },
        ". La commande est ferme lorsque le Client a accepté le devis par écrit (signature ou réponse écrite sans réserve par message) et, le cas échéant, versé l'acompte prévu à l'article 4.",
      ],
      [
        "Toute demande qui sort du périmètre du devis fait l'objet d'un avenant ou d'un nouveau devis, accepté par le Client avant d'être réalisé.",
      ],
    ],
  },
  {
    title: "Article 3. Prix",
    paragraphs: [
      [
        `Les prix sont exprimés en euros. Les formules présentées sur le site sont des prix de départ : ${formules}. Le prix applicable est celui du devis accepté.`,
      ],
      [
        "TVA non applicable, article 293 B du Code général des impôts. Le prix indiqué au devis est donc le prix que le Client paie.",
      ],
      [
        `Les packs Support sont proposés aux tarifs suivants : ${packs}. Au-delà des heures incluses, la facturation est de 70 € de l'heure.`,
      ],
    ],
  },
  {
    title: "Article 4. Paiement",
    paragraphs: [
      [
        "Acompte à la commande : ",
        {
          ph: "À CONFIRMER : 30 % du prix du devis, valeur actuellement annoncée dans la FAQ du site",
        },
        ". Solde : ",
        {
          ph: "À CONFIRMER : à la livraison, comme annoncé dans la FAQ du site, ou à la mise en ligne",
        },
        ".",
      ],
      [
        "Moyens de paiement acceptés : ",
        {
          ph: "À CONFIRMER : virement bancaire, carte bancaire ou PayPal, comme annoncé dans la FAQ du site",
        },
        ". Les paiements en ligne par carte sont traités par Stripe : les données bancaires ne transitent pas par les serveurs du Prestataire.",
      ],
      [
        "Délai de paiement des factures : ",
        { ph: "À DÉCIDER : nombre de jours à compter de la facture" },
        ". Pour les Clients professionnels, tout retard de paiement entraîne de plein droit des pénalités de retard au taux de ",
        {
          ph: "À DÉCIDER : taux, qui ne peut pas être inférieur à trois fois le taux d'intérêt légal, article L441-10 du Code de commerce",
        },
        ", ainsi qu'une indemnité forfaitaire de 40 € pour frais de recouvrement (articles L441-10 et D441-5 du Code de commerce) ",
        { ph: "À VALIDER par un juriste" },
        ".",
      ],
      [
        "Tant que le prix n'est pas intégralement payé, le Prestataire peut suspendre ses prestations et les droits prévus à l'article 8 ne sont pas transférés.",
      ],
    ],
  },
  {
    title: "Article 5. Délais",
    paragraphs: [
      [
        "Les délais annoncés sont indicatifs et figurent au devis. À titre d'information, une landing page ou un site vitrine demande généralement une à trois semaines, et une application sur mesure plusieurs semaines.",
      ],
      [
        "Le délai ne court qu'à partir de la commande ferme, du versement de l'acompte et de la réception de tous les éléments à fournir par le Client (article 6). Tout retard du Client décale d'autant la livraison. ",
        { ph: "À DÉCIDER : le Prestataire s'engage-t-il à des pénalités en cas de retard de sa part ? Par défaut, aucune." },
      ],
    ],
  },
  {
    title: "Article 6. Obligations du Client",
    paragraphs: [
      [
        "Le Client fournit dans les délais les textes, images, logos, accès et informations nécessaires au projet, répond aux questions du Prestataire et valide les étapes dans des délais raisonnables.",
      ],
      [
        "Le Client garantit qu'il détient les droits sur les contenus qu'il fournit (textes, photographies, marques) et que leur utilisation ne porte atteinte aux droits d'aucun tiers. Il reste responsable de la conformité légale de son activité et du contenu de son site (mentions légales, conditions de vente, etc.).",
      ],
      [
        "Les échanges se font par écrit, par message, ce qui garde une trace de chaque décision.",
      ],
    ],
  },
  {
    title: "Article 7. Livraison et acceptation",
    paragraphs: [
      [
        "Le Prestataire met le site ou l'application en ligne et le présente au Client, qui vérifie que le résultat correspond au devis.",
      ],
      [
        "Le Client dispose de ",
        { ph: "À DÉCIDER : délai de vérification, par exemple 7 jours" },
        " pour signaler par écrit les anomalies par rapport au devis. Sans réponse dans ce délai, la prestation est réputée acceptée. ",
        { ph: "À VALIDER par un juriste" },
      ],
    ],
  },
  {
    title: "Article 8. Propriété intellectuelle : le site appartient au Client",
    paragraphs: [
      [
        "Une fois le projet livré et le prix intégralement payé, le Client est propriétaire de son site : le code source, le design et le contenu lui appartiennent. Le nom de domaine du site est enregistré au nom du Client. Le Client est libre de faire évoluer son site comme il le souhaite, ou de le confier à un autre prestataire.",
      ],
      [
        "Cette propriété s'accompagne de la cession au Client des droits d'exploitation sur les éléments créés spécifiquement pour lui, pour la durée de protection des droits d'auteur et pour tous les territoires. ",
        {
          ph: "À VALIDER par un juriste : la cession de droits d'auteur doit mentionner l'étendue, la destination, le lieu et la durée de l'exploitation, article L131-3 du Code de la propriété intellectuelle",
        },
      ],
      [
        "Restent soumis à leurs propres licences les bibliothèques, frameworks et logiciels libres ou tiers utilisés (par exemple Symfony, React, Next.js). Le Prestataire conserve ses outils, méthodes et composants génériques, qu'il peut réutiliser pour d'autres projets.",
      ],
      [
        "Sauf opposition écrite du Client, le Prestataire peut citer le projet et en montrer une capture comme référence sur son site. ",
        { ph: "À DÉCIDER : conserver cette clause ou demander l'accord du Client à chaque fois" },
      ],
    ],
  },
  {
    title: "Article 9. Corrections offertes pendant 30 jours",
    paragraphs: [
      [
        "Après la mise en ligne, le Prestataire corrige gratuitement les bugs et réalise les petites retouches (un texte, une couleur, une image) pendant 30 jours. Ces 30 jours de corrections offertes sont inclus dans chaque offre.",
      ],
      [
        "Ils ne comprennent ni nouvelle fonctionnalité, ni nouvelle page, ni refonte, ni remplacement massif de contenu, ni la réparation de problèmes causés par une modification faite par le Client ou par un tiers (hébergeur, service externe). Ces demandes sont traitées sur devis ou dans le cadre d'un pack Support. ",
        { ph: "À DÉCIDER : fixer une limite d'heures ou de demandes pour les petites retouches ? Par défaut, aucune." },
      ],
      [
        "Les corrections offertes sont distinctes des packs Support : elles sont gratuites, durent 30 jours, et les packs Support prennent le relais ensuite.",
      ],
    ],
  },
  {
    title: "Article 10. Packs Support",
    paragraphs: [
      [
        `Les packs Support, payants, permettent de demander un nombre d'heures défini de modifications mineures (ajout de texte, changement de couleurs, ajustements légers) : ${packs}. Les demandes plus importantes sont estimées séparément. Au-delà des heures incluses, la facturation est de 70 € de l'heure.`,
      ],
      [
        "Durée : 3 mois à compter de ",
        { ph: "À DÉCIDER : la date de paiement, de souscription ou de fin des corrections offertes" },
        ". Les heures non utilisées à la fin de la période ",
        { ph: "À DÉCIDER : sont perdues, ou reportées sous conditions" },
        ".",
      ],
      [
        "Paiement du pack : ",
        { ph: "À DÉCIDER : à la souscription, en une fois" },
        ". Reconduction : ",
        { ph: "À DÉCIDER : pas de reconduction automatique, ou reconduction sur demande du Client" },
        ". Résiliation anticipée : ",
        { ph: "À DÉCIDER : remboursement des heures non utilisées, ou non" },
        ". Délai de prise en charge des demandes : ",
        { ph: "À DÉCIDER : délais annoncés pour le pack Light et pour le pack Confort, qui a la priorité de traitement" },
        ".",
      ],
    ],
  },
  {
    title: "Article 11. Responsabilité",
    paragraphs: [
      [
        "Le Prestataire est tenu à une obligation de moyens. Il apporte tout le soin nécessaire à la réalisation des prestations mais ne garantit pas un résultat commercial : notamment, il ne peut pas garantir une position précise dans Google ou dans les assistants IA, dont le fonctionnement ne dépend pas de lui.",
      ],
      [
        "Le Prestataire n'est pas responsable des dommages indirects (perte d'exploitation, perte de clientèle, perte de données non sauvegardées) ni des interruptions causées par des services tiers (hébergeur, fournisseur de paiement, moteurs de recherche). Pour les Clients professionnels, sa responsabilité est limitée au montant ",
        { ph: "À DÉCIDER : par exemple, le prix payé pour la prestation concernée" },
        ". Ces limites ne s'appliquent pas dans la mesure où la loi les interdit, en particulier à l'égard des Consommateurs.",
      ],
      [
        "Aucune des parties n'est responsable d'un manquement dû à un cas de force majeure au sens de l'article 1218 du Code civil.",
      ],
    ],
  },
  {
    title: "Article 12. Résiliation du projet",
    paragraphs: [
      [
        "En cas de manquement grave d'une partie, l'autre partie peut résilier le contrat par écrit après une mise en demeure restée sans effet pendant ",
        { ph: "À DÉCIDER : par exemple 15 jours" },
        ". Si le Client arrête le projet en cours de route, le travail déjà réalisé est dû. L'acompte ",
        { ph: "À DÉCIDER : reste acquis au Prestataire, ou est remboursé en partie" },
        ".",
      ],
    ],
  },
  {
    title: "Article 13. Droit de rétractation (Consommateurs uniquement)",
    paragraphs: [
      [
        "Lorsque le contrat est conclu à distance avec un Consommateur, celui-ci dispose d'un délai de 14 jours à compter de la conclusion du contrat pour se rétracter, sans avoir à se justifier (articles L221-18 et suivants du Code de la consommation). Pour l'exercer, il informe le Prestataire de sa décision par une déclaration dénuée d'ambiguïté, par message à l'adresse indiquée dans les mentions légales. ",
        { ph: "À PRÉPARER : joindre un modèle de formulaire de rétractation" },
      ],
      [
        "Le Consommateur qui souhaite que la prestation commence avant la fin du délai de 14 jours doit en faire la demande expresse, sur support durable (par exemple par message écrit) : article L221-25 du Code de la consommation. S'il se rétracte après le début de la prestation, il paie le prix correspondant à ce qui a été fourni jusqu'à la communication de sa décision, proportionnellement au prix total du devis. Une fois la prestation entièrement exécutée, avec son accord préalable exprès et sa renonciation à son droit de rétractation, ce droit ne peut plus être exercé (article L221-28 du Code de la consommation).",
      ],
      [
        "Ce droit ne bénéficie pas aux Clients professionnels. ",
        { ph: "À VALIDER par un juriste : cas du site créé sur mesure, et prise en compte des petits professionnels agissant hors de leur activité principale" },
      ],
    ],
  },
  {
    title: "Article 14. Données personnelles",
    paragraphs: [
      [
        "Le Prestataire traite les données personnelles du Client pour répondre à sa demande, établir le devis, facturer et assurer le suivi du projet. Les informations sur les données collectées, leur durée de conservation et les droits du Client figurent dans la politique de confidentialité du site.",
      ],
    ],
  },
  {
    title: "Article 15. Médiation de la consommation (Consommateurs uniquement)",
    paragraphs: [
      [
        "Tout professionnel doit garantir au Consommateur le recours effectif à un dispositif de médiation de la consommation (article L612-1 du Code de la consommation). En cas de litige non résolu avec le Prestataire, le Consommateur peut, après une réclamation écrite restée sans réponse satisfaisante, saisir gratuitement le médiateur suivant : ",
        {
          ph: "À DÉCIDER : nom du médiateur de la consommation, adresse postale et site internet. Cette mention est obligatoire pour les contrats avec des particuliers",
        },
        ".",
      ],
    ],
  },
  {
    title: "Article 16. Droit applicable et litiges",
    paragraphs: [
      [
        "Les CGV sont soumises au droit français. En cas de litige, les parties cherchent d'abord une solution amiable par écrit.",
      ],
      [
        "À défaut, pour les Clients professionnels, les tribunaux de ",
        { ph: "À DÉCIDER : ville du tribunal compétent, par exemple Annecy" },
        " sont compétents. Le Consommateur peut saisir le tribunal compétent selon les règles de droit commun, notamment celui de son domicile.",
      ],
      [
        "Version des CGV : ",
        { ph: "À DÉCIDER : date d'entrée en vigueur" },
        ".",
      ],
    ],
  },
];
