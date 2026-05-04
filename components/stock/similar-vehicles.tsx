import React from 'react'
import { Vehicle } from '@/lib/api'
import VehicleCard from '@/components/stock/vehicle-card'

interface SimilarVehiclesProps {
  vehicles: Vehicle[]
}

export default function SimilarVehicles({ vehicles }: SimilarVehiclesProps) {
  if (vehicles.length === 0) return null

  return (
    <div className="mt-24">
      <h2 className="font-cormorant font-semibold text-[32px] text-hw-cream mb-8">You may also like</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </div>
  )
}
