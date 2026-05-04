import React from 'react'
import Link from 'next/link'
import VehicleCard from '@/components/stock/vehicle-card'
import { Vehicle } from '@/lib/api'

interface FeaturedStockProps {
  vehicles: Vehicle[]
}

export default function FeaturedStock({ vehicles }: FeaturedStockProps) {
  return (
    <section className="bg-hw-carbon py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
            ── LATEST ARRIVALS
          </div>
          <h2 className="font-cormorant font-semibold text-[48px] md:text-[64px] text-hw-cream leading-tight mb-4">
            On the forecourt now.
          </h2>
          <p className="font-cormorant italic text-[18px] text-hw-silver max-w-xl">
            Our latest arrivals — hand-selected prestige and performance vehicles prepared to the Hartwell standard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Link
            href="/stock"
            className="inline-flex items-center gap-3 font-syne font-bold text-[12px] text-hw-gold uppercase tracking-[0.15em] hover:text-hw-cream transition-colors group"
          >
            View All Stock <span className="transition-transform group-hover:translate-x-1.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
