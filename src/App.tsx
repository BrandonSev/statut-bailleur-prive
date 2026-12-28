import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import CGU from "./pages/CGU";
import VilleLocale from "./pages/VilleLocale";
import { PAGES_LOCALES } from "./data/pagesLocales";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const RetourEnHaut = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const cible = hash && document.getElementById(hash.slice(1));
    if (cible) cible.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <RetourEnHaut />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/politique-de-confidentialite" element={<PolitiqueConfidentialite />} />
        <Route path="/cgu" element={<CGU />} />
        {PAGES_LOCALES.map((p) => (
          <Route key={p.slug} path={`/${p.slug}`} element={<VilleLocale page={p} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
