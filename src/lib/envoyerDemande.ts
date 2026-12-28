export interface Demande {
  civilite: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  ville: string;
  code_postal: string;
}

const MESSAGE_ECHEC =
  "Votre demande n'a pas pu être envoyée. Réessayez ou écrivez-nous à info@polyvalence-immobilier.fr.";

const simplifier = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, " ")
    .trim()
    .toLowerCase();

/** Code postal d'une ville tapée sans être choisie dans la liste : le CRM s'en sert pour attribuer l'agence. */
const trouverCodePostal = async (ville: string): Promise<string> => {
  const saisi = ville.match(/\b\d{5}\b/);
  if (saisi) return saisi[0];
  // Le service reste parfois sans réponse : trois essais courts, puis la demande part quand même
  for (let essai = 0; essai < 3; essai++) {
    try {
      const res = await fetch(
        `https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(ville)}&fields=nom,codesPostaux&boost=population&limit=1`,
        { signal: AbortSignal.timeout(1500) },
      );
      const [commune] = await res.json();
      return commune && simplifier(commune.nom) === simplifier(ville) ? commune.codesPostaux[0] : "";
    } catch {
      // essai suivant
    }
  }
  return "";
};

/** Envoie la demande au CRM. Lève une Error dont le message est affichable au visiteur. */
export const envoyerDemande = async (demande: Demande): Promise<void> => {
  // L'API refuse une demande sans civilité ni ville : le dire avant l'envoi
  if (!demande.civilite) throw new Error("Indiquez votre civilité (M. ou Mme).");
  if (!demande.ville.trim()) throw new Error("Indiquez votre ville.");

  const code_postal = demande.code_postal || (await trouverCodePostal(demande.ville.trim()));

  let succes = false;
  try {
    const response = await fetch("https://www.polyvalence-immobilier.fr/api/jeanbrun/documentation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer 9mryHcd5j8vLBfMo4H3Ab9kPLX6l85Eu2dkXviesymGY9wMLURpOWvv3PLTMlG3T",
      },
      body: JSON.stringify({ ...demande, code_postal }),
    });
    succes = response.ok && (await response.json()).success === true;
  } catch {
    // réseau coupé ou réponse illisible : même message
  }
  if (!succes) throw new Error(MESSAGE_ECHEC);
};
