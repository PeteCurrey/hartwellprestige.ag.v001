'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
  { name: 'Our Stock', href: '/stock' },
  { name: 'Finance', href: '/finance' },
  { name: 'Part Exchange', href: '/part-exchange' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full h-[72px] z-50 transition-all duration-300 flex items-center px-6 md:px-12',
        scrolled
          ? 'bg-hw-void/90 backdrop-blur-md border-b border-hw-border'
          : 'bg-transparent'
      )}
    >
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        {/* Brand Wordmark */}
        <Link href="/" className="flex flex-col group">
          <span className="font-syne font-bold text-[18px] leading-tight text-hw-cream tracking-[0.06em] uppercase">
            Hartwell
          </span>
          <span className="font-syne font-normal text-[10px] leading-tight text-hw-pewter tracking-[0.2em] uppercase">
            Motor Group
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-syne text-[13px] tracking-[0.04em] uppercase transition-colors relative group',
                pathname === link.href ? 'text-hw-cream' : 'text-hw-silver hover:text-hw-cream'
              )}
            >
              {link.name}
              <span 
                className={cn(
                  "absolute -bottom-1 left-0 w-0 h-[1px] bg-hw-gold transition-all duration-300 group-hover:w-full",
                  pathname === link.href && "w-full"
                )} 
              />
            </Link>
          ))}
        </nav>

        {/* Enquire Button */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:block font-syne font-bold text-[12px] tracking-[0.1em] uppercase px-5 py-2.5 border border-hw-gold text-hw-cream rounded-[2px] hover:bg-hw-gold/10 transition-colors"
          >
            Enquire
          </Link>
          
          {/* Mobile Menu Toggle (Placeholder) */}
          <button className="md:hidden text-hw-cream">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="6" x2="20" y2="6"></line>
              <line x1="4" y1="18" x2="20" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
