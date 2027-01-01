import type { ZoneABC } from "./zonesABC";

export type NiveauLoyer = "intermediaire" | "social" | "tres_social";
export type PlafondsConventionnes = Record<Exclude<NiveauLoyer, "intermediaire">, number>;

/** Loyer intermédiaire mensuel par zone, en €/m² hors charges, avant coefficient de surface : barème 2026 + 10 % (loi n° 2026-1330, art. 24). À actualiser chaque année. */
export const PLAFONDS_LOYER_M2: Record<ZoneABC, number> = { "A bis": 21.68, A: 16.1, B1: 12.98, B2: 11.29, C: 11.29 };

let table: Promise<Record<string, [number, number]>> | undefined;

/**
 * Loyers social et très social 2026, fixés commune par commune (arrêté du 6 janvier 2026).
 * Fichier généré par scripts/plafonds-conventionnes.py du dépôt Polyvalence. Rend null si la commune est absente.
 */
export const plafondsConventionnes = async (insee: string): Promise<PlafondsConventionnes | null> => {
  table ??= fetch("/plafonds-conventionnes-2026.json").then((r) => {
    if (!r.ok) throw new Error(`Plafonds conventionnés : ${r.status}`);
    return r.json();
  });
  try {
    const p = (await table)[insee];
    return p ? { social: p[0], tres_social: p[1] } : null;
  } catch (e) {
    table = undefined;
    throw e;
  }
};
