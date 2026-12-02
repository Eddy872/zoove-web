
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Politique de confidentialité",

  description:
    "Découvrez comment Zoove collecte, utilise et protège vos données personnelles sur son site internet, sa webapp et son application mobile iOS.",

  alternates: {
    canonical: "/privacy",
  },

  openGraph: {
    title: "Politique de confidentialité | Zoove",

    description:
      "Retrouvez les engagements de Zoove concernant la protection de vos données personnelles, votre vie privée et vos droits.",

    type: "website",
    url: "/privacy",
    siteName: "Zoove",
    locale: "fr_FR",
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

