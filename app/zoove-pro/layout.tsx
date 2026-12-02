
import type { Metadata, Viewport } from "next";
import ZooveProTracking from "@/components/ZooveProTracking";

export const metadata: Metadata = {
  title: "Logiciel de gestion pour professionnels animaliers",

  description:
    "Développez votre activité avec Zoove Pro : réservation en ligne, agenda, gestion des clients, prestations, collaborateurs et statistiques.",

  alternates: {
    canonical: "/zoove-pro",
  },

  openGraph: {
    title: "Zoove Pro – Développez votre activité animalière",

    description:
      "Une solution de gestion et de réservation pour les toiletteurs, vétérinaires, pet sitters et autres professionnels animaliers.",

    type: "website",
    url: "/zoove-pro",
    siteName: "Zoove",
    locale: "fr_FR",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function ZooveProLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <ZooveProTracking />
    </>
  );
}
