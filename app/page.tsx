// app/page.tsx
"use client";

import { useState } from "react";
import ListingInput from "@/components/ListingInput";
import AnalysisCard from "@/components/AnalysisCard";
import { AnalysisResult } from "@/types/analysis";
import styles from "./page.module.scss";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (listing: string) => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listing }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Une erreur est survenue. Réessaie.");
        return;
      }

      setResult(data);
    } catch {
      setError("Impossible de contacter le serveur. Vérifie ta connexion.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Offre Immo Decoder</h1>
        <p className={styles.subtitle}>
          Colle une annonce immobilière et obtiens une analyse investissement complète en quelques secondes.
        </p>
      </header>

      <main className={styles.main}>
        <ListingInput onSubmit={handleAnalyze} isLoading={isLoading} />

        {error && <div className={styles.error}>{error}</div>}

        {isLoading && (
          <div className={styles.loading}>
            <div className={styles.spinner} />
            <span>Analyse en cours…</span>
          </div>
        )}

        {result && !isLoading && <AnalysisCard data={result} />}
      </main>
    </div>
  );
}
