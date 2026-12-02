
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contactez-nous",

  description:
    "Une question sur Zoove ? Contactez notre équipe à Marseille. Nous accompagnons les propriétaires d'animaux et les professionnels animaliers.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contactez-nous | Zoove",

    description:
      "Une question, un besoin d'assistance ou une proposition de partenariat ? Contactez l'équipe Zoove.",

    type: "website",
    url: "/contact",
    siteName: "Zoove",
    locale: "fr_FR",
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

