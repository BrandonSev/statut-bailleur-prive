import { StatusBanner } from "@/components/StatusBanner";
import { Header } from "@/components/Header";
import { SimulateurSection, calculer } from "@/components/SimulateurSection";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import type { PageLocale } from "@/data/pagesLocales";
import { PLAFONDS_LOYER_M2, type NiveauLoyer } from "@/data/plafondsLoyer";
import { getZoneByInsee } from "@/data/zonesABC";

const NIVEAUX: { id: NiveauLoyer; label: string }[] = [
  { id: "intermediaire", label: "Intermédiaire" },
  { id: "social", label: "Social" },
  { id: "tres_social", label: "Très social" },
];

const VilleLocale = ({ page }: { page: PageLocale }) => {
  const zone = getZoneByInsee(page.insee);
  const plafond = (niveau: NiveauLoyer) => (niveau === "intermediaire" ? PLAFONDS_LOYER_M2[zone] : page.loyersConventionnes[niveau]);
  const loyer = (surface: number, niveau: NiveauLoyer) =>
    `${calculer(0, surface, plafond(niveau), niveau, 30).loyerMensuel.toLocaleString("fr-FR")} €`;

  return (
    <div className="min-h-screen">
      <StatusBanner />
      <Header />
      <main>
        <SimulateurSection local={page} />

        <section className="w-full bg-background py-14 md:py-16">
          <div className="max-w-[1000px] mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-primary-dark">
              Pourquoi investir en Jeanbrun à {page.ville} ?
            </h2>
            <dl className="grid sm:grid-cols-3 gap-4 mb-10">
              {page.chiffres.map((c) => (
                <div key={c.texte} className="flex flex-col-reverse justify-end text-center p-5 rounded-2xl bg-trust-light">
                  <dt className="text-sm text-muted-foreground">{c.texte}</dt>
                  <dd className="text-3xl font-bold text-primary">{c.valeur}</dd>
                </div>
              ))}
            </dl>
            <div className="grid md:grid-cols-3 gap-6">
              {page.contexte.map((c) => (
                <div key={c.titre}>
                  <h3 className="text-base font-bold mb-2 text-primary-dark">{c.titre}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="plafonds" className="w-full bg-secondary py-14 md:py-16">
          <div className="max-w-[900px] mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-primary-dark">
              Loyers maximums à {page.ville}
            </h2>
            <p className="text-center text-muted-foreground text-sm md:text-base mb-8">
              Loyer mensuel hors charges. Le plafond intermédiaire, celui de la zone {zone}, est le même à {page.communes}. Les
              plafonds social et très social sont propres à {page.ville}.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-primary-dark text-primary-foreground text-left">
                    <th scope="col" className="p-3 sm:p-4">Niveau de loyer</th>
                    <th scope="col" className="p-3 sm:p-4">Plafond au m²</th>
                    <th scope="col" className="p-3 sm:p-4">T2 de 45 m²</th>
                    <th scope="col" className="p-3 sm:p-4">T3 de 65 m²</th>
                  </tr>
                </thead>
                <tbody>
                  {NIVEAUX.map((n) => (
                    <tr key={n.id} className="border-t border-border">
                      <th scope="row" className="p-3 sm:p-4 text-left font-semibold text-primary-dark">{n.label}</th>
                      <td className="p-3 sm:p-4">
                        {plafond(n.id).toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                      </td>
                      <td className="p-3 sm:p-4 font-semibold">{loyer(45, n.id)}</td>
                      <td className="p-3 sm:p-4 font-semibold">{loyer(65, n.id)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Les loyers des T2 et T3 tiennent compte du coefficient de surface. Montants arrondis à l'euro. Loyer
              intermédiaire : barème 2026 augmenté de 10 % pour les baux signés à partir du 31 décembre 2026. Social et très
              social : arrêté du 6 janvier 2026.
            </p>
            <div className="mt-8 p-6 rounded-2xl bg-card border border-border text-center">
              <p className="text-sm md:text-base text-foreground mb-4 max-w-[640px] mx-auto">
                Votre conseiller affine l'estimation selon votre situation fiscale, compare les trois niveaux de loyer et
                vous présente les programmes éligibles du moment à {page.ville} et dans l'agglomération.
              </p>
              <a
                href="#contact"
                className="inline-flex px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-md hover:bg-primary/85 transition-colors"
              >
                Recevoir mon analyse personnalisée
              </a>
            </div>
            <p className="text-sm text-center mt-6">
              <a href="/#reforme-2027" className="text-primary underline underline-offset-2">
                Ce que la loi de finances 2027 change pour le Jeanbrun
              </a>
            </p>
          </div>
        </section>

        <FAQSection titre={`Questions fréquentes sur le Jeanbrun à ${page.ville}`} items={page.faqs} />
        <ContactSection
          titre={`Recevez votre étude personnalisée à ${page.ville}`}
          texte="Analyse gratuite et sans engagement de votre situation et de votre projet."
        />
        <section className="w-full bg-background py-8">
          <div className="max-w-[900px] mx-auto px-6 text-xs text-muted-foreground space-y-2">
            <p>
              Informations et résultats donnés à titre indicatif. Ils ne constituent pas un conseil fiscal ou juridique. La
              doctrine administrative (BOFiP) peut préciser les modalités d'application.
            </p>
            <p>
              Sources :{" "}
              {page.sources.map((s, i) => (
                <span key={s.href}>
                  {i > 0 && " • "}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    {s.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default VilleLocale;
