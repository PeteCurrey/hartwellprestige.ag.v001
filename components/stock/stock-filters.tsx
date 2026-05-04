'use client'

import React, { useState } from 'react'
import { Vehicle } from '@/lib/api'

interface StockFiltersProps {
  vehicles: Vehicle[]
}

export default function StockFilters({ vehicles }: StockFiltersProps) {
  const [search, setSearch] = useState('')
  
  // Extract unique makes for the filter
  const makes = Array.from(new Set(vehicles.map(v => v.make))).sort()

  return (
    <div className="sticky top-[72px] z-40 bg-hw-carbon border-b border-hw-border py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center">
        {/* Search */}
        <div className="flex-grow min-w-[200px]">
          <input
            type="text"
            placeholder="Search make, model or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-hw-void border border-hw-border text-hw-cream px-4 py-2 text-[13px] font-syne focus:outline-none focus:border-hw-gold transition-colors"
          />
        </div>

        {/* Make Filter */}
        <select className="bg-hw-void border border-hw-border text-hw-silver px-4 py-2 text-[13px] font-syne focus:outline-none focus:border-hw-gold min-w-[140px]">
          <option value="">All Makes</option>
          {makes.map(make => (
            <option key={make} value={make}>{make}</option>
          ))}
        </select>

        {/* Price Range */}
        <select className="bg-hw-void border border-hw-border text-hw-silver px-4 py-2 text-[13px] font-syne focus:outline-none focus:border-hw-gold min-w-[140px]">
          <option value="">Price Range</option>
          <option value="0-25000">Up to £25,000</option>
          <option value="25000-50000">£25,000 - £50,000</option>
          <option value="50000-75000">£50,000 - £75,000</option>
          <option value="75000+">£75,000+</option>
        </select>

        {/* Body Type */}
        <select className="bg-hw-void border border-hw-border text-hw-silver px-4 py-2 text-[13px] font-syne focus:outline-none focus:border-hw-gold min-w-[140px]">
          <option value="">Body Type</option>
          <option value="coupe">Coupe</option>
          <option value="sedan">Saloon</option>
          <option value="suv">SUV</option>
          <option value="convertible">Convertible</option>
        </select>

        {/* Sort */}
        <div className="ml-auto flex items-center gap-2">
          <span className="font-mono text-[10px] text-hw-pewter uppercase tracking-widest hidden sm:inline">Sort by:</span>
          <select className="bg-transparent text-hw-cream text-[13px] font-syne focus:outline-none cursor-pointer">
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="mileage-asc">Mileage: Low to High</option>
          </select>
        </div>
      </div>
    </div>
  )
}
