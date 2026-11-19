"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "framer-motion"

interface AnimatedCounterProps {
  value: string
  className?: string
  duration?: number
}

interface ParsedMetric {
  prefix: string
  numValue: number
  decimals: number
  suffix: string
}

function parseMetricString(str: string): ParsedMetric {
  // Matches optional prefix (like $), the numeric part (integer or float), and suffix (like B+, %, Days)
  const regex = /^([^\d.]*)([\d.]+)(.*)$/
  const match = str.trim().match(regex)

  if (!match) {
    return { prefix: "", numValue: 0, decimals: 0, suffix: str }
  }

  const prefix = match[1] || ""
  const numValue = parseFloat(match[2]) || 0
  const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0
  const suffix = match[3] || ""

  return { prefix, numValue, decimals, suffix }
}

export function AnimatedCounter({ value, className = "", duration = 1.6 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const reduceMotion = useReducedMotion()

  const { prefix, numValue, decimals, suffix } = parseMetricString(value)
  const [displayNumber, setDisplayNumber] = useState(reduceMotion ? numValue : 0)

  useEffect(() => {
    if (reduceMotion) {
      setDisplayNumber(numValue)
      return
    }

    if (!isInView) return

    let startTime: number | null = null
    let animationFrameId: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)

      // Ease-out cubic: 1 - Math.pow(1 - progress, 3)
      const easeOutProgress = 1 - Math.pow(1 - progress, 3)
      const current = easeOutProgress * numValue

      setDisplayNumber(current)

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        setDisplayNumber(numValue)
      }
    }

    animationFrameId = requestAnimationFrame(animate)

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
    }
  }, [isInView, numValue, duration, reduceMotion])

  const formattedNumber = displayNumber.toFixed(decimals)

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  )
}
