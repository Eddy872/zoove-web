"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import ProfessionalTabs from "@/components/ProfessionalTabs"
import { fetchProfessional } from "@/services/fetchProfessionalById"

import { useLanguage } from "@/context/LanguageContext"
import { translate } from "@/translations/translations"

import "./ProfessionalPage.css"

type InitialProfessional = {
  name: string
  speciality: string
  description: string
  city: string
  country: string
  image?: string
}

type Props = {
  id: string
  initialProfessional?: InitialProfessional | null
}

export default function ProfessionalClientPage({
  id,
  initialProfessional = null
}: Props) {

  const { language } = useLanguage()

  const [pro, setPro] = useState<any>(null)

  const [isLoading, setIsLoading] =
    useState(true)

  useEffect(() => {

    let cancelled = false

    const loadProfessional = async () => {

      try {

        setIsLoading(true)

        const professional =
          await fetchProfessional(id)

        if (!cancelled) {
          setPro(professional)
        }

      } catch (error) {

        console.error(
          "Erreur pendant le chargement du professionnel :",
          error
        )

        if (!cancelled) {
          setPro(null)
        }

      } finally {

        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadProfessional()

    return () => {
      cancelled = true
    }

  }, [id])

  // Profil complet CloudKit

  if (pro) {
    return (
      <>
        <Link href="/" className="backButton">
          ←
        </Link>

        <ProfessionalTabs pro={pro} />
      </>
    )
  }

  // Profil initial rendu côté serveur

  if (initialProfessional) {

    const location = [
      initialProfessional.city,
      initialProfessional.country
    ]
      .filter(Boolean)
      .join(", ")

    return (
      <>
        <Link href="/" className="backButton">
          ←
        </Link>

        {initialProfessional.image && (
          <section className="photoGrid">

            <img
              src={initialProfessional.image}
              alt={initialProfessional.name}
            />

          </section>
        )}

        <section className="proInfo">

          <div>

            <div className="proTitleRow">
              <h1>
                {initialProfessional.name}
              </h1>
            </div>

            <p className="job">
              {translate(
                language,
                initialProfessional.speciality
              )}
            </p>

            {location && (
              <p>📍 {location}</p>
            )}

          </div>

        </section>

        {initialProfessional.description && (
          <section className="block">

            <h2>
              {translate(language, "À propos")}
            </h2>

            <p>
              {initialProfessional.description}
            </p>

          </section>
        )}

        <section
          className="block"
          role="status"
          aria-live="polite"
        >

          {isLoading ? (
            <p>
              {translate(
                language,
                "Chargement des informations complémentaires..."
              )}
            </p>
          ) : (
            <p>
              {translate(
                language,
                "Les informations complémentaires sont temporairement indisponibles."
              )}
            </p>
          )}

        </section>
      </>
    )
  }

  // Chargement sans données initiales

  if (isLoading) {
    return (
      <main>
        {translate(language, "Chargement...")}
      </main>
    )
  }

  // Professionnel introuvable

  return (
    <main>
      {translate(language, "Professionnel introuvable")}
    </main>
  )
}
