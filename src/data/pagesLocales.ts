import type { PlafondsConventionnes } from "./plafondsLoyer";

export interface PageLocale {
  slug: string;
  ville: string;
  insee: string;
  /** Loyers social et très social 2026 de la commune, en €/m² : arrêté du 6 janvier 2026 */
  loyersConventionnes: PlafondsConventionnes;
  titre: string;
  description: string;
  accroche: string;
  intro: string;
  points: string[];
  chiffres: { valeur: string; texte: string }[];
  contexte: { titre: string; texte: string }[];
  communes: string;
  faqs: { q: string; a: string }[];
  sources: { label: string; href: string }[];
}

const REVENTE = {
  q: "Que se passe-t-il après 9 ans ?",
  a: "Vous pouvez garder le bien et continuer à l'amortir, dans la limite du plafond annuel et de 80 % du prix d'achat.\n\nSi vous revendez, l'économie d'impôt déjà obtenue est conservée. Les amortissements déduits augmentent en revanche la plus-value imposable. La loi de finances pour 2027, pas encore promulguée au 28 décembre 2026, prévoit de supprimer cette règle dans le neuf.",
};

/** Chiffres Insee : recensement 2023, à actualiser à chaque nouvelle édition. */
export const PAGES_LOCALES: PageLocale[] = [
  {
    slug: "chartres",
    ville: "Chartres",
    insee: "28085",
    loyersConventionnes: { social: 8.29, tres_social: 6.51 },
    titre: "Jeanbrun à Chartres (28000) – Investissement locatif 2026",
    description:
      "Investir à Chartres avec le dispositif Jeanbrun : zone B1, plafonds de loyers 2026, simulateur et étude personnalisée pour l'agglomération chartraine.",
    accroche: "Simulez votre gain fiscal potentiel sur un investissement locatif neuf en zone B1.",
    intro:
      "Le statut du bailleur privé, appelé dispositif Jeanbrun, s'applique aux appartements neufs situés à Chartres et dans son agglomération.",
    points: [
      "Appartements neufs en résidence collective",
      "Zone B1 : plafonds de loyers 2026 déjà intégrés",
      "Analyse personnalisée sous 24 à 48 h",
    ],
    chiffres: [
      { valeur: "58 %", texte: "des ménages chartrains sont locataires" },
      { valeur: "53 %", texte: "des ménages comptent une seule personne" },
      { valeur: "0 h 58", texte: "de train pour Paris au plus rapide" },
    ],
    contexte: [
      {
        titre: "Paris à une heure de train",
        texte:
          "Les trains directs relient Chartres à Paris en une heure environ. Des actifs qui travaillent en Île-de-France peuvent donc choisir de louer ici.",
      },
      {
        titre: "Une demande tournée vers les petites surfaces",
        texte:
          "Plus d'un ménage sur deux est composé d'une seule personne. Les T2 et T3 représentent 48 % des résidences principales de la ville.",
      },
      {
        titre: "Une agglomération entière en zone B1",
        texte:
          "Le plafond du loyer intermédiaire est le même à Chartres et dans les communes voisines. En social et très social, il change d'une commune à l'autre.",
      },
    ],
    communes: "Luisant, Le Coudray, Champhol, Lucé, Mainvilliers, Lèves et Barjouville",
    faqs: [
      {
        q: "Chartres est-elle bien en zone B1 ?",
        a: "Oui. Chartres est classée en zone B1, comme Luisant, Le Coudray, Champhol, Lucé, Mainvilliers, Lèves et Barjouville. Ce classement fixe le plafond du loyer intermédiaire. Le dispositif Jeanbrun reste ouvert dans toutes les zones.",
      },
      {
        q: "Quel type d'appartement acheter à Chartres ?",
        a: "Un ménage chartrain sur deux compte une seule personne, ce qui soutient la demande de T2. Le T3 vise plutôt les couples et les jeunes familles. Le bon choix dépend surtout de l'emplacement, du prix au m² et du loyer plafonné : une étude permet de comparer.",
      },
      {
        q: "Peut-on investir à Chartres via une SCI à l'IR ?",
        a: "Oui, si la société n'est pas soumise à l'impôt sur les sociétés et si les associés gardent leurs parts pendant toute la durée d'engagement locatif.",
      },
      REVENTE,
      {
        q: "Faut-il être fortement imposé pour y gagner ?",
        a: "L'économie augmente avec votre tranche d'imposition : le dispositif est surtout intéressant à 30 %, 41 % et 45 %. Chaque situation reste à étudier, car vos autres revenus fonciers comptent aussi.",
      },
    ],
    sources: [
      { label: "Insee, recensement 2023, commune de Chartres", href: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-28085" },
      { label: "SNCF Connect, Chartres – Paris", href: "https://www.sncf-connect.com/train/horaires/chartres/paris" },
    ],
  },
  {
    slug: "metz",
    ville: "Metz",
    insee: "57463",
    loyersConventionnes: { social: 8.21, tres_social: 6.45 },
    titre: "Jeanbrun à Metz (57000) – Statut du bailleur privé 2026",
    description:
      "Investir à Metz avec le dispositif Jeanbrun 2026 : marché étudiant et frontalier, plafonds de loyers en zone B1, simulateur et étude personnalisée.",
    accroche: "Estimez l'économie d'impôt d'un appartement neuf loué dans l'agglomération messine.",
    intro:
      "Étudiants, actifs, frontaliers du Luxembourg : à Metz, près de deux ménages sur trois sont locataires. Le dispositif Jeanbrun permet d'y amortir un appartement neuf mis en location.",
    points: [
      "64 % de ménages locataires à Metz",
      "Loyers 2026 calculés pour la zone B1",
      "Étude personnalisée sous 24 à 48 h",
    ],
    chiffres: [
      { valeur: "64 %", texte: "des ménages messins sont locataires" },
      { valeur: "22 800", texte: "étudiants environ dans l'agglomération (rentrée 2023)" },
      { valeur: "1 h", texte: "de train environ pour Luxembourg" },
    ],
    contexte: [
      {
        titre: "Le Luxembourg en train",
        texte:
          "Les TER directs relient Metz à Luxembourg en 50 minutes à une heure. Un logement près d'une gare peut donc convenir à un frontalier.",
      },
      {
        titre: "Une ville étudiante",
        texte:
          "Le Saulcy, Bridoux et le Technopôle accueillent l'Université de Lorraine. Un bail de résidence principale reste indispensable pour louer en Jeanbrun.",
      },
      {
        titre: "Une ville d'appartements",
        texte:
          "85 % des logements messins sont des appartements. Paris est à moins de 1 h 30 en TGV, ce qui élargit le profil des locataires.",
      },
    ],
    communes: "Montigny-lès-Metz, Woippy et Marly",
    faqs: [
      {
        q: "Dans quelle zone se trouve Metz pour le Jeanbrun ?",
        a: "Metz est en zone B1, tout comme Montigny-lès-Metz, Woippy et Marly. Le plafond du loyer intermédiaire est donc identique dans ces quatre communes. Les loyers social et très social sont propres à chaque commune. Ailleurs, choisissez la commune dans le simulateur pour connaître sa zone.",
      },
      {
        q: "Peut-on louer à un étudiant avec le dispositif Jeanbrun ?",
        a: "Oui, si le logement est loué nu et devient sa résidence principale. Une location meublée ou une résidence secondaire n'ouvre pas droit au dispositif. Le locataire ne doit pas non plus faire partie de votre famille proche.",
      },
      {
        q: "Peut-on louer à un frontalier qui travaille au Luxembourg ?",
        a: "Oui, s'il fait du logement messin sa résidence principale et si le loyer respecte le plafond. Ses ressources doivent aussi respecter le plafond du niveau de loyer choisi.",
      },
      REVENTE,
      {
        q: "Faut-il habiter Metz pour y investir ?",
        a: "Non. Vous pouvez acheter à Metz en habitant ailleurs en France. Indiquez votre ville dans le formulaire : un conseiller vous rappelle pour parler de votre projet messin.",
      },
    ],
    sources: [
      { label: "Insee, recensement 2023, commune de Metz", href: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-57463" },
      { label: "Aguram, observatoire du logement étudiant, juin 2025", href: "https://www.aguram.org/wp-content/uploads/2025/06/20250610_zoom_otle.pdf" },
      { label: "SNCF Connect, Metz – Luxembourg", href: "https://www.sncf-connect.com/train/horaires/metz/luxembourg" },
      { label: "SNCF Connect, Metz – Paris", href: "https://www.sncf-connect.com/train/trajet/metz/paris" },
    ],
  },
];
