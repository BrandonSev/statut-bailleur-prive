import { MapPin } from "lucide-react";
import { PAGES_LOCALES } from "@/data/pagesLocales";

export const VillesSection = () => (
  <section id="villes" className="w-full bg-background pt-16 md:pt-20">
    <div className="container mx-auto px-6">
      <h2 className="text-2xl md:text-3xl font-bold mb-2 text-primary-dark">Investir en Jeanbrun à Chartres ou à Metz</h2>
      <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl">
        Loyers plafonnés, chiffres du marché locatif et simulateur déjà réglé sur la ville.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {PAGES_LOCALES.map((p) => (
          <a
            key={p.slug}
            href={`/${p.slug}/`}
            className="group block p-6 rounded-2xl border border-border bg-card shadow-sm hover:border-primary transition-colors"
          >
            <h3 className="flex items-center gap-2 text-lg font-bold text-primary mb-4">
              <MapPin className="w-5 h-5" aria-hidden="true" />
              Investir à {p.ville}
            </h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground mb-4">
              {p.chiffres.map((c) => (
                <li key={c.texte}>
                  <strong className="text-foreground">{c.valeur}</strong> {c.texte}
                </li>
              ))}
            </ul>
            <span className="text-sm font-semibold text-primary group-hover:underline">Voir les loyers et simuler à {p.ville}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
);
