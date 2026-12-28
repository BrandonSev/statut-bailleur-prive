import type { ZoneABC } from "./zonesABC";

export type NiveauLoyer = "intermediaire" | "social" | "tres_social";
export type PlafondsConventionnes = Record<Exclude<NiveauLoyer, "intermediaire">, number>;

/** Loyer intermédiaire mensuel 2026 par zone, en €/m² hors charges, avant coefficient de surface. À actualiser chaque année. */
export const PLAFONDS_LOYER_M2: Record<ZoneABC, number> = { "A bis": 19.71, A: 14.64, B1: 11.8, B2: 10.26, C: 10.26 };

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
