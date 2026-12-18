import type { MetadataRoute } from 'next'
import { profile, projects } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, '')
  return ['', '/work', '/about', '/contact', ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }))
}
