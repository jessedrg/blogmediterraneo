import type { MetadataRoute } from "next"
import { site, slugify } from "@/lib/site"
import { treatmentSlugs } from "@/lib/treatments"
import { uniqueCities } from "@/lib/cities"
import { postSlugs } from "@/lib/blog"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/tratamientos`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/ciudades`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  ]

  const treatmentRoutes: MetadataRoute.Sitemap = treatmentSlugs.map((t) => ({
    url: `${base}/${t}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  const cityRoutes: MetadataRoute.Sitemap = uniqueCities.map((c) => ({
    url: `${base}/ciudades/${slugify(c.name)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  const cityTreatmentRoutes: MetadataRoute.Sitemap = treatmentSlugs.flatMap((t) =>
    uniqueCities.map((c) => ({
      url: `${base}/${t}/${slugify(c.name)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  )

  const blogRoutes: MetadataRoute.Sitemap = postSlugs.map((slug) => ({
    url: `${base}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  return [
    ...staticRoutes,
    ...treatmentRoutes,
    ...cityRoutes,
    ...cityTreatmentRoutes,
    ...blogRoutes,
  ]
}
