const ARTICLE = "https://www.polyvalence-immobilier.fr/actualites/national/fiscales/dispositif-jeanbrun-2027";

const mesures = [
  { titre: "TVA à 10 %", texte: "Au lieu de 20 % pour un appartement neuf éligible acheté entre le 1er janvier 2027 et le 31 décembre 2028, en nom propre ou en SCI non soumise à l'IS." },
  { titre: "+ 2 000 € d'amortissement par an", texte: "Les plafonds passeraient à 10 000 €, 12 000 € ou 14 000 € selon le niveau de loyer." },
  { titre: "+ 10 % sur les loyers intermédiaires", texte: "Les plafonds seraient relevés pour les baux signés après la promulgation." },
  { titre: "Une revente moins taxée", texte: "Dans le neuf, les amortissements déduits n'augmenteraient plus la plus-value imposable." },
];

export const ReformeSection = () => (
  <section id="reforme-2027" className="w-full bg-background py-14 md:py-16">
    <div className="container mx-auto px-6">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-primary-dark">
        Jeanbrun 2027 : ce que prévoit la réforme
      </h2>
      <p className="text-center text-muted-foreground text-sm md:text-base mb-10 max-w-2xl mx-auto">
        Ces mesures figurent dans la loi de finances pour 2027, adoptée le 18 décembre 2026. Elles restent à confirmer :
        au 28 décembre, le Conseil constitutionnel est saisi et la loi n'est pas encore promulguée.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mesures.map((m) => (
          <div key={m.titre} className="p-5 rounded-2xl border border-border bg-card shadow-sm">
            <h3 className="text-base font-bold mb-2 text-primary">{m.titre}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{m.texte}</p>
          </div>
        ))}
      </div>
      <p className="text-center mt-8">
        <a href={ARTICLE} className="inline-flex px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-md hover:bg-primary/85 transition-colors">
          Tout savoir sur le Jeanbrun 2027
        </a>
      </p>
      <p className="text-xs text-muted-foreground text-center mt-4">
        Le simulateur ci-dessus applique les règles actuellement en vigueur.
      </p>
    </div>
  </section>
);
