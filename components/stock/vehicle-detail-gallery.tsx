'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface GalleryProps {
  images: string[]
}

export default function VehicleDetailGallery({ images }: GalleryProps) {
  const [activeImage, setActiveImage] = useState(0)

  // Use a fallback if no images
  const displayImages = images.length > 0 ? images : ['https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2000']

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-[16/9] w-full rounded-[2px] overflow-hidden border border-hw-border">
        <Image
          src={displayImages[activeImage]}
          alt="Vehicle Detail"
          fill
          className="object-cover cursor-zoom-in"
        />
      </div>

      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {displayImages.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={`relative flex-shrink-0 w-24 aspect-video border-2 transition-all ${
                activeImage === i ? 'border-hw-gold' : 'border-hw-border hover:border-hw-silver/30'
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${i + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
