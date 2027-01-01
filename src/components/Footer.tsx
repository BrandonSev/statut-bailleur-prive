import { useState } from "react";
import { ContactModal } from "./ContactModal";
import { useAncre } from "@/lib/ancre";

export const Footer = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const ancre = useAncre();

  const navLinks = [
    { label: "Simulateur fiscal", href: "#simulateur" },
    { label: "Réforme 2027", href: "#reforme-2027" },
    { label: "Plafonds de loyers & amortissement", href: "#plafonds" },
    { label: "Jeanbrun vs Pinel", href: "#comparatif" },
    { label: "FAQ", href: "#faq" },
    { label: "Étude personnalisée", href: "#contact" },
    { label: "Investir à Chartres", href: "/chartres/" },
    { label: "Investir à Metz", href: "/metz/" },
  ];

  return (
    <footer
      className="text-white/90"
      style={{ background: "linear-gradient(135deg, #1346a8 0%, #1a6bb5 50%, #0ea5b0 100%)" }}
    >
      <div className="container mx-auto px-6 py-12 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 text-sm md:justify-items-center">
          {/* Col 1 — À propos */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3 leading-snug">
              Statut du bailleur privé (dispositif Jeanbrun) – Amortissement fiscal immobilier 2027
              <br />
              <span className="font-normal text-white/60 text-xs">
                Mesure du plan de relance logement intégrée à la loi de finances 2026 (article 47)
              </span>
            </h4>
            <p className="text-white/50 text-xs leading-relaxed mb-3">
              Plateforme d’information et de simulation dédiée au statut du bailleur privé (dispositif Jeanbrun),
              instauré par la loi de finances 2026. Outil pédagogique et stratégique destiné aux investisseurs
              souhaitant optimiser la fiscalité de leurs revenus locatifs dans le neuf.
            </p>
            <a
              href="#simulateur"
              className="text-primary-light text-xs underline underline-offset-2 hover:text-white transition-colors"
            >
              En savoir plus
            </a>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">Navigation</h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href.startsWith("#") ? ancre(link.href.slice(1)) : link.href}
                  className="text-white/50 text-xs hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3 — Juridique */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">Cadre réglementaire & informations légales</h4>
            <ul className="text-white/50 text-xs space-y-1.5 mb-4 leading-relaxed">
              <li>• Dispositif instauré par la loi n°2026-103 du 19 février 2026 (article 47), modifié par la loi n°2026-1330 du 30 décembre 2026</li>
              <li>• Applicable aux acquisitions réalisées entre le 21 février 2026 et le 31 décembre 2028</li>
              <li>• Modalités pratiques à vérifier dans la doctrine administrative (BOFiP)</li>
              <li>• Simulations fournies à titre indicatif et non contractuel</li>
            </ul>
            <div className="flex flex-col gap-1.5">
              {[
                { label: "Mentions légales", href: "/mentions-legales/" },
                { label: "Politique de confidentialité", href: "/politique-de-confidentialite/" },
                { label: "CGU", href: "/cgu/" },
              ].map((t) => (
                <a key={t.label} href={t.href} className="text-white/40 text-xs hover:text-white/70 transition-colors">
                  {t.label}
                </a>
              ))}
            </div>
            <p className="text-white/50 text-xs space-y-1.5 mt-4 leading-relaxed">
              Les informations présentées ne constituent ni un conseil fiscal ni un conseil juridique personnalisé.
            </p>
          </div>

          {/* Col 4 — CTA */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">Recevez votre analyse fiscale personnalisée</h4>
            <p className="text-white/50 text-xs mb-4">
              Analyse personnalisée basée sur votre situation fiscale et patrimoniale.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="w-full py-2.5 rounded-xl text-white text-xs font-semibold bg-primary hover:bg-primary/80 transition-colors mb-3"
            >
              Obtenir mon étude fiscale personnalisée
            </button>
            <ul className="text-white/40 text-[11px] space-y-1">
              <li>✓ Réponse sous 24 à 48 h</li>
              <li>✓ Conseiller dédié</li>
              <li>✓ Aucune obligation d’investissement</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bas de footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5 text-center space-y-1.5">
          <p className="text-white/40 text-xs">Site édité par Polyvalence Immobilier</p>
          <p className="text-white/40 text-xs">© 2026 Polyvalence Immobilier – Tous droits réservés</p>
          <p className="text-white/30 text-[11px]">
            Plateforme dédiée au statut du bailleur privé (dispositif Jeanbrun), instauré par la loi de finances 2026
            (article 47).
          </p>
          <p className="text-white/20 text-[10px]">
            Amortissement fiscal immobilier 2027 · Investissement locatif neuf · Alternative au Pinel
          </p>
        </div>
      </div>

      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </footer>
  );
};
