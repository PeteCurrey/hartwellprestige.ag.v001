'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'

export default function FinanceBanner() {
  const [price, setPrice] = useState(25000)
  const [deposit, setDeposit] = useState(2500)
  const [term, setTerm] = useState(48)
  const [monthly, setMonthly] = useState(0)

  useEffect(() => {
    const principal = price - deposit
    const apr = 0.099
    const monthlyRate = apr / 12
    const numPayments = term
    
    // Simple monthly payment formula
    const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -numPayments))
    setMonthly(Math.round(payment))
  }, [price, deposit, term])

  return (
    <section className="bg-hw-void py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto bg-hw-surface border border-hw-border rounded-[2px] p-8 md:p-16 flex flex-col lg:flex-row gap-16">
        {/* Left: Content */}
        <div className="lg:w-1/2">
          <div className="font-mono text-[11px] text-hw-gold uppercase tracking-[0.2em] mb-4">
            ── FINANCE
          </div>
          <h2 className="font-cormorant font-semibold text-[40px] md:text-[48px] text-hw-cream leading-tight mb-6">
            Drive the car you want. Pay the way that works.
          </h2>
          <p className="font-cormorant italic text-[18px] text-hw-silver max-w-md mb-8">
            We work with leading UK finance providers to find the arrangement that's right for you. Representative APR 9.9%. Subject to status.
          </p>
          <Link
            href="/finance"
            className="inline-block font-syne font-bold text-[12px] tracking-[0.1em] uppercase px-8 py-4 border border-hw-gold text-hw-cream rounded-[2px] hover:bg-hw-gold/10 transition-all duration-300"
          >
            Explore Finance Options →
          </Link>
        </div>

        {/* Right: Calculator */}
        <div className="lg:w-1/2">
          <div className="bg-hw-carbon p-8 border border-hw-border rounded-[2px]">
            <h3 className="font-syne font-bold text-[16px] text-hw-cream uppercase tracking-wider mb-8">Finance Calculator</h3>
            
            <div className="space-y-8">
              {/* Price Slider */}
              <div className="space-y-4">
                <div className="flex justify-between font-mono text-[11px] uppercase text-hw-silver">
                  <span>Vehicle Price</span>
                  <span className="text-hw-gold font-bold">{formatCurrency(price)}</span>
                </div>
                <input 
                  type="range" min="5000" max="150000" step="500" value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full accent-hw-gold h-1 bg-hw-border rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Deposit Slider */}
              <div className="space-y-4">
                <div className="flex justify-between font-mono text-[11px] uppercase text-hw-silver">
                  <span>Deposit</span>
                  <span className="text-hw-gold font-bold">{formatCurrency(deposit)}</span>
                </div>
                <input 
                  type="range" min={price * 0.1} max={price * 0.5} step="100" value={deposit}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                  className="w-full accent-hw-gold h-1 bg-hw-border rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Term Select */}
              <div className="space-y-4">
                <label className="block font-mono text-[11px] uppercase text-hw-silver">Term (Months)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[24, 36, 48, 60].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTerm(t)}
                      className={`py-2 text-[12px] font-mono border ${term === t ? 'border-hw-gold text-hw-gold bg-hw-gold/10' : 'border-hw-border text-hw-pewter hover:border-hw-silver'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Output */}
              <div className="pt-8 border-t border-hw-border text-center">
                <div className="font-cormorant font-bold text-[56px] text-hw-cream leading-none mb-2">
                  {formatCurrency(monthly)}
                </div>
                <div className="font-mono text-[13px] text-hw-pewter uppercase tracking-widest mb-4">
                  Per Month
                </div>
                <div className="font-mono text-[11px] text-hw-pewter">
                  Total repayable: {formatCurrency(monthly * term + deposit)} · 9.9% APR representative
                </div>
              </div>

              <p className="text-[10px] text-hw-pewter text-center italic mt-6">
                * Rates are indicative and subject to status. Hartwell Motor Group is a credit broker, not a lender.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
