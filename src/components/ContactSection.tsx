import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle, Shield, Clock, Lock } from "lucide-react";
import { CityAutocomplete } from "./CityAutocomplete";
import { envoyerDemande } from "@/lib/envoyerDemande";

interface ContactSectionProps {
  titre?: string;
  texte?: string;
}

export const ContactSection = ({
  titre = "Recevez votre étude personnalisée",
  texte = "Analyse gratuite et sans engagement de votre situation patrimoniale.",
}: ContactSectionProps) => {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [form, setForm] = useState({
    civilite: "",
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    ville: "",
    code_postal: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;

    setIsLoading(true);
    setApiError(null);

    try {
      await envoyerDemande(form);
      setSubmitted(true);
    } catch (err) {
      setApiError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setConsent(false);
    setApiError(null);
    setForm({ civilite: "", nom: "", prenom: "", email: "", telephone: "", ville: "", code_postal: "" });
  };

  return (
    <section id="contact" className="w-full bg-trust-light py-16 md:py-20">
      <div className="max-w-[900px] mx-auto px-6">
        {submitted ? (
          <div className="flex flex-col items-center py-8 gap-4 text-center">
            <CheckCircle className="w-14 h-14 text-primary" />
            <h3 className="text-xl font-bold text-primary-dark">Demande envoyée !</h3>
            <p className="text-sm text-muted-foreground">
              Un conseiller vous recontactera sous 24 à 48 h pour une étude personnalisée.
            </p>
            <button
              onClick={handleReset}
              className="mt-2 px-6 py-2 rounded-xl text-primary-foreground text-sm font-semibold bg-primary hover:bg-primary/90 transition-colors"
            >
              Nouvelle demande
            </button>
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-primary-dark">
                {titre}
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                {texte}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="max-w-[500px] mx-auto space-y-4">
              <div className="space-y-1.5">
                <Label className="text-foreground">Civilité</Label>
                <div className="flex gap-3">
                  {["M.", "Mme"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={form.civilite === c}
                      onClick={() => setForm({ ...form, civilite: c })}
                      className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                        form.civilite === c
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border text-foreground hover:bg-accent/20"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor={`${id}-nom`} className="text-foreground">Nom</Label>
                  <Input
                    required
                    id={`${id}-nom`}
                    autoComplete="family-name"
                    value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })}
                    className="border-border focus-visible:ring-ring"
                    placeholder="Votre nom"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor={`${id}-prenom`} className="text-foreground">Prénom</Label>
                  <Input
                    required
                    id={`${id}-prenom`}
                    autoComplete="given-name"
                    value={form.prenom}
                    onChange={(e) => setForm({ ...form, prenom: e.target.value })}
                    className="border-border focus-visible:ring-ring"
                    placeholder="Votre prénom"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor={`${id}-email`} className="text-foreground">Email</Label>
                <Input
                  required
                  type="email"
                  id={`${id}-email`}
                    autoComplete="email"
                    value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="border-border focus-visible:ring-ring"
                  placeholder="votre@email.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor={`${id}-telephone`} className="text-foreground">Téléphone</Label>
                <Input
                  required
                  type="tel"
                  id={`${id}-telephone`}
                    autoComplete="tel"
                    value={form.telephone}
                  onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                  className="border-border focus-visible:ring-ring"
                  placeholder="06 12 34 56 78"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor={`${id}-ville`} className="text-foreground">Votre ville</Label>
                <CityAutocomplete
                  id={`${id}-ville`}
                  value={form.ville}
                  onChange={(city, cp) => setForm({ ...form, ville: city, code_postal: cp ?? "" })}
                  placeholder="Rechercher une ville…"
                  className="h-9 text-base md:text-sm"
                />
              </div>

              <div className="flex items-start gap-2 pt-1">
                <Checkbox
                  id={`${id}-consent`}
                  checked={consent}
                  onCheckedChange={(v) => setConsent(v === true)}
                  className="mt-0.5 border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <label htmlFor={`${id}-consent`} className="text-xs text-muted-foreground leading-tight cursor-pointer">
                  J'accepte que mes données soient utilisées afin d'être recontacté(e) dans le cadre de ma demande.{" "}
                  <a href="/politique-de-confidentialite/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Politique de confidentialité</a>
                </label>
              </div>

              {apiError && <p role="alert" className="text-xs text-destructive text-center">{apiError}</p>}

              <button
                type="submit"
                disabled={!consent || isLoading}
                className="w-full py-3 rounded-xl text-primary-foreground font-semibold text-sm transition-opacity disabled:opacity-40 bg-primary hover:bg-primary/85"
              >
                {isLoading ? "Envoi en cours…" : "Envoyer ma demande"}
              </button>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" /> Données strictement confidentielles
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Aucune revente de données
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Réponse sous 24 à 48 h
                </span>
              </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
};
