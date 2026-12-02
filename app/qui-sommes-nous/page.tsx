
import type { Metadata } from "next"
import Header from "@/components/Header"
import HomeNavbar from "@/components/HomeNavbar"
import Footer from "@/components/Footer"
import AboutContent from "./AboutContent"

export const metadata: Metadata = {
  title: "Notre histoire, notre mission et nos valeurs",

  description:
    "Découvrez Zoove, une application créée à Marseille pour rapprocher les propriétaires d'animaux et les professionnels animaliers, et renforcer les liens entre humains et animaux.",

  alternates: {
    canonical: "/qui-sommes-nous",
  },

  openGraph: {
    title: "Notre histoire et notre mission | Zoove",

    description:
      "Découvrez comment Zoove contribue à renforcer les liens entre les animaux, leurs propriétaires et les professionnels qui prennent soin d'eux.",

    type: "website",
    url: "/qui-sommes-nous",
    siteName: "Zoove",
    locale: "fr_FR",

    images: [
      {
        url: "/images/chien-chat-zoove.png",
        width: 1200,
        height: 630,
        alt: "Un chien et un chat, symboles du lien entre les animaux et les humains",
      },
    ],
  },
}

export default function AboutPage() {
  return (
    <main>
      <Header />
      <HomeNavbar />
      <AboutContent />
      <Footer />
    </main>
  )
}
