"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useState } from "react"
import { estates, type Estate } from "@/data/estates"
import type { InquiryContext } from "@/lib/inquiry"
import { EstateImage } from "./EstateImage"
import { Reveal } from "./Reveal"

type Filter = "all" | "active" | "sold"
const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All Representations" },
  { key: "active", label: "Active Exclusives" },
  { key: "sold", label: "Notable Sales" },
]

function EstateCard({
  estate,
  index,
  onInquiry,
}: {
  estate: Estate
  index: number
  onInquiry: (context: InquiryContext) => void
}) {
  const context: InquiryContext =
    estate.status === "active"
      ? { intent: "Acquiring an Estate", subject: estate.name }
      : { intent: "Selling a Property", subject: `Similar Estate Valuation — ${estate.name}` }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group ${index % 2 ? "md:mt-24" : ""}`}
    >
      <div className="relative overflow-hidden border border-[#e5e2dc] bg-[#f4f1eb] transition-all duration-500 group-hover:border-[#a68a64]/60 group-hover:shadow-xl">
        <EstateImage
          src={estate.image}
          alt={estate.imageAlt}
          className="aspect-[1.16] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Subtle hover gradient veil */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex items-center justify-between gap-4 pt-5">
        <span className="text-[0.59rem] font-medium tracking-[0.2em] text-[#8a7657]">
          {estate.tag}
        </span>
        <span className="text-[0.58rem] uppercase tracking-[0.16em] text-[#777168]">
          {estate.status === "active" ? "Available privately" : "Notable sale"}
        </span>
      </div>

      <h3 className="mt-3 font-display text-3xl leading-tight transition-colors duration-200 group-hover:text-black md:text-[2.15rem]">
        {estate.name} <span className="text-[#5a5751]">— {estate.location}</span>
      </h3>
      <p className="mt-3 text-sm font-medium leading-6 text-[#35332f]">{estate.price}</p>
      <p className="mt-1 text-[0.68rem] tracking-[0.08em] text-[#777168]">{estate.specs}</p>

      <button
        type="button"
        onClick={() => onInquiry(context)}
        className="group/btn relative mt-5 inline-flex items-center gap-1.5 border-b border-[#a68a64]/60 pb-1 text-[0.65rem] uppercase tracking-[0.15em] text-[#292723] transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64]"
      >
        <span>Request Confidential Dossier</span>
        <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-1">
          →
        </span>
      </button>
    </motion.article>
  )
}

export function PortfolioSection({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  const [filter, setFilter] = useState<Filter>("all")
  const reduceMotion = useReducedMotion()
  const visibleEstates = estates.filter((estate) => filter === "all" || estate.status === filter)

  return (
    <section id="portfolio" className="relative scroll-mt-24 bg-[#faf9f6] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a68a64]" />
            <p className="eyebrow">CURATED PORTFOLIO &amp; RECORD EXECUTIONS</p>
          </div>
          <h2 className="section-heading mt-5">Selected Estates &amp; Notable Sales.</h2>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter estate portfolio"
          className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[#e5e2dc]"
        >
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={filter === item.key}
              onClick={() => setFilter(item.key)}
              className={`relative pb-4 text-[0.65rem] uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a68a64] ${
                filter === item.key ? "text-[#141414] font-medium" : "text-[#777168] hover:text-[#141414]"
              }`}
            >
              <span>{item.label}</span>
              {filter === item.key && (
                <motion.span
                  layoutId="portfolio-filter"
                  className="absolute inset-x-0 bottom-[-1px] h-0.5 bg-[#a68a64]"
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.25 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-4">
          <AnimatePresence mode="popLayout">
            {visibleEstates.map((estate, index) => (
              <EstateCard
                key={estate.id}
                estate={estate}
                index={index}
                onInquiry={onInquiry}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
