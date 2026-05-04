import React from 'react'

export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="bg-hw-surface border border-hw-border rounded-[2px] h-[400px]">
          <div className="aspect-[16/9] bg-hw-raised mb-4"></div>
          <div className="p-5 space-y-4">
            <div className="h-4 bg-hw-raised w-1/2"></div>
            <div className="h-6 bg-hw-raised w-3/4"></div>
            <div className="h-4 bg-hw-raised w-full"></div>
            <div className="h-10 bg-hw-raised w-full mt-6"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
