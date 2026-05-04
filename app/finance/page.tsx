import React from 'react'
import FinanceBanner from '@/components/home/finance-banner'

export default function FinancePage() {
  return (
    <div className="bg-hw-void min-h-screen pt-[72px]">
      <section className="py-24 px-6 md:px-12 border-b border-hw-border">
        <div className="max-w-7xl mx-auto">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
            ── TAILORED ARRANGEMENTS
          </div>
          <h1 className="font-cormorant font-semibold text-[64px] md:text-[88px] text-hw-cream leading-[0.92] mb-8">
            Prestige finance for<br />prestige vehicles.
          </h1>
          <p className="font-cormorant italic text-[20px] text-hw-silver max-w-2xl leading-relaxed">
            Acquiring your next vehicle should be as smooth as driving it. We partner with the UK's leading automotive finance providers to offer competitive, flexible arrangements tailored to your individual requirements.
          </p>
        </div>
      </section>

      {/* Calculator Section (Reusing Homepage component for consistency) */}
      <FinanceBanner />

      <section className="py-24 px-6 md:px-12 bg-hw-carbon">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div>
            <h3 className="font-syne font-bold text-[16px] text-hw-gold uppercase tracking-widest mb-4">PCP</h3>
            <p className="font-sans text-[14px] text-hw-silver leading-relaxed">
              Personal Contract Purchase (PCP) offers lower monthly payments by deferring a significant portion of the vehicle's value to the end of the agreement.
            </p>
          </div>
          <div>
            <h3 className="font-syne font-bold text-[16px] text-hw-gold uppercase tracking-widest mb-4">Hire Purchase</h3>
            <p className="font-sans text-[14px] text-hw-silver leading-relaxed">
              Hire Purchase (HP) is a straightforward way to spread the cost of your vehicle. You pay a deposit and then pay off the balance over a set term.
            </p>
          </div>
          <div>
            <h3 className="font-syne font-bold text-[16px] text-hw-gold uppercase tracking-widest mb-4">Business Finance</h3>
            <p className="font-sans text-[14px] text-hw-silver leading-relaxed">
              We offer bespoke finance solutions for business users, including Lease Purchase and Contract Hire for company directors and fleets.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
