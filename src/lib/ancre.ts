import { useLocation } from "react-router-dom";

const SECTIONS_LOCALES = ["simulateur", "plafonds", "contact", "faq"];

/** Lien vers une section : dans la page si elle y figure, sinon sur l'accueil. */
export const useAncre = () => {
  const { pathname } = useLocation();
  const locale = /^\/(chartres|metz)\/?$/.test(pathname);
  return (id: string) => (pathname === "/" || (locale && SECTIONS_LOCALES.includes(id)) ? `#${id}` : `/#${id}`);
};
