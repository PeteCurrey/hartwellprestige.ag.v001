import React from 'react'
import Image from 'next/image'

const pillars = [
  {
    id: '01',
    title: 'HAND-SELECTED STOCK',
    text: "Every vehicle is chosen for its specification, history, and condition. We turn away more cars than we stock."
  },
  {
    id: '02',
    title: 'TRANSPARENT PRICING',
    text: "No haggling, no hidden fees. The price on the website is the price you pay. Finance options clearly stated."
  },
  {
    id: '03',
    title: 'FULLY PREPARED',
    text: "Every car receives a full mechanical inspection, valet, and any necessary rectification before it reaches our forecourt."
  },
  {
    id: '04',
    title: 'PURCHASE WITH CONFIDENCE',
    text: "HPI clear certificates on every vehicle. Full service history where available. Warranty options on all cars."
  }
]

export default function WhyHartwell() {
  return (
    <section className="bg-hw-void py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Left: Content */}
        <div className="lg:w-7/12">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
            ── WHY HARTWELL
          </div>
          <h2 className="font-cormorant font-semibold text-[48px] md:text-[64px] text-hw-cream leading-[0.95] mb-8">
            Every car on our forecourt has earned its place.
          </h2>
          <p className="font-cormorant italic text-[20px] text-hw-silver max-w-xl mb-16 leading-relaxed">
            We don't buy bulk. We don't stock anything we wouldn't be proud to sell. Every vehicle that arrives at Hartwell Motor Group is inspected, prepared, and priced with the buyer in mind.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="border-t border-hw-border pt-6">
                <span className="font-mono text-[11px] text-hw-gold uppercase">{pillar.id}</span>
                <h3 className="font-syne font-bold text-[16px] text-hw-cream uppercase mt-2 mb-3 tracking-wide">{pillar.title}</h3>
                <p className="font-sans text-[14px] text-hw-pewter leading-relaxed">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual */}
        <div className="lg:w-5/12 flex items-center">
          <div className="relative aspect-[4/5] w-full border border-hw-border p-3">
            <div className="relative w-full h-full grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden">
               <Image 
                src="https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1000&auto=format&fit=crop"
                alt="Automotive Excellence"
                fill
                className="object-cover"
               />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
