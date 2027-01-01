import { afterEach, describe, expect, it, vi } from "vitest";
import { calculer, economieTotale } from "@/components/SimulateurSection";
import { PLAFONDS_LOYER_M2, plafondsConventionnes } from "@/data/plafondsLoyer";
import { PAGES_LOCALES } from "@/data/pagesLocales";
import { getZoneByInsee } from "@/data/zonesABC";
import plafonds2026 from "../../public/plafonds-conventionnes-2026.json";
import { envoyerDemande } from "@/lib/envoyerDemande";

describe("simulateur, règles 2027", () => {
  it("applique le plafond de loyer 2026 + 10 % et le coefficient de surface", () => {
    // B1, 45 m² : 0,7 + 19/45 = 1,12 ; 12,98 × 1,12 = 14,54 ; × 45 × 12
    expect(calculer(200000, 45, PLAFONDS_LOYER_M2.B1, "intermediaire", 30).loyerAnnuel).toBe(7852);
  });
  it("plafonne l'amortissement annuel à 10 000 €", () => {
    expect(calculer(200000, 45, PLAFONDS_LOYER_M2.B1, "intermediaire", 30).amortissementAnnuel).toBe(5600);
    expect(calculer(400000, 80, PLAFONDS_LOYER_M2.B1, "intermediaire", 30).amortissementAnnuel).toBe(10000);
  });
  it("plafonne aussi l'économie sur la durée totale", () => {
    expect(economieTotale(200000, "intermediaire", 30)).toBe(75520);
    expect(economieTotale(1000000, "intermediaire", 30)).toBe(134520);
  });
  it("applique en social le plafond de la commune, pas celui de la zone", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => plafonds2026 }));
    const chartres = await plafondsConventionnes("28085");
    expect(chartres).toEqual({ social: 8.29, tres_social: 6.51 });
    // 0,7 + 19/45 = 1,12 ; 8,29 × 1,12 × 45 × 12, sans arrondi du loyer au m²
    expect(calculer(200000, 45, chartres!.social, "social", 30).loyerAnnuel).toBe(5014);
    // Exemple du BOFiP, BOI-IR-RICI-400-20-30 § 140 : 7,28 × 1,2 × 29 = 253,344 par mois
    expect(calculer(200000, 29, 7.28, "social", 30).loyerAnnuel).toBe(3040);
    expect(await plafondsConventionnes("75056")).toBeNull(); // Paris : fixé par arrondissement
    vi.unstubAllGlobals();
  });
  it("affiche sur les pages locales les plafonds de l'arrêté", () => {
    for (const p of PAGES_LOCALES)
      expect(Object.values(p.loyersConventionnes)).toEqual((plafonds2026 as unknown as Record<string, number[]>)[p.insee]);
  });
  it("classe Alfortville en A bis", () => expect(getZoneByInsee("94002")).toBe("A bis"));
});

describe("envoi du formulaire", () => {
  const demande = { civilite: "Mme", nom: "Test", prenom: "Test", email: "t@example.com", telephone: "0600000000", ville: "Chartres", code_postal: "28000" };
  afterEach(() => vi.unstubAllGlobals());

  it("refuse avant l'envoi une demande sans civilité ou sans ville", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    await expect(envoyerDemande({ ...demande, civilite: "" })).rejects.toThrow("civilité");
    await expect(envoyerDemande({ ...demande, ville: " " })).rejects.toThrow("ville");
    expect(fetch).not.toHaveBeenCalled();
  });
  it("signale un échec même si la réponse est 200", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: false }) }));
    await expect(envoyerDemande(demande)).rejects.toThrow("n'a pas pu être envoyée");
  });
  it("aboutit quand l'API confirme", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
    await expect(envoyerDemande(demande)).resolves.toBeUndefined();
  });
  it("retrouve le code postal d'une ville tapée à la main", async () => {
    const fetch = vi.fn(async (url: string) => ({
      ok: true,
      json: async () => (url.includes("geo.api") ? [{ nom: "Saint-Étienne", codesPostaux: ["42000"] }] : { success: true }),
    }));
    vi.stubGlobal("fetch", fetch);
    vi.stubGlobal("AbortSignal", { timeout: () => undefined }); // absent de jsdom
    await envoyerDemande({ ...demande, ville: "saint etienne", code_postal: "" });
    const [, options] = fetch.mock.calls[1] as unknown as [string, RequestInit];
    expect(JSON.parse(options.body as string).code_postal).toBe("42000");
  });
  it("réessaie quand le service des villes ne répond pas", async () => {
    let essais = 0;
    const fetch = vi.fn(async (url: string) => {
      if (url.includes("geo.api") && ++essais < 3) throw new Error("sans réponse");
      return { ok: true, json: async () => (url.includes("geo.api") ? [{ nom: "Metz", codesPostaux: ["57000"] }] : { success: true }) };
    });
    vi.stubGlobal("fetch", fetch);
    vi.stubGlobal("AbortSignal", { timeout: () => undefined });
    await envoyerDemande({ ...demande, ville: "Metz", code_postal: "" });
    const [, options] = fetch.mock.calls[3] as unknown as [string, RequestInit];
    expect(JSON.parse(options.body as string).code_postal).toBe("57000");
  });
});
