
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mentions légales",

  description:
    "Consultez les mentions légales de Zoove : informations relatives à l'éditeur, à l'hébergement et à l'utilisation de la plateforme de services pour animaux.",

  alternates: {
    canonical: "/legal",
  },

  openGraph: {
    title: "Mentions légales | Zoove",

    description:
      "Retrouvez les informations légales relatives au site et à la plateforme Zoove.",

    type: "website",
    url: "/legal",
    siteName: "Zoove",
    locale: "fr_FR",
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

