import { getVehicles } from '@/lib/api'
import Hero from '@/components/home/hero'
import FeaturedStock from '@/components/home/featured-stock'
import WhyHartwell from '@/components/home/why-hartwell'
import BrandsStrip from '@/components/home/brands-strip'
import FinanceBanner from '@/components/home/finance-banner'
import PartExBanner from '@/components/home/part-ex-banner'
import Testimonials from '@/components/home/testimonials'
import LocationStrip from '@/components/home/location-strip'

export const revalidate = 300 // Revalidate every 5 minutes

export default async function Home() {
  const allVehicles = await getVehicles({ featured: true })
  const featuredVehicles = allVehicles.slice(0, 6)
  const stockCount = allVehicles.length

  return (
    <div className="flex flex-col">
      <Hero stockCount={stockCount} />
      <BrandsStrip />
      <FeaturedStock vehicles={featuredVehicles} />
      <WhyHartwell />
      <FinanceBanner />
      <PartExBanner />
      <Testimonials />
      <LocationStrip />
    </div>
  )
}
