# Offre Immo Decoder

Analyse une annonce immobilière en quelques secondes et génère un rapport d'investissement complet grâce à l'IA Claude (Anthropic).

Concu pour les marchés belge et français.

---

## Ce que ca fait

Colle n'importe quelle annonce immobilière (texte brut) et obtiens :

- **Données extraites** — prix, surface, localisation, charges, DPE, type de bien, nb de pièces
- **Rendement locatif** — loyer estimé, rendement brut/net, cashflow mensuel, hypothèses de calcul
- **Red flags** — risques identifiés avec niveau de sévérité (low / medium / high) + score de risque global
- **Résumé** — synthèse en langage clair pour un investisseur débutant, dans la langue de l'annonce

---

## Stack

- **Next.js 16** (App Router) + TypeScript
- **React 19**
- **SCSS** (modules)
- **Anthropic SDK** — modèle `claude-sonnet-4-5`

---

## Installation

```bash
npm install
```

Crée un fichier `.env.local` à la racine :

```env
ANTHROPIC_API_KEY=sk-ant-...
```

Lance le serveur de dev :

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

---

## Structure

```
app/
  page.tsx               # Page principale (UI)
  api/analyze/route.ts   # Route API — appelle Claude
components/
  ListingInput.tsx        # Textarea + bouton de soumission
  AnalysisCard.tsx        # Affichage des résultats
lib/
  prompts.ts             # Construction du prompt Claude
types/
  analysis.ts            # Types TypeScript (AnalysisResult, etc.)
```

---

## Lancer en prod

```bash
npm run build
npm start
```

> Pense à définir `ANTHROPIC_API_KEY` dans les variables d'environnement de ton hébergeur.
