import React from 'react'
import Link from 'next/link'

export default function LocationStrip() {
  return (
    <section className="bg-hw-carbon py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        {/* Map Placeholder */}
        <div className="lg:w-1/2">
          <div className="relative aspect-video w-full bg-hw-void border border-hw-border rounded-[2px] overflow-hidden group">
            <div className="absolute inset-0 flex items-center justify-center flex-col p-8 text-center">
               <div className="font-mono text-[10px] text-hw-pewter uppercase tracking-[0.3em] mb-4">53.2350° N, 1.4297° W</div>
               <h3 className="font-cormorant text-[32px] text-hw-cream mb-2">47 Sheffield Road</h3>
               <p className="font-mono text-[12px] text-hw-pewter mb-6">Chesterfield · Derbyshire · S41 7JH</p>
               <a 
                href="https://www.google.com/maps/dir/?api=1&destination=S41+7JH" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-syne font-bold text-[11px] text-hw-gold uppercase tracking-[0.2em] border border-hw-gold/30 px-6 py-3 hover:bg-hw-gold/10 transition-colors"
               >
                Open in Maps
               </a>
            </div>
            {/* Subtle overlay grid for tech look */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#B8975A 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
          </div>
        </div>

        {/* Details */}
        <div className="lg:w-1/2 flex flex-col justify-center">
          <h2 className="font-cormorant font-semibold text-[48px] md:text-[56px] text-hw-cream leading-none mb-8">
            Find Us.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <h4 className="font-syne font-bold text-[12px] text-hw-gold uppercase tracking-[0.15em] mb-4">Contact</h4>
              <div className="font-mono text-[13px] text-hw-silver space-y-2">
                <p>01246 123 456</p>
                <p>info@hartwellprestige.co.uk</p>
              </div>
            </div>
            <div>
              <h4 className="font-syne font-bold text-[12px] text-hw-gold uppercase tracking-[0.15em] mb-4">Visit</h4>
              <div className="font-mono text-[13px] text-hw-silver space-y-2">
                <p>47 Sheffield Road</p>
                <p>Chesterfield, S41 7JH</p>
              </div>
            </div>
          </div>

          <Link
            href="https://www.google.com/maps/dir/?api=1&destination=S41+7JH"
            target="_blank"
            className="inline-flex items-center gap-3 font-syne font-bold text-[12px] text-hw-gold uppercase tracking-[0.15em] hover:text-hw-cream transition-colors group"
          >
            Get Directions <span className="transition-transform group-hover:translate-x-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
