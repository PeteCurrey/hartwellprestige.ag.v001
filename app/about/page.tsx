import React from 'react'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="bg-hw-void min-h-screen pt-[72px]">
      <section className="py-24 md:py-32 px-6 md:px-12 border-b border-hw-border">
        <div className="max-w-7xl mx-auto">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
            ── ESTABLISHED 2009
          </div>
          <h1 className="font-cormorant font-semibold text-[64px] md:text-[96px] text-hw-cream leading-[0.92] mb-12">
            Fifteen years of<br />prestige & performance.
          </h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="prose prose-invert max-w-none">
                <p className="font-cormorant italic text-[24px] text-hw-silver leading-relaxed mb-8">
                  Hartwell Motor Group was founded with a singular purpose: to provide an uncompromising selection of the world's finest vehicles, prepared to a standard that defies the expectations of the used car market.
                </p>
                <div className="font-sans text-[16px] text-hw-pewter leading-relaxed space-y-6">
                  <p>
                    Since 2009, we have operated from our base in Chesterfield, serving a discerning clientele who value provenance as much as performance. We are not a high-volume dealer. We do not buy in bulk from auctions or settle for "good enough."
                  </p>
                  <p>
                    Every vehicle that wears the Hartwell name has been hand-selected by our directors. We look for the right specification, a impeccable service history, and a level of care from the previous owner that matches our own. If a car doesn't meet our criteria, it doesn't reach our forecourt.
                  </p>
                  <p>
                    Our approach is simple: we sell cars we would be proud to own ourselves. This philosophy extends from the initial selection through to our rigorous mechanical preparation and final cosmetic detailing.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] border border-hw-border p-3 rounded-[2px]">
                <Image
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop"
                  alt="Hartwell Heritage"
                  fill
                  className="object-cover grayscale"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-hw-carbon">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-cormorant font-semibold text-[48px] text-hw-cream mb-16">Our Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="border-t border-hw-gold/30 pt-8">
              <h3 className="font-syne font-bold text-[14px] text-hw-gold uppercase tracking-[0.2em] mb-4">01. PROVENANCE</h3>
              <p className="font-sans text-[15px] text-hw-silver leading-relaxed">
                A car is only as good as its history. We verify every mile, every service, and every previous owner to ensure complete peace of mind.
              </p>
            </div>
            <div className="border-t border-hw-gold/30 pt-8">
              <h3 className="font-syne font-bold text-[14px] text-hw-gold uppercase tracking-[0.2em] mb-4">02. PRECISION</h3>
              <p className="font-sans text-[15px] text-hw-silver leading-relaxed">
                From mechanical integrity to the final stitch of the interior, our preparation process is obsessive. We leave nothing to chance.
              </p>
            </div>
            <div className="border-t border-hw-gold/30 pt-8">
              <h3 className="font-syne font-bold text-[14px] text-hw-gold uppercase tracking-[0.2em] mb-4">03. PARTNERSHIP</h3>
              <p className="font-sans text-[15px] text-hw-silver leading-relaxed">
                We are here for the long term. Many of our clients have bought multiple vehicles from us over the last decade, built on a foundation of trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 text-center">
        <div className="max-w-4xl mx-auto">
          <blockquote className="font-cormorant italic text-[32px] md:text-[48px] text-hw-cream leading-tight">
            "Every car on our forecourt is one we'd be proud to sell to a friend."
          </blockquote>
          <div className="mt-8 font-mono text-[12px] text-hw-gold uppercase tracking-[0.3em]">
            — THE HARTWELL PROMISE
          </div>
        </div>
      </section>
    </div>
  )
}
