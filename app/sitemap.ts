import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://zoove.fr"

  return [
    {
      url: baseUrl,
    },
    {
      url: `${baseUrl}/professionals`,
    },
    {
      url: `${baseUrl}/qui-sommes-nous`,
    },
    {
      url: `${baseUrl}/comment-ca-marche`,
    },
    {
      url: `${baseUrl}/contact`,
    },
    {
      url: `${baseUrl}/zoove-pro`,
    },
    {
      url: `${baseUrl}/legal`,
    },
    {
      url: `${baseUrl}/privacy`,
    },
    {
      url: `${baseUrl}/terms`,
    },
  ]
}
