import React from 'react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-hw-carbon border-t border-hw-border pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 mb-16">
        
        {/* Column 1: Identity */}
        <div className="flex flex-col">
          <Link href="/" className="flex flex-col mb-4">
            <span className="font-syne font-bold text-[24px] leading-tight text-hw-cream tracking-[0.06em] uppercase">
              Hartwell
            </span>
            <span className="font-syne font-normal text-[12px] leading-tight text-hw-pewter tracking-[0.2em] uppercase">
              Motor Group
            </span>
          </Link>
          <p className="font-cormorant italic text-[20px] text-hw-pewter mb-8">
            "Prestige. Performance. Provenance."
          </p>
          <div className="font-mono text-[12px] text-hw-pewter leading-relaxed">
            47 Sheffield Road · Chesterfield · S41 7JH<br />
            01246 123 456 · info@hartwellprestige.co.uk
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <h4 className="font-syne font-bold text-[12px] text-hw-gold uppercase tracking-[0.1em] mb-2">Showroom</h4>
            <Link href="/stock" className="font-syne text-[13px] text-hw-silver hover:text-hw-cream transition-colors">Our Stock</Link>
            <Link href="/finance" className="font-syne text-[13px] text-hw-silver hover:text-hw-cream transition-colors">Finance</Link>
            <Link href="/part-exchange" className="font-syne text-[13px] text-hw-silver hover:text-hw-cream transition-colors">Part Exchange</Link>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-syne font-bold text-[12px] text-hw-gold uppercase tracking-[0.1em] mb-2">Company</h4>
            <Link href="/about" className="font-syne text-[13px] text-hw-silver hover:text-hw-cream transition-colors">About Us</Link>
            <Link href="/contact" className="font-syne text-[13px] text-hw-silver hover:text-hw-cream transition-colors">Contact</Link>
            <Link href="/privacy" className="font-syne text-[13px] text-hw-silver hover:text-hw-cream transition-colors">Privacy Policy</Link>
          </div>
        </div>

        {/* Column 3: Opening Hours */}
        <div className="flex flex-col">
          <h4 className="font-syne font-bold text-[12px] text-hw-gold uppercase tracking-[0.1em] mb-6">Opening Hours</h4>
          <div className="flex flex-col gap-3 font-mono text-[12px] text-hw-silver">
            <div className="flex justify-between">
              <span>MON–FRI</span>
              <span>09:00–18:00</span>
            </div>
            <div className="flex justify-between">
              <span>SATURDAY</span>
              <span>09:00–17:00</span>
            </div>
            <div className="flex justify-between">
              <span>SUNDAY</span>
              <span>10:00–16:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom attribution */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-hw-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest">
          © {new Date().getFullYear()} Hartwell Motor Group. All Rights Reserved.
        </p>
        <div className="font-mono text-[10px] text-[#353D4C]">
          Powered by{' '}
          <a href="https://forecouriq.co.uk" target="_blank" rel="noopener noreferrer" className="hover:text-hw-silver transition-colors underline underline-offset-2">
            ForecourIQ
          </a>
        </div>
      </div>
    </footer>
  )
}
