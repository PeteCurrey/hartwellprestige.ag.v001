import React from 'react'
import { getVehicles } from '@/lib/api'
import VehicleCard from '@/components/stock/vehicle-card'
import StockFilters from '@/components/stock/stock-filters'

export const revalidate = 300

export default async function StockPage() {
  const vehicles = await getVehicles()
  const stockCount = vehicles.length

  return (
    <div className="bg-hw-void min-h-screen pt-[72px]">
      {/* Hero */}
      <section className="py-20 px-6 md:px-12 border-b border-hw-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
              ── OUR STOCK
            </div>
            <h1 className="font-cormorant font-semibold text-[56px] md:text-[72px] text-hw-cream leading-tight">
              Every car. One standard.
            </h1>
          </div>
          <div className="font-mono text-[13px] text-hw-pewter uppercase tracking-widest pb-4">
            [{stockCount}] vehicles currently available
          </div>
        </div>
      </section>

      {/* Filters (Sticky-ready) */}
      <StockFilters vehicles={vehicles} />

      {/* Grid */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>

          {vehicles.length === 0 && (
            <div className="py-32 text-center">
              <h3 className="font-cormorant text-[32px] text-hw-cream mb-4">No vehicles match your search.</h3>
              <button className="font-syne font-bold text-[12px] text-hw-gold uppercase tracking-widest hover:text-hw-cream transition-colors">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
