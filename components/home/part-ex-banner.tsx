import React from 'react'
import Link from 'next/link'

export default function PartExBanner() {
  return (
    <section className="bg-hw-carbon py-24 md:py-32 px-6 md:px-12 text-center">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
          ── PART EXCHANGE
        </div>
        <h2 className="font-cormorant font-semibold text-[48px] md:text-[56px] text-hw-cream leading-tight mb-6">
          Selling your car? We want to hear from you.
        </h2>
        <p className="font-cormorant italic text-[18px] md:text-[20px] text-hw-silver leading-relaxed mb-10">
          We'll give you a fair, no-obligation valuation for your current vehicle. Part-exchange against any car on our forecourt — or we'll buy it outright.
        </p>
        <Link
          href="/part-exchange"
          className="inline-block font-syne font-bold text-[12px] tracking-[0.1em] uppercase px-10 py-4 border border-hw-gold text-hw-cream rounded-[2px] hover:bg-hw-gold/10 transition-all duration-300"
        >
          Get a Valuation →
        </Link>
      </div>
    </section>
  )
}
