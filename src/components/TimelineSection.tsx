import { FileText, Gavel, Check, Clock, Landmark, Scale } from "lucide-react";

const steps = [
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Présentation du dispositif",
    text: "Le dispositif Jeanbrun a été présenté par le Gouvernement à l'automne 2025, pour relancer l'investissement locatif.",
    done: true,
  },
  {
    icon: <Gavel className="w-5 h-5" />,
    title: "Examen parlementaire",
    text: "Le texte a été débattu au Parlement pendant l'hiver 2025-2026, avec le budget 2026.",
    done: true,
  },
  {
    icon: <Check className="w-5 h-5" />,
    title: "Adoption",
    text: "Le dispositif a été adopté définitivement avec la loi de finances pour 2026, promulguée le 19 février 2026.",
    done: true,
  },
  {
    icon: <Landmark className="w-5 h-5" />,
    title: "Promulgation & entrée en vigueur",
    text: "Le dispositif est entré en vigueur le 21 février 2026, au lendemain de la publication de la loi de finances 2026 au Journal Officiel.",
    done: true,
  },
  {
    icon: <Scale className="w-5 h-5" />,
    title: "Réforme 2027",
    text: "La loi de finances pour 2027 a été promulguée le 30 décembre 2026 et publiée au Journal officiel le 31 décembre. Elle ajoute la TVA à 10 % et relève les plafonds.",
    done: true,
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Doctrine administrative (BOFiP)",
    text: "Au 31 décembre 2026, le BOFiP ne contient pas encore de commentaires sur le dispositif. Le ministère du Logement répond aux questions pratiques sur son site et a confirmé le 8 décembre le cumul avec le LLI, sous réserve des conditions de chaque régime. La TVA à 10 % du LLI est réservée aux personnes morales : un particulier qui achète en direct relève de la TVA à 10 % propre au Jeanbrun, à partir du 1er janvier 2027.",
    done: false,
  },
];

export const TimelineSection = () => {
  const lastDoneIndex = steps.reduce((acc, step, i) => (step.done ? i : acc), -1);
  // La ligne va de 8.33% à 91.67% (left-[8.33%] right-[8.33%])
  // On calcule jusqu'où le faisceau doit aller (jusqu'à la dernière étape "done")
  const lineStart = 8.33;
  const lineEnd = 91.67;
  const lineWidth = lineEnd - lineStart;
  // Position de chaque étape sur la ligne (en % de la ligne totale)
  const stepPositions = steps.map((_, i) => (i / (steps.length - 1)) * lineWidth);
  const beamEndPercent =
    lastDoneIndex < steps.length - 1
      ? (stepPositions[lastDoneIndex] + stepPositions[lastDoneIndex + 1]) / 2
      : stepPositions[lastDoneIndex];

  return (
    <section id="timeline" className="py-12 md:py-16 bg-secondary">
      <div className="container mx-auto px-6">
        <h2 className="text-xl md:text-2xl font-semibold text-foreground text-center mb-10">
          Chronologie du dispositif Jeanbrun
        </h2>
        {/* Desktop horizontal */}
        <div className="hidden lg:grid grid-cols-6 gap-0 relative mb-8">
          {/* Connecting line */}
          <div className="absolute top-5 left-[8.33%] right-[8.33%] h-px bg-border" />

          {/* Beam animation */}
          <div
            className="absolute top-5 overflow-hidden"
            style={{
              left: `${lineStart}%`,
              width: `${beamEndPercent}%`,
              height: "1px",
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to right, transparent, hsl(var(--primary)), transparent)",
                width: "60px",
                height: "3px",
                top: "-1px",
                animation: "beam-travel 2s ease-in-out infinite",
              }}
            />
          </div>

          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center relative z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                  step.done
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground border border-border"
                } ${i === 3 && "!bg-green-500"}`}
              >
                {step.icon}
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1.5 leading-tight max-w-[180px]">{step.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px]">{step.text}</p>
            </div>
          ))}
        </div>
        {/* Mobile vertical */}
        <div className="lg:hidden space-y-0 mb-8 relative">
          {steps.map((step, i) => (
            <div key={i} className="flex items-start gap-3 relative">
              {/* Ligne verticale entre les étapes */}
              {i < steps.length - 1 && (
                <div className="absolute left-[17px] top-9 w-px bg-border" style={{ height: "calc(100% - 4px)" }} />
              )}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 relative z-10 ${
                  step.done
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground border border-border"
                } ${i === 3 && "!bg-green-500"}`}
              >
                {step.icon}
              </div>
              <div className="pt-1 pb-5">
                <h3 className="text-sm font-semibold text-foreground mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Disclaimer */}
        <div className="border border-border rounded-lg px-5 py-4 bg-background">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            Le dispositif Jeanbrun est entré en vigueur le 21 février 2026, suite à la publication de la loi de finances
            2026 au Journal officiel. Il est amélioré par la loi de finances 2027. <br />
            Il n'est pas conditionné à la publication de décrets d’application pour être applicable, mais des
            précisions pratiques sont encore attendues dans la doctrine administrative (BOFiP).
          </p>
        </div>
      </div>

      <style>{`
        @keyframes beam-travel {
          0% {
            left: -60px;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            left: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};
