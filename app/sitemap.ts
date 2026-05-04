import { MetadataRoute } from 'next'
import { getVehicles } from '@/lib/api'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://hartwell.forecouriq.co.uk'
  
  // Fetch all vehicles for the sitemap
  const vehicles = await getVehicles()
  
  const vehicleUrls = vehicles.map((vehicle) => ({
    url: `${baseUrl}/stock/${vehicle.slug}`,
    lastModified: new Date(vehicle.created_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const staticUrls = [
    '',
    '/stock',
    '/finance',
    '/part-exchange',
    '/about',
    '/contact',
    '/privacy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1.0 : 0.7,
  }))

  return [...staticUrls, ...vehicleUrls]
}
