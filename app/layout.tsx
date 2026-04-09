// app/layout.tsx
import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Offre Immo Decoder",
  description: "Analyse instantanée d'annonces immobilières pour investisseurs débutants",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
