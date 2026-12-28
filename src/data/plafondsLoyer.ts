import type { ZoneABC } from "./zonesABC";

export type NiveauLoyer = "intermediaire" | "social" | "tres_social";

/** Plafonds de loyer mensuels 2026, en €/m² hors charges, avant coefficient de surface. À actualiser chaque année. */
export const PLAFONDS_LOYER_M2: Record<ZoneABC, Record<NiveauLoyer, number>> = {
  "A bis": { intermediaire: 19.71, social: 13.78, tres_social: 10.74 },
  A: { intermediaire: 14.64, social: 10.6, tres_social: 8.27 },
  B1: { intermediaire: 11.8, social: 9.13, tres_social: 7.11 },
  B2: { intermediaire: 10.26, social: 8.76, tres_social: 6.81 },
  C: { intermediaire: 10.26, social: 8.13, tres_social: 6.32 },
};
