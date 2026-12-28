import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";
import { getZoneByInsee } from "@/data/zonesABC";

type Commune = {
  nom: string;
  code: string;
  codesPostaux: string[];
  population: number;
  departement: { code: string; nom: string };
};

interface CityAutocompleteProps {
  id?: string;
  value: string;
  onChange: (city: string, codePostal?: string, codeInsee?: string) => void;
  placeholder?: string;
  className?: string;
}

export const CityAutocomplete = ({
  id,
  value,
  onChange,
  placeholder = "Rechercher une ville…",
  className,
}: CityAutocompleteProps) => {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<Commune[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [saisie, setSaisie] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Pas de nouvelle recherche quand le texte vient d'un choix dans la liste
    if (!saisie || query.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      // geo.api.gouv.fr reste parfois sans réponse : on abandonne au bout de 2 s et on réessaie
      for (let essai = 0; essai < 3 && !controller.signal.aborted; essai++) {
        const tentative = new AbortController();
        const abandonner = () => tentative.abort();
        const delai = setTimeout(abandonner, 2000);
        controller.signal.addEventListener("abort", abandonner);
        try {
          const res = await fetch(
            `https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(query)}&fields=nom,code,codesPostaux,population,departement&boost=population&limit=7`,
            { signal: tentative.signal },
          );
          const data: Commune[] = await res.json();
          setResults(data);
          setIsOpen(data.length > 0);
          return;
        } catch {
          // tentative suivante
        } finally {
          clearTimeout(delai);
        }
      }
    }, 250);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, saisie]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          id={id}
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            // Le texte tapé est transmis sans code Insee tant qu'aucune commune n'est choisie dans la liste
            onChange(e.target.value);
            setSaisie(true);
          }}
          placeholder={placeholder}
          className={`pl-9 ${className || ""}`}
        />
      </div>
      {isOpen && (
        <div className="absolute z-50 top-full mt-1 w-full bg-popover border border-border rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {results.map((c) => (
            <button
              key={c.code}
              type="button"
              className="w-full text-left px-3 py-2.5 text-sm hover:bg-accent/20 transition-colors flex items-center gap-2"
              onClick={() => {
                const label = `${c.nom} (${c.codesPostaux[0] || c.departement.code})`;
                setSaisie(false);
                setQuery(label);
                onChange(c.nom, c.codesPostaux[0], c.code);
                setIsOpen(false);
              }}
            >
              <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              <div>
                <span className="block text-foreground font-medium">{c.nom}</span>
                <span className="text-muted-foreground text-xs">{c.codesPostaux[0] || c.departement.code}</span>
              </div>
              <span className="text-xs text-muted-foreground text-center leading-relaxed ml-auto">
                Zone {getZoneByInsee(c.code)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
