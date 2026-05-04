import React from 'react'
import LocationStrip from '@/components/home/location-strip'

export default function ContactPage() {
  return (
    <div className="bg-hw-void min-h-screen pt-[72px]">
      <section className="py-24 px-6 md:px-12 border-b border-hw-border">
        <div className="max-w-7xl mx-auto">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
            ── GET IN TOUCH
          </div>
          <h1 className="font-cormorant font-semibold text-[64px] md:text-[88px] text-hw-cream leading-[0.92] mb-8">
            How can we help?
          </h1>
          <p className="font-cormorant italic text-[20px] text-hw-silver max-w-2xl leading-relaxed">
            Whether you have a question about a specific vehicle or want to discuss selling your own, our team is ready to assist. We respond to all enquiries within one business hour.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          {/* Left: Form */}
          <div className="lg:w-7/12">
             <div className="bg-hw-surface border border-hw-border p-8 md:p-12 rounded-[2px]">
              <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider mb-8">General Enquiry</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Name</label>
                    <input required type="text" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Phone</label>
                    <input required type="tel" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Email Address</label>
                  <input required type="email" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold" />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Message</label>
                  <textarea rows={6} className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold resize-none" placeholder="How can we help you today?" />
                </div>
                <button type="submit" className="w-full bg-transparent border border-hw-gold text-hw-cream py-4 font-syne font-bold text-[12px] tracking-[0.2em] uppercase hover:bg-hw-gold/10 transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:w-5/12 flex flex-col justify-center">
            <div className="space-y-12">
              <div>
                <h4 className="font-syne font-bold text-[14px] text-hw-gold uppercase tracking-[0.15em] mb-4">Our Showroom</h4>
                <div className="font-cormorant italic text-[24px] text-hw-silver leading-relaxed">
                  47 Sheffield Road<br />
                  Chesterfield<br />
                  Derbyshire, S41 7JH
                </div>
              </div>
              <div>
                <h4 className="font-syne font-bold text-[14px] text-hw-gold uppercase tracking-[0.15em] mb-4">Call Us</h4>
                <div className="font-mono text-[20px] text-hw-cream">
                  01246 123 456
                </div>
              </div>
              <div>
                <h4 className="font-syne font-bold text-[14px] text-hw-gold uppercase tracking-[0.15em] mb-4">Email Us</h4>
                <div className="font-mono text-[18px] text-hw-cream">
                  info@hartwellprestige.co.uk
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocationStrip />
    </div>
  )
}
