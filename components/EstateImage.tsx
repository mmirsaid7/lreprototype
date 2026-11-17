"use client"

import Image from "next/image"
import { useState } from "react"

export function EstateImage({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`image-frame relative overflow-hidden bg-[linear-gradient(135deg,#d8d1c4,#ede9e0_52%,#c7bdad)] ${className}`}>
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center" aria-label={alt}>
          <span className="font-display text-5xl text-[#a68a64]/55" aria-hidden="true">A&amp;V</span>
        </div>
      ) : (
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover transition-transform duration-700 hover:scale-105" priority={priority} onError={() => setFailed(true)} />
      )}
    </div>
  )
}
