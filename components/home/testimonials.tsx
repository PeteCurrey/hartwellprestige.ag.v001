import React from 'react'

const testimonials = [
  {
    quote: "The level of preparation at Hartwell is second to none. I bought an Audi RS6 and it was presented as if it had just left the showroom. Effortless from enquiry to keys.",
    metric: "Effortless from enquiry to keys.",
    name: "James Wilson",
    location: "London"
  },
  {
    quote: "I've bought many performance cars over the years, but the transparency and knowledge at Hartwell made this the best experience yet. Exactly as described, no games.",
    metric: "Exactly as described.",
    name: "Dr. Sarah Thompson",
    location: "Sheffield"
  },
  {
    quote: "They bought my Porsche 911 outright for a very fair price. No haggling, payment was instant. I'll be back when I'm ready for my next car.",
    metric: "Sold in 4 days.",
    name: "Mark Heywood",
    location: "Manchester"
  }
]

export default function Testimonials() {
  return (
    <section className="bg-hw-void py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-0">
          {testimonials.map((t, i) => (
            <div key={i} className="group grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 py-16 border-b border-hw-border last:border-b-0">
              <div className="md:col-span-4">
                <blockquote className="font-cormorant italic text-[24px] text-hw-gold leading-tight mb-4">
                  "{t.metric}"
                </blockquote>
                <div className="font-mono text-[10px] text-hw-pewter uppercase tracking-[0.2em]">
                  {t.name} · {t.location}
                </div>
              </div>
              <div className="md:col-span-8">
                <p className="font-cormorant italic text-[20px] md:text-[24px] text-hw-silver leading-relaxed md:leading-[1.4]">
                  {t.quote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
