
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation",

  description:
    "Consultez les conditions générales d'utilisation de Zoove, la plateforme de services pour animaux destinée aux propriétaires et aux professionnels animaliers.",

  alternates: {
    canonical: "/terms",
  },

  openGraph: {
    title: "Conditions générales d'utilisation | Zoove",

    description:
      "Découvrez les règles, droits et obligations liés à l'utilisation de Zoove pour les propriétaires d'animaux et les professionnels.",

    type: "website",
    url: "/terms",
    siteName: "Zoove",
    locale: "fr_FR",
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

