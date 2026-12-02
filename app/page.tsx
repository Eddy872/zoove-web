import type { Metadata } from "next"

import HomeContent from "./HomeContent"

export const metadata: Metadata = {
  title: {
    absolute: "Zoove – Services pour animaux"
  },

  description:
    "Trouvez et réservez des professionnels pour vos animaux : toiletteurs, vétérinaires, pet sitters et éducateurs. Découvrez Animal.IA avec Zoove.",

  alternates: {
    canonical: "https://zoove.fr/"
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },

  openGraph: {
    title: "Zoove – Services pour animaux",

    description:
      "Trouvez et réservez des professionnels pour vos animaux. Découvrez une nouvelle façon de prendre soin de votre compagnon avec Zoove.",

    url: "https://zoove.fr/",
    siteName: "Zoove",
    locale: "fr_FR",
    type: "website"
  },

  twitter: {
    card: "summary",
    title: "Zoove – Services pour animaux",

    description:
      "Trouvez et réservez des professionnels pour vos animaux avec Zoove."
  }
}

export default function Page() {
  return <HomeContent />
}
