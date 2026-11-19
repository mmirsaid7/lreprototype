"use client"

import { ArrowDown } from "lucide-react"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import { heroImage } from "@/data/estates"
import type { InquiryContext } from "@/lib/inquiry"
import { EstateImage } from "./EstateImage"
import { wordRevealContainer, wordRevealItem } from "@/lib/motion"

export function Hero({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  // Fade out scroll indicator once scrolled past 120px
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 120], [1, 0])

  const words = [
    { text: "Discreet", highlight: false },
    { text: "Representation", highlight: false },
    { text: "for", highlight: false },
    { text: "Extraordinary", highlight: true },
    { text: "Homes.", highlight: false },
  ]

  return (
    <section
      id="top"
      className="relative flex h-[100svh] min-h-[760px] scroll-mt-24 items-end overflow-hidden bg-[#181614] pt-20 text-[#faf9f6]"
    >
      {/* Background Architectural Image */}
      <EstateImage
        src={heroImage}
        alt="Twilight view of a sculptural waterfront estate"
        className="hero-background !absolute !inset-0 !h-full !w-full opacity-75"
        priority
      />

      {/* Atmospheric Vignette and Gradient Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-[#141414]/45 to-[#141414]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-transparent to-[#141414]/25" />
      <div aria-hidden="true" className="hero-light-drift pointer-events-none absolute inset-0" />

      {/* Ambient Glowing Radial Accent behind Hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 left-1/4 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(166,138,100,0.18)_0%,transparent_70%)] blur-[90px]"
      />

      {/* Secondary Systems / Workflow Flow Lines (B2B Precision Visual) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a68a64" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#d4b896" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a68a64" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {/* Subtle flowing data path */}
        <path
          d="M -100 250 C 300 200, 600 480, 1200 420 S 1800 600, 2200 550"
          fill="none"
          stroke="url(#streamGrad)"
          strokeWidth="1.25"
          className="animate-dash-stream"
        />
        <path
          d="M -50 480 C 400 520, 800 300, 1400 380 S 1900 200, 2200 280"
          fill="none"
          stroke="url(#streamGrad)"
          strokeWidth="0.75"
          opacity="0.6"
          className="animate-dash-stream"
        />
        {/* Discrete technical node intersections */}
        <circle cx="300" cy="200" r="2.5" fill="#d4b896" opacity="0.7" />
        <circle cx="600" cy="480" r="2.5" fill="#d4b896" opacity="0.7" />
        <circle cx="1200" cy="420" r="2.5" fill="#d4b896" opacity="0.7" />
        <circle cx="800" cy="300" r="2.5" fill="#d4b896" opacity="0.7" />
      </svg>

      {/* Hero Content */}
      <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-28 pt-32 md:px-16 md:pb-36 z-10">
        {/* Letter-spacing animated eyebrow */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, letterSpacing: "0.15em", y: 12 }}
          animate={reduceMotion ? undefined : { opacity: 1, letterSpacing: "0.25em", y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 text-[0.67rem] tracking-[0.25em] text-[#d0b28b] uppercase font-medium"
        >
          Architectural &amp; Waterfront Properties
        </motion.p>

        {/* Sequential word-by-word headline reveal */}
        <motion.h1
          variants={wordRevealContainer}
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
          className="max-w-4xl font-display text-5xl leading-[1.02] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[6.8rem] hero-text-shadow"
        >
          {words.map((item, idx) => (
            <span key={idx} className="inline-block overflow-hidden mr-[0.28em] align-bottom pb-1">
              <motion.span
                variants={wordRevealItem}
                className={`inline-block ${
                  item.highlight
                    ? "text-gradient-gold italic font-medium pr-1"
                    : "text-[#faf9f6]"
                }`}
              >
                {item.text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Animated accent underline under key phrase */}
        <div className="mt-2 h-[2px] w-48 overflow-hidden">
          <motion.div
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={reduceMotion ? undefined : { scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="h-full w-full bg-gradient-to-r from-[#d0b28b] via-[#a68a64] to-transparent"
          />
        </div>

        {/* Subtitle with fade-in-up */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 max-w-xl text-sm leading-7 text-white/85 md:text-base font-normal hero-text-shadow"
        >
          Bespoke architectural storytelling and confidential private-client advisory — led personally by Julian Vance.
        </motion.p>

        {/* Pulsing Glow CTA Button */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 inline-block"
        >
          <div className="relative group">
            {/* Ambient Pulse Ring */}
            <div className="absolute -inset-1 rounded-sm bg-gradient-to-r from-[#d0b28b] to-[#a68a64] opacity-35 blur-md transition-opacity duration-300 group-hover:opacity-75 animate-pulse-glow" />
            <button
              type="button"
              onClick={() => onInquiry({ intent: "Selling a Property", subject: "Confidential Property Valuation" })}
              className="relative inline-flex min-h-14 items-center bg-[#a68a64] px-8 text-[0.68rem] uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#917652] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98]"
            >
              Schedule a Private Consultation
            </button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator with auto-fade on scroll */}
      <motion.a
        href="#portfolio"
        style={{ opacity: reduceMotion ? 1 : scrollIndicatorOpacity }}
        aria-label="Scroll to selected estates"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 text-[0.6rem] tracking-[0.2em] text-white/70 transition-colors hover:text-white md:flex group"
      >
        <span className="h-px w-12 bg-[#d0b28b] transition-all duration-300 group-hover:w-16" />
        <span className="animate-bounce">
          <ArrowDown size={15} strokeWidth={1.5} />
        </span>
      </motion.a>
    </section>
  )
}
