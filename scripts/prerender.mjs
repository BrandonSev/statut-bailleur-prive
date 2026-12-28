// Après le build : écrit le HTML complet de chaque page, pour les moteurs de recherche
// et pour que les pages légales s'ouvrent en accès direct quel que soit le serveur.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { faqs, PAGES_LOCALES, render } from "../dist-ssr/entry-server.js";

const SITE = "https://statut-du-bailleur.fr";
const modele = readFileSync("dist/index.html", "utf8");

const remplacer = (html, motif, valeur) => {
  if (!motif.test(html)) throw new Error(`Introuvable dans index.html : ${motif}`);
  return html.replace(motif, () => valeur);
};

const page = (url, fichier, titre, description) => {
  let html = remplacer(modele, /<div id="root"><\/div>/, `<div id="root">${render(url)}</div>`);
  if (titre) {
    html = remplacer(html, /<title>[^<]*<\/title>/, `<title>${titre}</title>`);
    html = remplacer(html, /(?<=<meta\s+name="description"\s+content=")[^"]*/, description);
    html = remplacer(html, /(?<=<meta property="og:title" content=")[^"]*/, titre);
    html = remplacer(html, /(?<=<meta\s+property="og:description"\s+content=")[^"]*/, description);
    html = remplacer(html, /(?<=<link rel="canonical" href=")[^"]*/, SITE + url);
    html = remplacer(html, /(?<=<meta property="og:url" content=")[^"]*/, SITE + url);
  }
  writeFileSync(`dist/${fichier}`, html);
};

const legale = (nom, titre, description) => {
  mkdirSync(`dist/${nom}`, { recursive: true });
  page(`/${nom}/`, `${nom}/index.html`, `${titre} | Statut du bailleur privé`, description);
};

const ajouterFaq = (fichier, questions) => {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const html = readFileSync(`dist/${fichier}`, "utf8");
  const script = `<script type="application/ld+json">${JSON.stringify(faq).replace(/</g, "\\u003c")}</script></head>`;
  writeFileSync(`dist/${fichier}`, remplacer(html, /<\/head>/, script));
};

page("/", "index.html");
ajouterFaq("index.html", faqs);

for (const p of PAGES_LOCALES) {
  mkdirSync(`dist/${p.slug}`, { recursive: true });
  page(`/${p.slug}/`, `${p.slug}/index.html`, p.titre, p.description);
  ajouterFaq(`${p.slug}/index.html`, p.faqs);
}

legale("mentions-legales", "Mentions légales", "Éditeur, hébergeur et informations légales du site statut-du-bailleur.fr.");
legale("politique-de-confidentialite", "Politique de confidentialité et cookies", "Données collectées par statut-du-bailleur.fr, durée de conservation et droits des utilisateurs.");
legale("cgu", "Conditions générales d'utilisation", "Conditions d'utilisation du site statut-du-bailleur.fr et de son simulateur.");
page("/404", "404.html", "Page introuvable | Statut du bailleur privé", "Cette page n'existe pas ou a été déplacée.");

rmSync("dist-ssr", { recursive: true });
