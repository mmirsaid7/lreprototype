"use client"

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import { useMounted } from "@/lib/hooks"

export function AtmosphericBackground() {
  const mounted = useMounted()
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  // Gentle subtle parallax for layered depth
  const yLayer1 = useTransform(scrollY, [0, 2000], [0, -90])
  const yLayer2 = useTransform(scrollY, [0, 2000], [0, -160])

  if (!mounted) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 1. Base Animated Gradient Mesh */}
      <div className="absolute -inset-[20%] opacity-[0.07] animate-mesh">
        <div className="absolute top-1/4 left-1/5 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(166,138,100,0.85)_0%,rgba(166,138,100,0)_70%)] blur-[100px]" />
        <div className="absolute top-2/3 right-1/4 h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(212,184,150,0.7)_0%,rgba(212,184,150,0)_70%)] blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(90,87,81,0.5)_0%,rgba(90,87,81,0)_70%)] blur-[90px]" />
      </div>

      {/* 2. Precision Technical Dot/Grid with Radial Mask */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, #141414 1px, transparent 0)
          `,
          backgroundSize: "36px 36px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 35%, black 30%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 35%, black 30%, transparent 85%)",
        }}
      />

      {/* 3. Floating Geometric Accents & Coordinate Nodes (Parallax Layer 1) */}
      <motion.div
        style={{ y: reduceMotion ? 0 : yLayer1 }}
        className="absolute inset-0"
      >
        {/* Subtle Ring Top Right */}
        <div className="animate-float absolute top-[12%] right-[8%] h-44 w-44 rounded-full border border-[#a68a64]/15 opacity-60" />
        <div className="absolute top-[13.5%] right-[9.5%] h-32 w-32 rounded-full border border-dashed border-[#a68a64]/10 opacity-40" />

        {/* Technical Crosshair Marks */}
        <div className="absolute top-[28%] left-[7%] flex items-center justify-center text-[10px] tracking-widest text-[#a68a64]/25">
          <span>+</span>
        </div>
        <div className="absolute top-[52%] right-[11%] flex items-center justify-center text-[10px] tracking-widest text-[#a68a64]/25">
          <span>+</span>
        </div>
        <div className="absolute top-[78%] left-[12%] flex items-center justify-center text-[10px] tracking-widest text-[#a68a64]/20">
          <span>+</span>
        </div>
      </motion.div>

      {/* 4. Secondary Deeper Parallax Layer */}
      <motion.div
        style={{ y: reduceMotion ? 0 : yLayer2 }}
        className="absolute inset-0"
      >
        {/* Fine Architectural Anchor Line */}
        <div className="absolute top-[40%] left-[5%] h-24 w-px bg-gradient-to-b from-transparent via-[#a68a64]/20 to-transparent" />
        <div className="absolute top-[70%] right-[6%] h-32 w-px bg-gradient-to-b from-transparent via-[#a68a64]/20 to-transparent" />

        {/* Delicate Concentric Arc Bottom Left */}
        <div className="absolute top-[68%] left-[3%] h-64 w-64 rounded-full border border-[#a68a64]/10 opacity-30" />
      </motion.div>
    </div>
  )
}
