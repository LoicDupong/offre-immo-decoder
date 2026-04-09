// components/ListingInput.tsx
"use client";

import { useState } from "react";
import styles from "./ListingInput.module.scss";

interface Props {
  onSubmit: (listing: string) => void;
  isLoading: boolean;
}

export default function ListingInput({ onSubmit, isLoading }: Props) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length >= 20) {
      onSubmit(text.trim());
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="listing">
        Colle ton annonce immobilière ici
      </label>
      <textarea
        id="listing"
        className={styles.textarea}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ex: Appartement 2 pièces, 48m², Liège centre, 135 000€, charges 90€/mois, DPE C..."
        rows={8}
        disabled={isLoading}
      />
      <button
        type="submit"
        className={styles.button}
        disabled={isLoading || text.trim().length < 20}
      >
        {isLoading ? "Analyse en cours..." : "Analyser l'annonce"}
      </button>
    </form>
  );
}
