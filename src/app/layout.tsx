import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVARYS | Technology & Business Solutions",
  description: "NOVARYS accompagne les entreprises et organisations avec des solutions technologiques, digitales et métier adaptées à leurs réalités.",
  applicationName: "NOVARYS",
  keywords: ["NOVARYS", "solutions technologiques", "développement web", "infrastructures réseaux", "transformation numérique", "Bénin"],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="fr"><body>{children}</body></html>;
}
