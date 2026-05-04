'use client'

import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'

interface HeroProps {
  stockCount: number
}

export default function Hero({ stockCount }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.5
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative h-[100svh] w-full bg-hw-void overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2000&auto=format&fit=crop"
          alt="Prestige Vehicle"
          fill
          className="object-cover object-right sm:object-center opacity-50 transition-transform duration-10000 hover:scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hw-void via-hw-void/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center">
        <div ref={contentRef} className="max-w-[550px] mt-24">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-6">
            ── CHESTERFIELD · DERBYSHIRE
          </div>
          
          <h1 className="font-cormorant font-semibold text-[72px] md:text-[88px] text-hw-cream leading-[0.92] mb-6">
            Prestige.<br />
            Performance.<br />
            Provenance.
          </h1>

          <p className="font-cormorant italic text-[18px] md:text-[20px] text-hw-silver leading-relaxed max-w-md mb-10">
            Hartwell Motor Group. Independent specialists in performance and luxury used cars since 2009. Every vehicle hand-selected. Every car prepared to the standard we'd accept for ourselves.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/stock"
              className="font-syne font-bold text-[12px] tracking-[0.1em] uppercase px-8 py-4 border border-hw-gold text-hw-cream rounded-[2px] hover:bg-hw-gold/10 transition-all duration-300 group"
            >
              Browse Our Stock <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/contact"
              className="font-syne font-bold text-[12px] tracking-[0.1em] uppercase py-4 text-hw-cream hover:text-hw-gold transition-colors flex items-center gap-2 group"
            >
              Enquire <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        {/* Bottom Left: Scroll Indicator */}
        <div className="absolute bottom-12 left-6 md:left-12 font-mono text-[10px] text-hw-pewter uppercase tracking-[0.2em] animate-pulse">
          Scroll to explore ↓
        </div>

        {/* Bottom Right: Data Pills */}
        <div className="absolute bottom-12 right-6 md:right-12 hidden sm:flex gap-3">
          {[
            `[${stockCount}] VEHICLES IN STOCK`,
            "FINANCE AVAILABLE",
            "PART EXCHANGE WELCOME"
          ].map((text, i) => (
            <div
              key={i}
              className="font-mono text-[10px] text-hw-silver uppercase px-4 py-2 border border-hw-border bg-hw-void/40 backdrop-blur-sm rounded-[2px] tracking-wider"
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
