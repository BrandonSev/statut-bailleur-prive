import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const faqs = [
  {
    q: "Qu'est-ce qui change pour le dispositif Jeanbrun en 2027 ?",
    a: "La loi de finances pour 2027, publiée au Journal officiel le 31 décembre 2026, prévoit une TVA à 10 % au lieu de 20 % sur les logements neufs éligibles, un plafond d'amortissement relevé de 2 000 € par an et des plafonds de loyers intermédiaires augmentés de 10 %.\n\nLa TVA à 10 % concerne les achats réalisés entre le 1er janvier 2027 et le 31 décembre 2028. La hausse des loyers vaut pour les baux signés à partir du 31 décembre 2026. La date d'application du nouveau plafond d'amortissement reste à préciser par l'administration fiscale.",
  },
  {
    q: "Le statut du bailleur privé (dispositif Jeanbrun) est-il officiellement en vigueur en 2027 ?",
    a: "Oui.\nLe statut du bailleur privé a été instauré par la loi de finances 2026 (article 47), publiée au Journal Officiel le 20 février 2026, puis amélioré par la loi de finances 2027.\n\nIl s'applique aux acquisitions réalisées (signature de l'acte authentique de vente chez le notaire) entre le 21 février 2026 et le 31 décembre 2028.\n\nDes précisions complémentaires pourront être apportées via la doctrine administrative (BOFiP).",
  },
  {
    q: "Comment fonctionne l'amortissement du statut du bailleur privé ?",
    a: "Le statut du bailleur privé permet de déduire chaque année un pourcentage du prix d'acquisition du logement (hors foncier estimé forfaitairement à 20 %), au titre de l'amortissement fiscal.\nCe mécanisme réduit directement le revenu foncier imposable et diminue l'impôt sur les loyers perçus.",
  },
  {
    q: "Quels logements sont éligibles ?",
    a: "Logements neufs ou en VEFA\n\nLogements anciens rénovés, avec des travaux d'au moins 30 % du prix d'achat et une réhabilitation lourde\n\nSitués dans un immeuble collectif\n\nLoués nus à usage de résidence principale",
  },
  {
    q: "Le statut du bailleur privé est-il réservé aux zones tendues ?",
    a: "Le dispositif ne repose pas sur un zonage restrictif comparable au Pinel.\nLe loyer intermédiaire est plafonné selon la zone du bien, les loyers social et très social selon la commune, mais l'investissement reste possible sur l'ensemble du territoire sous réserve de respecter les critères d'éligibilité.",
  },
  {
    q: "L'avantage fiscal est-il plafonné ?",
    a: "Oui.\n\nLe montant de l'amortissement déductible est plafonné :\n\n10 000 € par an\n\nMajoré à 12 000 € ou 14 000 € si au moins la moitié des loyers de vos logements Jeanbrun provient du social ou du très social\n\nCe plafond vaut pour tout le foyer fiscal, quel que soit le nombre de logements\n\nLe cumul total des amortissements ne peut excéder la valeur du bien hors foncier (forfaitairement estimé à 80 % du prix d'acquisition).",
  },
  {
    q: "Quelle est la durée d'engagement du statut du bailleur privé Jeanbrun ?",
    a: "Le propriétaire s'engage à louer le bien nu à usage de résidence principale pendant une durée minimale de 9 ans. Il est toutefois possible de conserver le bien au-delà de cette période et de continuer à pratiquer l'amortissement dans la limite du plafond annuel et du montant total amortissable.",
  },
  {
    q: "Que se passe-t-il en cas de revente après 9 ans ?",
    a: "Si l'engagement minimal de 9 ans est respecté, l'économie d'impôt déjà obtenue est conservée.\n\nPour un logement neuf vendu à partir du 1er janvier 2027, les amortissements déduits n'augmentent plus la plus-value imposable. Le gain restant est imposable, après les abattements pour durée de détention.\n\nEn cas de rupture de l'engagement avant 9 ans, l'avantage fiscal peut être repris.",
  },
  {
    q: "L'amortissement peut-il créer un déficit foncier ?",
    a: "Oui.\n\nSi le montant de l'amortissement dépasse les revenus fonciers perçus, un déficit peut être constaté.\n\nSous certaines conditions, ce déficit peut être imputé sur le revenu global dans la limite légale (10 700 € par an), le surplus étant reportable sur les revenus fonciers futurs.",
  },
  {
    q: "Peut-on investir via une SCI à l'IR ?",
    a: "Oui.\n\nLe dispositif est applicable aux sociétés non soumises à l'impôt sur les sociétés (SCI à l'IR notamment), sous réserve que les associés conservent leurs parts pendant la durée d'engagement locatif.",
  },
  {
    q: "Peut-on louer à un membre de sa famille ?",
    a: "Oui, depuis la loi de finances pour 2027, si le locataire ne fait pas partie de votre foyer fiscal et si les plafonds de loyers et de ressources sont respectés.\n\nUn enfant rattaché au foyer fiscal de ses parents reste donc exclu.",
  },
  {
    q: "Quelle est la différence entre le dispositif Jeanbrun et le Pinel, et pourquoi est-il présenté comme une alternative ?",
    a: "Contrairement au Pinel qui reposait sur une réduction d'impôt, le dispositif Jeanbrun fonctionne par amortissement fiscal.\nIl s'inscrit dans une logique patrimoniale de détention longue et peut s'avérer plus performant pour les contribuables fortement imposés (TMI 30 % et plus).\n\nIl ne s'agit pas d'une réduction d'impôt\n\nIl s'agit d'un amortissement fiscal\n\nLe dispositif n'est pas limité à certaines zones tendues\n\nIl peut s'appliquer sur une durée plus longue que 9 ans",
  },
];

interface FAQSectionProps {
  titre?: string;
  items?: { q: string; a: string }[];
}

export const FAQSection = ({ titre, items = faqs }: FAQSectionProps) => {
  return (
    <section id="faq" className="w-full bg-background py-16 md:py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-primary-dark">
          {titre ?? "Les questions clés avant d’investir"}
        </h2>
        <p className="text-center text-muted-foreground text-sm md:text-base mb-10">
          {titre ? "Zone, location, revente et fiscalité." : "Conditions, plafonds, revente et changements 2027."}
        </p>

        <Accordion type="single" collapsible className="space-y-3">
          {items.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border border-border rounded-2xl px-5 data-[state=open]:shadow-sm transition-shadow"
            >
              <AccordionTrigger className="text-sm font-semibold text-left py-4 hover:no-underline text-primary-dark">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4 whitespace-pre-line">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="text-xs text-muted-foreground text-center mt-8">
          Une question spécifique ?{" "}
          <a href="#contact" className="text-primary underline underline-offset-2">
            Contactez-nous
          </a>{" "}
          pour une étude personnalisée.
        </p>
      </div>
    </section>
  );
};
