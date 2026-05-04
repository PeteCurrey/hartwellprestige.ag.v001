import React from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getVehicleBySlug, getVehicles } from '@/lib/api'
import { formatCurrency, formatMileage } from '@/lib/utils'
import EnquiryForm from '@/components/stock/enquiry-form'
import VehicleDetailGallery from '@/components/stock/vehicle-detail-gallery'
import SimilarVehicles from '@/components/stock/similar-vehicles'

export const revalidate = 300

export default async function VehicleDetailPage({ params }: { params: { slug: string } }) {
  const vehicle = await getVehicleBySlug(params.slug)
  
  if (!vehicle) {
    notFound()
  }

  const allVehicles = await getVehicles()
  const similarVehicles = allVehicles
    .filter(v => v.id !== vehicle.id && (v.make === vehicle.make || Math.abs(v.price - vehicle.price) < 10000))
    .slice(0, 3)

  return (
    <div className="bg-hw-void min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] w-full overflow-hidden">
        <Image
          src={vehicle.images[0] || 'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2000'}
          alt={`${vehicle.make} ${vehicle.model}`}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-hw-void via-transparent to-black/30" />
        
        <div className="absolute inset-0 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-between py-12">
          <div className="font-mono text-[20px] text-hw-silver/50 tracking-widest uppercase">
            {vehicle.registration}
          </div>
          <h1 className="font-cormorant font-semibold text-[60px] md:text-[80px] text-hw-cream leading-none">
            {vehicle.make} {vehicle.model}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          
          {/* Left Column: Gallery & Details */}
          <div className="lg:w-7/12">
            <VehicleDetailGallery images={vehicle.images} />

            {/* Overview Card */}
            <div className="bg-hw-surface border border-hw-border p-8 mt-12 rounded-[2px]">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider mb-8">Vehicle Specification</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-12">
                {[
                  { label: 'Year', value: vehicle.year },
                  { label: 'Mileage', value: formatMileage(vehicle.mileage) },
                  { label: 'Colour', value: vehicle.colour },
                  { label: 'Fuel Type', value: vehicle.fuel_type },
                  { label: 'Transmission', value: vehicle.transmission },
                  { label: 'Body Type', value: vehicle.body_type },
                  { label: 'Doors', value: vehicle.doors },
                  { label: 'Engine Size', value: vehicle.engine_size },
                  { label: 'MOT Expiry', value: vehicle.mot_expiry },
                  { label: 'Service History', value: vehicle.service_history },
                  { label: 'Condition', value: vehicle.condition },
                  { label: 'HPI Status', value: vehicle.hpi_clear ? 'HPI CLEAR ✓' : 'CHECKING', color: vehicle.hpi_clear ? 'text-hw-gold' : '' }
                ].map((spec, i) => (
                  <div key={i}>
                    <div className="font-mono text-[10px] text-hw-pewter uppercase tracking-[0.1em] mb-1">{spec.label}</div>
                    <div className={`font-mono text-[13px] text-hw-silver uppercase ${spec.color || ''}`}>{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mt-12">
              <h3 className="font-syne font-bold text-[16px] text-hw-gold uppercase tracking-widest mb-6">Description</h3>
              <p className="font-cormorant text-[20px] text-hw-silver leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            {/* Features/Highlights */}
            <div className="bg-hw-surface border border-hw-border p-8 mt-8 rounded-[2px]">
              <h3 className="font-syne font-bold text-[16px] text-hw-cream uppercase tracking-widest mb-6">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vehicle.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-hw-gold">·</span>
                    <span className="font-sans text-[15px] text-hw-silver">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Similar Vehicles */}
            <SimilarVehicles vehicles={similarVehicles} />
          </div>

          {/* Right Column: Pricing & Enquiry (Sticky) */}
          <div className="lg:w-5/12">
            <div className="sticky top-[100px] space-y-8">
              {/* Pricing */}
              <div>
                <div className="font-cormorant font-bold text-[64px] text-hw-cream leading-none">
                  {formatCurrency(vehicle.price)}
                </div>
                <div className="font-mono text-[13px] text-hw-pewter uppercase tracking-widest mt-2">
                  From {formatCurrency(Math.round(vehicle.price / 48))}/mo over 48 months
                </div>
              </div>

              <div className="w-full h-[1px] bg-hw-gold/30" />

              {/* Enquiry Form */}
              <EnquiryForm vehicle={vehicle} />
              
              {/* Finance Calculator (Simplified for Sidebar) */}
              <div className="bg-hw-surface border border-hw-border p-6 rounded-[2px]">
                <h4 className="font-syne font-bold text-[14px] text-hw-cream uppercase tracking-widest mb-4">Calculate Finance</h4>
                <p className="font-mono text-[11px] text-hw-pewter mb-6">Adjust your deposit and term below.</p>
                <Link href="/finance" className="block text-center font-syne font-bold text-[11px] text-hw-gold uppercase tracking-widest border border-hw-gold/30 py-3 hover:bg-hw-gold/10 transition-colors">
                  Open Calculator
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}
