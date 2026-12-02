
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Trouvez un professionnel pour votre animal",

  description:
    "Trouvez un toiletteur, un vétérinaire, un pet sitter, un éducateur canin ou un autre professionnel animalier près de chez vous et réservez avec Zoove.",

  alternates: {
    canonical: "/professionals",
  },

  openGraph: {
    title: "Trouvez un professionnel pour votre animal | Zoove",

    description:
      "Découvrez les professionnels animaliers référencés sur Zoove, consultez leurs prestations et prenez rendez-vous.",

    type: "website",
    url: "/professionals",
    siteName: "Zoove",
    locale: "fr_FR",
  },

  robots: {
    index: true,
    follow: true,
  },
}

export default function ProfessionalsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

