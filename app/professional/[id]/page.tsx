import type { Metadata } from "next"
import ProfessionalClientPage from "./ProfessionalClientPage"

type Props = {
  params: Promise<{ id: string }>
}

type ProfessionalMetadata = {
  id: string
  type: string
  name: string
  speciality: string
  expertise: string[]
  description: string
  image: string
  city: string
  country: string
  url: string
}

// URL du backend

function getApiUrl(): string | undefined {
  return (
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL
  )?.replace(/\/$/, "")
}

// Récupération des métadonnées

async function getProfessionalMetadata(
  id: string
): Promise<ProfessionalMetadata | null> {

  const apiUrl = getApiUrl()

  if (!apiUrl) {
    console.error("URL du backend non configurée")
    return null
  }

  try {
    const response = await fetch(
      `${apiUrl}/api/professionals/${encodeURIComponent(id)}/metadata`,
      {
        next: { revalidate: 3600 }
      }
    )

    if (!response.ok) return null

    const data = await response.json()

    return data.success ? data.professional : null

  } catch (error) {
    console.error(
      "Erreur récupération métadonnées :",
      error
    )

    return null
  }
}

// URL du profil

function getProfessionalUrl(id: string): string {
  return `https://zoove.fr/professional/${encodeURIComponent(id)}`
}

// URL de l'image Open Graph

function getProfessionalImageUrl(
  professional: ProfessionalMetadata
): string | undefined {

  const apiUrl = getApiUrl()

  if (!apiUrl || !professional.image) {
    return undefined
  }

  return `${apiUrl}/api/professionals/${encodeURIComponent(professional.id)}/og-image`
}

// Type Schema.org

function getSchemaType(
  professional: ProfessionalMetadata
): string {

  const speciality = (
    professional.speciality || ""
  )
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()

  if (
    professional.type === "HealthcareUser" &&
    [
      "veterinaire",
      "clinique veterinaire",
      "cabinet veterinaire"
    ].includes(speciality)
  ) {
    return "VeterinaryCare"
  }

  if (professional.type === "GroomingUser") {
    return "LocalBusiness"
  }

  return "Service"
}

// Génération des données structurées JSON-LD

function generateProfessionalJsonLd(
  professional: ProfessionalMetadata
) {

  const url = getProfessionalUrl(professional.id)

  const imageUrl =
    getProfessionalImageUrl(professional)

  const schemaType =
    getSchemaType(professional)

  const name =
    professional.name?.trim() || "Professionnel"

  const speciality =
    professional.speciality?.trim() ||
    "Professionnel animalier"

  const city =
    professional.city?.trim() || ""

  const country =
    professional.country?.trim() || ""

  const description =
    professional.description?.trim() || ""

  const address = {
    "@type": "PostalAddress",
    ...(city && {
      addressLocality: city
    }),
    ...(country && {
      addressCountry: country
    })
  }

  const areaServed = {
    "@type": "Place",
    name: [city, country]
      .filter(Boolean)
      .join(", ")
  }

  const commonData = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${url}#professional`,
    name,
    url,

    ...(description && {
      description
    }),

    ...(imageUrl && {
      image: imageUrl
    })
  }

  // Professionnels proposant des services

  if (schemaType === "Service") {
    return {
      ...commonData,

      serviceType: speciality,

      provider: {
        "@type": "Organization",
        name,
        url
      },

      ...((city || country) && {
        areaServed
      })
    }
  }

  // Établissements professionnels

  return {
    ...commonData,

    ...((city || country) && {
      address
    }),

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: speciality
    }
  }
}

// Génération des métadonnées SEO

export async function generateMetadata({
  params
}: Props): Promise<Metadata> {

  const { id } = await params

  const professional =
    await getProfessionalMetadata(id)

  const url = getProfessionalUrl(id)

  // Métadonnées par défaut

  if (!professional) {
    return {
      title: "Professionnel",

      description:
        "Découvrez les professionnels qui prennent soin de vos animaux sur Zoove.",

      alternates: {
        canonical: url
      },

      robots: {
        index: false,
        follow: true
      }
    }
  }

  // Informations du professionnel

  const name =
    professional.name?.trim() ||
    "Professionnel"

  const speciality =
    professional.speciality?.trim() ||
    "Professionnel animalier"

  const city =
    professional.city?.trim() || ""

  const location = city
    ? ` à ${city}`
    : ""

  // Titre SEO

  const title =
    `${name} – ${speciality}${location}`

  const socialTitle =
    `${title} | Zoove`

  const imageUrl =
    getProfessionalImageUrl(professional)

  // Description SEO

  const defaultDescription =
    `Découvrez ${name}, ${speciality.toLowerCase()}${location}. ` +
    `Consultez ses prestations et prenez rendez-vous sur Zoove.`

  const rawDescription =
    professional.description?.trim() || ""

  const description =
    rawDescription.length >= 50
      ? `${name} – ${speciality}${location}. ${rawDescription}`
      : defaultDescription

  const normalizedDescription =
    description.replace(/\s+/g, " ").trim()

  const seoDescription =
    normalizedDescription.length > 160
      ? normalizedDescription
          .slice(0, 157)
          .replace(/\s+\S*$/, "")
          .trimEnd() + "…"
      : normalizedDescription

  return {
    title,

    description: seoDescription,

    alternates: {
      canonical: url
    },

    robots: {
      index: true,
      follow: true
    },

    openGraph: {
      title: socialTitle,
      description: seoDescription,
      url,
      siteName: "Zoove",
      locale: "fr_FR",
      type: "website",

      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: name,
              type: "image/jpeg"
            }
          ]
        : []
    },

    twitter: {
      card: imageUrl
        ? "summary_large_image"
        : "summary",

      title: socialTitle,
      description: seoDescription,

      images: imageUrl
        ? [imageUrl]
        : []
    }
  }
}

// Page du professionnel

export default async function Page({
  params
}: Props) {

  const { id } = await params

  const professional =
    await getProfessionalMetadata(id)

  const jsonLd = professional
    ? generateProfessionalJsonLd(professional)
    : null

  const initialProfessional = professional
    ? {
        name: professional.name,
        speciality: professional.speciality,
        description: professional.description,
        city: professional.city,
        country: professional.country,
        image: getProfessionalImageUrl(professional)
      }
    : null

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd)
              .replace(/</g, "\\u003c")
          }}
        />
      )}

      <ProfessionalClientPage
        key={id}
        id={id}
        initialProfessional={initialProfessional}
      />
    </>
  )
}
