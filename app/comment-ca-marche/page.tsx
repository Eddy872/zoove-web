
import type { Metadata } from "next"
import Header from "@/components/Header"
import HomeNavbar from "@/components/HomeNavbar"
import Footer from "@/components/Footer"
import HowItWorksContent from "./HowItWorksContent"

export const metadata: Metadata = {
  title: "Comment réserver des services pour animaux ?",

  description:
    "Découvrez comment trouver un toiletteur, un vétérinaire, un pet sitter ou un éducateur canin et réserver un rendez-vous avec Zoove.",

  alternates: {
    canonical: "/comment-ca-marche",
  },

  openGraph: {
    title: "Comment fonctionne Zoove ?",

    description:
      "Trouvez des professionnels animaliers, réservez vos rendez-vous et découvrez les fonctionnalités de Zoove pour les propriétaires et les professionnels.",

    type: "website",
    url: "/comment-ca-marche",
    siteName: "Zoove",
    locale: "fr_FR",
  },
}

export default function HowItWorksPage() {
  return (
    <main>
      <Header />
      <HomeNavbar />
      <HowItWorksContent />
      <Footer />
    </main>
  )
}
