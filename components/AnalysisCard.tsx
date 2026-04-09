// components/AnalysisCard.tsx
import { AnalysisResult } from "@/types/analysis";
import styles from "./AnalysisCard.module.scss";

interface Props {
  data: AnalysisResult;
}

const severityLabel: Record<string, string> = {
  low: "Faible",
  medium: "Moyen",
  high: "Élevé",
};

function fmt(val: number | null, unit = "€"): string {
  if (val === null) return "—";
  return `${val.toLocaleString("fr-BE")} ${unit}`;
}

function fmtPct(val: number | null): string {
  if (val === null) return "—";
  return `${val.toFixed(2)} %`;
}

export default function AnalysisCard({ data }: Props) {
  const { extracted, yield: yld, red_flags, summary } = data;

  return (
    <div className={styles.card}>
      {/* Summary */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Résumé</h2>
        <p className={styles.summary}>{summary}</p>
      </section>

      {/* Extracted data */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Données extraites</h2>
        <div className={styles.grid}>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Prix</span>
            <span className={styles.dataValue}>{fmt(extracted.price)}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Surface</span>
            <span className={styles.dataValue}>{fmt(extracted.surface, "m²")}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Localisation</span>
            <span className={styles.dataValue}>{extracted.location ?? "—"}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Type</span>
            <span className={styles.dataValue}>{extracted.type ?? "—"}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Pièces</span>
            <span className={styles.dataValue}>{extracted.rooms ?? "—"}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Charges</span>
            <span className={styles.dataValue}>{fmt(extracted.charges, "€/mois")}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>DPE</span>
            <span className={`${styles.dataValue} ${styles[`dpe${extracted.dpe ?? ""}`]}`}>
              {extracted.dpe ?? "—"}
            </span>
          </div>
        </div>
      </section>

      {/* Yield */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Rendement locatif estimé</h2>
        <div className={styles.grid}>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Loyer estimé</span>
            <span className={styles.dataValue}>{fmt(yld.estimated_rent, "€/mois")}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Rendement brut</span>
            <span className={styles.dataValue}>{fmtPct(yld.gross_yield)}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Rendement net</span>
            <span className={styles.dataValue}>{fmtPct(yld.net_yield)}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Cashflow mensuel</span>
            <span
              className={`${styles.dataValue} ${
                yld.monthly_cashflow !== null && yld.monthly_cashflow >= 0
                  ? styles.positive
                  : styles.negative
              }`}
            >
              {fmt(yld.monthly_cashflow, "€/mois")}
            </span>
          </div>
        </div>
        {yld.assumptions.length > 0 && (
          <div className={styles.assumptions}>
            <span className={styles.assumptionsTitle}>Hypothèses :</span>
            <ul>
              {yld.assumptions.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Red Flags */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          Points de vigilance{" "}
          <span className={`${styles.scoreChip} ${styles[`score${Math.ceil(red_flags.score / 3)}`]}`}>
            {red_flags.score}/10
          </span>
        </h2>
        {red_flags.items.length === 0 ? (
          <p className={styles.noFlags}>Aucun point de vigilance détecté.</p>
        ) : (
          <ul className={styles.flagList}>
            {red_flags.items.map((item, i) => (
              <li key={i} className={`${styles.flagItem} ${styles[item.severity]}`}>
                <span className={styles.flagSeverity}>{severityLabel[item.severity]}</span>
                <span className={styles.flagLabel}>{item.label}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
