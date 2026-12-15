import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.charvexglobal.com"
  const lastModified = new Date()

  return [
    { url: `${baseUrl}/`, lastModified },
    { url: `${baseUrl}/about`, lastModified },
    { url: `${baseUrl}/services`, lastModified },
    { url: `${baseUrl}/projects`, lastModified },
    { url: `${baseUrl}/journey`, lastModified },
    { url: `${baseUrl}/careers`, lastModified },
    { url: `${baseUrl}/internships`, lastModified },
    { url: `${baseUrl}/contact`, lastModified },
  ]
}
