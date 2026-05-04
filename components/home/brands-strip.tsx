'use client'

import React from 'react'

const brands = [
  'BMW', 'AUDI', 'MERCEDES-AMG', 'PORSCHE', 'LAND ROVER',
  'BENTLEY', 'ASTON MARTIN', 'JAGUAR', 'MASERATI', 'FERRARI'
]

export default function BrandsStrip() {
  return (
    <section className="bg-hw-carbon h-20 border-y border-hw-border/40 overflow-hidden flex items-center">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Double the list for seamless loop */}
        {[...brands, ...brands, ...brands].map((brand, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="font-mono text-[12px] text-hw-pewter tracking-[0.2em] uppercase">
              {brand}
            </span>
            <span className="ml-16 text-hw-gold opacity-50">·</span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  )
}
