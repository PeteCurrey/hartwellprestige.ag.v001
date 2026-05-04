import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Vehicle } from '@/lib/api'
import { formatCurrency, formatMileage, cn } from '@/lib/utils'

interface VehicleCardProps {
  vehicle: Vehicle
  className?: string
}

export default function VehicleCard({ vehicle, className }: VehicleCardProps) {
  const monthlyPayment = Math.round(vehicle.price / 48)

  return (
    <div className={cn(
      "group bg-hw-surface border border-hw-border rounded-[2px] overflow-hidden hover:border-[#333A47] transition-all duration-300",
      className
    )}>
      {/* Photo */}
      <Link href={`/stock/${vehicle.slug}`} className="relative block aspect-[16/9] overflow-hidden">
        {vehicle.images?.[0] ? (
          <Image
            src={vehicle.images[0]}
            alt={`${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-hw-raised flex items-center justify-center">
             <span className="text-hw-pewter font-syne text-[10px] uppercase tracking-widest">No Image</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-5">
        <div className="font-mono text-[11px] text-hw-pewter uppercase tracking-wider mb-2">
          {vehicle.year} · {formatMileage(vehicle.mileage)}
        </div>
        
        <h3 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-tight mb-1">
          {vehicle.make} {vehicle.model}
        </h3>
        
        <div className="font-mono text-[11px] text-hw-pewter uppercase tracking-tight mb-4">
          {vehicle.variant} · {vehicle.colour} · {vehicle.fuel_type} · {vehicle.transmission}
        </div>

        <div className="w-full h-[1px] bg-hw-border mb-4" />

        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="font-cormorant font-semibold text-[32px] text-hw-cream leading-none">
              {formatCurrency(vehicle.price)}
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] text-hw-pewter uppercase leading-none">
              OR {formatCurrency(monthlyPayment)}/MO
            </div>
          </div>
        </div>

        <Link
          href={`/stock/${vehicle.slug}`}
          className="inline-flex items-center gap-2 font-syne font-bold text-[11px] text-hw-gold uppercase tracking-[0.1em] hover:text-hw-cream transition-colors group/btn"
        >
          View Vehicle <span className="transition-transform group-hover/btn:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  )
}
