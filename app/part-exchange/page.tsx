import React from 'react'

export default function PartExchangePage() {
  return (
    <div className="bg-hw-void min-h-screen pt-[72px]">
      <section className="py-24 px-6 md:px-12 border-b border-hw-border text-center">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
            ── VALUATION
          </div>
          <h1 className="font-cormorant font-semibold text-[64px] md:text-[88px] text-hw-cream leading-[0.92] mb-8">
            Upgrade your drive.
          </h1>
          <p className="font-cormorant italic text-[20px] text-hw-silver leading-relaxed">
            We are always looking for high-quality prestige and performance stock. Whether you're trading in against a vehicle on our forecourt or selling outright, we offer fair, market-leading valuations.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto bg-hw-surface border border-hw-border p-8 md:p-16 rounded-[2px]">
          <h2 className="font-syne font-bold text-[18px] text-hw-cream uppercase tracking-wider mb-8 text-center">Request a Valuation</h2>
          
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Registration Number</label>
                <input required type="text" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold uppercase" placeholder="E.G. AB12 CDE" />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Approximate Mileage</label>
                <input required type="number" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Your Name</label>
                <input required type="text" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold" />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Contact Number</label>
                <input required type="tel" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Email Address</label>
              <input required type="email" className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold" />
            </div>

            <div className="space-y-2">
              <label className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">Additional Details (Condition, Service History, etc.)</label>
              <textarea rows={4} className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-3 text-[13px] font-syne focus:outline-none focus:border-hw-gold resize-none" />
            </div>

            <button type="submit" className="w-full bg-transparent border border-hw-gold text-hw-cream py-4 font-syne font-bold text-[12px] tracking-[0.2em] uppercase hover:bg-hw-gold/10 transition-all">
              Submit Valuation Request
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
