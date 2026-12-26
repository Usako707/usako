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
export const CGV_VERSION_DATE = "26 décembre 2026";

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
      `Les présentes conditions générales de vente (les « CGV ») s'appliquent aux prestations proposées sur le site usako.fr par ${SITE_LEGAL_NAME} EI (entrepreneur individuel), micro-entrepreneur, SIRET ${SITE_SIRET}, 80 allée des Éperons, ${SITE_POSTAL_CODE} ${SITE_LOCALITY}, France, téléphone 06 32 67 40 79, courriel ${CONTACT}, ci-après « le Prestataire ».`,
      "Elles s'appliquent à tout client, qu'il soit un professionnel (entreprise, artisan, commerçant, association) ou un particulier agissant en dehors de son activité professionnelle (le « Consommateur »). Le terme « Client » désigne les deux. Certains articles ne concernent que le Consommateur ou que les Clients professionnels et le disent expressément.",
      "Les prestations sont : la création de sites internet (landing page, site vitrine, boutique en ligne), le développement d'applications métier sur mesure, les forfaits Support décrits à l'article 10 et les abonnements mensuels d'hébergement et de maintenance décrits à l'article 11.",
      "Le fait de signer ou d'accepter un devis par écrit, ou de régler une prestation, emporte l'acceptation des CGV. Elles prévalent sur les conditions d'achat du Client, sauf accord écrit contraire.",
    ],
  },
  {
    title: "Article 2. Devis et commande",
    paragraphs: [
      "Tout projet commence par un échange par message pour comprendre le besoin du Client. Le Prestataire envoie ensuite un cadrage écrit et un devis détaillé qui précisent le périmètre du projet, le prix et le délai.",
      "Le devis est valable un mois à compter de sa date d'émission. Passé ce délai, il doit être confirmé ou renouvelé par le Prestataire. La commande est ferme lorsque le Client a accepté le devis par écrit (signature ou réponse écrite sans réserve par message) et versé l'acompte prévu à l'article 4.",
      "Toute demande qui sort du périmètre du devis fait l'objet d'un avenant ou d'un nouveau devis, accepté par le Client avant d'être réalisé.",
      "Pendant la réalisation, le Client peut demander les ajustements nécessaires pour que le site corresponde au devis et au cadrage. En revanche, les changements d'un choix déjà validé par écrit par le Client (par exemple un design ou une structure acceptés) sont traités comme une demande hors périmètre, sauf s'ils sont nécessaires pour corriger une différence avec le devis.",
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
      "Un acompte de 30 % du prix du devis est exigible à la signature du devis. Le solde est payable sous 15 jours à réception de la facture, émise après la validation du site de test, expresse ou tacite (article 7). La mise en ligne définitive intervient après le paiement du solde.",
      "Les sommes versées à la signature sont un acompte et non des arrhes : par dérogation à l'article 1590 du Code civil et à l'article L214-1 du Code de la consommation, les parties le conviennent expressément. L'acompte engage donc les deux parties à exécuter le contrat. Il s'impute sur le prix total du projet. Si le Client arrête le projet après le début des travaux, les travaux déjà réalisés sont facturés selon l'article 14. Cette règle s'applique sous réserve du droit de rétractation du Consommateur (article 15).",
      `Clients professionnels, retard de paiement : ${PAYMENT_MENTIONS.join(" ")}`,
      "Consommateurs, retard de paiement : en cas de retard, les sommes dues portent intérêt au taux d'intérêt légal à compter de la mise en demeure (article 1231-6 du Code civil). L'indemnité forfaitaire de 40 € ne s'applique pas aux Consommateurs.",
      "Tant que le prix n'est pas intégralement payé, le Prestataire peut suspendre ses prestations et les droits prévus à l'article 8 ne sont pas cédés.",
    ],
  },
  {
    title: "Article 5. Délais",
    paragraphs: [
      "Le délai de réalisation figure au devis. Il est prévisionnel : il dépend notamment de la réception des éléments fournis par le Client. À titre d'information, une landing page ou un site vitrine demande généralement une à trois semaines, et une application sur mesure plusieurs semaines.",
      "Le délai ne court qu'à partir de la commande ferme, du versement de l'acompte et de la réception de tous les éléments à fournir par le Client (article 6). Tout retard du Client décale d'autant la livraison.",
      "Sauf stipulation contraire du devis, un retard du Prestataire ne donne pas lieu à pénalité. Le Consommateur conserve les droits que lui donnent les articles L216-1 et suivants du Code de la consommation en cas de retard de livraison.",
    ],
  },
  {
    title: "Article 6. Obligations du Client",
    paragraphs: [
      "Le Client fournit dans les délais les textes, images, logos, accès et informations nécessaires au projet, répond aux questions du Prestataire et valide les étapes dans des délais raisonnables.",
      "Si le Client ne répond plus aux relances du Prestataire ou ne fournit pas les éléments demandés, le Prestataire lui adresse une relance écrite. Sans réponse dans les 15 jours suivant cette relance, le Prestataire peut suspendre le projet. Si le projet reste suspendu pendant 2 mois, le Prestataire peut y mettre fin par écrit : les travaux déjà réalisés sont alors facturés au prorata de l'avancement, l'acompte s'impute sur ce montant et le surplus éventuel est remboursé au Client. Si le Client demande lui-même une pause, le délai de livraison est décalé d'autant ; une pause de plus de 2 mois est traitée comme une suspension, dans les mêmes conditions.",
      "Le Client garantit qu'il détient les droits sur les contenus qu'il fournit (textes, photographies, marques) et que leur utilisation ne porte atteinte aux droits d'aucun tiers. Il reste responsable de la conformité légale de son activité et du contenu de son site (mentions légales, conditions de vente, etc.).",
      "Les échanges se font par écrit, par message, ce qui garde une trace de chaque décision.",
    ],
  },
  {
    title: "Article 7. Site de test, validation et mise en ligne",
    paragraphs: [
      "Une fois le site terminé, le Prestataire le met à disposition du Client sur une adresse de test privée, hébergée par le Prestataire et non référencée par les moteurs de recherche. Le Client vérifie que le résultat correspond au devis.",
      "Le Client dispose de 15 jours à compter de la mise à disposition du site de test pour signaler par écrit les anomalies par rapport au devis. Le Prestataire les corrige. Sans réponse du Client dans ce délai, le site est réputé validé. Cette validation ne prive pas le Client des corrections offertes de l'article 9, ni le Consommateur de ses droits légaux.",
      "Après la validation, le Prestataire émet la facture du solde. Dès que le solde est payé, le Prestataire procède à une seule mise en ligne, sur le nom de domaine définitif du Client.",
      "Si le Client souhaite héberger son site chez un autre hébergeur que le Prestataire, le Prestataire ne lui remet une copie du site (code et contenus) qu'après le paiement du solde.",
    ],
  },
  {
    title: "Article 8. Propriété intellectuelle : le site est cédé au Client",
    paragraphs: [
      "Une fois le projet livré et le prix intégralement payé, le site est cédé au Client : il dispose du code source, du design et du contenu, dans les conditions ci-dessous. Les contenus qu'il a lui-même fournis restent les siens. Le nom de domaine du site est enregistré au nom du Client. Le Client est libre de faire évoluer son site comme il le souhaite, ou de le confier à un autre prestataire.",
      "Conformément aux articles L112-2 et L131-3 du Code de la propriété intellectuelle, le Prestataire cède au Client, uniquement après le paiement intégral du prix, les droits d'auteur sur le code et le design créés spécifiquement pour lui. Étendue : les droits de reproduction, de représentation, de modification et d'adaptation. Destination : l'exploitation du site et de l'application du Client, y compris leur évolution. La cession comprend le droit de confier le site à un autre prestataire pour l'exploiter, le maintenir ou le faire évoluer. Territoire : le monde entier. Durée : la durée de protection des droits d'auteur. Cette cession est consentie à titre exclusif et son prix est compris dans le prix du devis. Avant le paiement intégral, aucun droit d'exploitation n'est cédé : le Client dispose seulement du droit de consulter le site de test pour le valider.",
      "Restent soumis à leurs propres licences les bibliothèques, frameworks et logiciels libres ou tiers utilisés (par exemple Symfony, React, Next.js), ainsi que les contenus fournis sous licence par des tiers, comme des photographies de banque d'images, des polices ou des icônes. Le Client respecte ces licences. Le Prestataire conserve ses outils, méthodes et composants génériques, qu'il peut réutiliser pour d'autres projets. Les maquettes et propositions qui ne sont pas retenues par le Client restent au Prestataire.",
      "Référence : par défaut, le Prestataire peut présenter le projet dans son portfolio (nom du site, capture d'écran) et placer dans le pied de page du site un lien « Site réalisé par Usako ». Le Client peut refuser l'un ou l'autre, ou les deux, par écrit, à la signature du devis ou plus tard. Le Prestataire retire alors la mention concernée dans un délai raisonnable. Si le projet est confidentiel, ou si la capture montrerait des données personnelles de tiers, le Prestataire ne le présente pas dans son portfolio.",
    ],
  },
  {
    title: "Article 9. Corrections offertes pendant 30 jours",
    paragraphs: [
      "Après la mise en ligne, le Prestataire corrige gratuitement pendant 30 jours les bugs (anomalie de fonctionnement par rapport au devis) et effectue les petites retouches. Ces 30 jours de corrections offertes sont inclus dans chaque offre.",
      "Une petite retouche est un ajustement ponctuel d'un texte, d'une couleur ou d'une image déjà présents sur le site livré, sans ajout de page ni de fonctionnalité et sans changement de la structure ou du design d'ensemble. Les nouvelles demandes (nouvelle fonctionnalité, nouvelle page, refonte, ou modification qui sort du périmètre du devis) ne sont pas comprises : elles sont traitées en support, à 70 € de l'heure ou dans le cadre d'un forfait Support, ou font l'objet d'un nouveau devis. Les corrections offertes ne couvrent pas non plus la réparation de problèmes causés par une modification faite par le Client ou par un tiers (hébergeur, service externe).",
      "Les corrections offertes ne privent pas le Consommateur de ses droits légaux, notamment de la garantie légale de conformité.",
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
      "Formule Sérénité : l'heure de petites modifications incluse chaque mois n'est pas reportée sur le mois suivant si elle n'est pas utilisée.",
      "En cas d'abonnement impayé, le Prestataire relance le Client par écrit. Sans règlement dans les 15 jours suivant cette relance, le Prestataire peut suspendre l'hébergement jusqu'au paiement. Le site et le nom de domaine restent au Client : sur demande, le Prestataire lui remet une copie du site.",
      "Le Prestataire peut modifier le tarif mensuel en prévenant le Client par écrit au moins 30 jours avant l'application du nouveau tarif. Le Client qui refuse ce nouveau tarif peut résilier avant son entrée en vigueur.",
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
      "Le Prestataire réalise la prestation conformément au devis accepté. Pour le référencement, il est tenu à une obligation de moyens : il apporte tout le soin nécessaire mais ne garantit pas un résultat commercial, notamment une position précise dans Google ou dans les assistants IA, dont le fonctionnement ne dépend pas de lui.",
      "Clients professionnels uniquement : la responsabilité du Prestataire est limitée au montant payé par le Client pour la prestation concernée, et le Prestataire ne répond pas des dommages indirects (par exemple une perte de chiffre d'affaires, de clientèle ou de données non sauvegardées). Ces limites ne s'appliquent pas en cas de faute grave du Prestataire.",
      "Ces limites ne s'appliquent pas au Consommateur : une clause qui réduirait son droit à réparation serait abusive (article R212-1, 6°, du Code de la consommation) et ne lui est pas opposable. Le Consommateur conserve tous ses droits légaux.",
      "Le Prestataire n'est pas responsable des interruptions causées par des services tiers (hébergeur, fournisseur de paiement, moteurs de recherche), sans préjudice des droits légaux du Consommateur. Aucune des parties n'est responsable d'un manquement dû à un cas de force majeure au sens de l'article 1218 du Code civil.",
      "Après les 30 jours de corrections offertes (article 9), les anomalies signalées sont traitées dans le cadre d'un forfait Support, d'un abonnement de maintenance ou au tarif horaire, sauf lorsqu'elles relèvent d'une garantie légale. Le Prestataire ne garantit pas la compatibilité du site avec des évolutions futures des navigateurs, des services tiers ou des logiciels utilisés, sauf dans le cadre d'un abonnement de maintenance qui prévoit les mises à jour.",
    ],
  },
  {
    title: "Article 14. Résiliation et arrêt du projet",
    paragraphs: [
      "En cas de manquement grave d'une partie, l'autre partie peut résilier le contrat par écrit après une mise en demeure restée sans effet pendant 15 jours.",
      "Si le Client arrête le projet après le début des travaux, les travaux déjà réalisés sont facturés au Client, au prorata de l'avancement. L'acompte s'impute sur ce montant : si les travaux réalisés représentent moins que l'acompte, le surplus est remboursé au Client ; s'ils représentent plus, la différence est facturée. Les droits d'auteur sur les éléments non payés ne sont pas cédés. Le Consommateur qui se rétracte dans le délai légal est régi par l'article 15.",
      "Si le Prestataire ne peut pas mener le projet à son terme pour une raison qui ne tient pas à un manquement du Client, il rembourse au Client les sommes versées correspondant au travail non réalisé et lui remet les éléments déjà payés.",
    ],
  },
  {
    title: "Article 15. Droit de rétractation (Consommateurs uniquement)",
    paragraphs: [
      "Lorsque le contrat est conclu à distance ou hors établissement avec un Consommateur, celui-ci dispose d'un délai de 14 jours à compter de la conclusion du contrat pour se rétracter, sans avoir à se justifier (article L221-18 du Code de la consommation). Pour l'exercer, il informe le Prestataire de sa décision par une déclaration dénuée d'ambiguïté, par courriel à " + CONTACT + " ou par courrier à l'adresse indiquée dans les mentions légales. Il peut utiliser le modèle de formulaire ci-dessous (article L221-5 du Code de la consommation), mais ce n'est pas obligatoire.",
      "Le Consommateur qui souhaite que la prestation commence avant la fin du délai de 14 jours doit en faire la demande expresse, sur support durable : le devis comporte pour cela une case « Je demande que les travaux commencent avant la fin du délai de rétractation ». S'il se rétracte après le début de la prestation, il paie un montant proportionnel à ce qui a été fourni jusqu'à la communication de sa décision, par rapport à l'ensemble de la prestation prévue (article L221-25 du Code de la consommation). Le Prestataire rembourse le reste, y compris l'acompte dans la mesure où il excède ce montant, dans un délai de 14 jours (article L221-24).",
      "Le droit de rétractation ne peut plus être exercé lorsque la prestation a été pleinement exécutée avant la fin du délai de 14 jours et que son exécution a commencé avec l'accord préalable et exprès du Consommateur et avec la reconnaissance par lui de la perte de son droit de rétractation une fois la prestation pleinement exécutée (article L221-28, 1°, du Code de la consommation). La seule demande de commencer les travaux avant la fin du délai ne vaut pas cette reconnaissance.",
      "Ce droit ne bénéficie pas aux Clients professionnels.",
    ],
    form: {
      title: "Modèle de formulaire de rétractation",
      lines: [
        "À l'attention de " + SITE_LEGAL_NAME + " EI, 80 allée des Éperons, " + SITE_POSTAL_CODE + " " + SITE_LOCALITY + ", France, " + CONTACT + " :",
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
      "Lorsque le Prestataire héberge ou maintient le site du Client, il peut avoir accès aux données personnelles que ce site collecte auprès de ses visiteurs ou de ses clients (par exemple un formulaire de contact ou des commandes). Il agit alors comme sous-traitant du Client, au sens de l'article 28 du RGPD : il ne traite ces données que pour fournir l'hébergement et la maintenance, sur instruction du Client, assure leur confidentialité et leur sécurité, et l'aide, dans la mesure du possible, à répondre aux demandes d'exercice de droits. À la fin de la prestation, il supprime ces données ou les restitue au Client, selon son choix, sauf obligation légale de conservation. Les parties précisent ces engagements par écrit si le Client le demande.",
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
