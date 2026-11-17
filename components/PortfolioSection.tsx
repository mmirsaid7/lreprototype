"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useState } from "react"
import { estates, type Estate } from "@/data/estates"
import type { InquiryContext } from "@/lib/inquiry"
import { EstateImage } from "./EstateImage"
import { Reveal } from "./Reveal"

type Filter = "all" | "active" | "sold"
const filters: { key: Filter; label: string }[] = [{ key: "all", label: "All Representations" }, { key: "active", label: "Active Exclusives" }, { key: "sold", label: "Notable Sales" }]

function EstateCard({ estate, index, onInquiry }: { estate: Estate; index: number; onInquiry: (context: InquiryContext) => void }) {
  const context: InquiryContext = estate.status === "active"
    ? { intent: "Acquiring an Estate", subject: estate.name }
    : { intent: "Selling a Property", subject: `Similar Estate Valuation — ${estate.name}` }
  return (
    <motion.article layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.4, delay: index * 0.04 }} className={index % 2 ? "md:mt-24" : ""}>
      <EstateImage src={estate.image} alt={estate.imageAlt} className="aspect-[1.16]" />
      <div className="flex items-center justify-between gap-4 pt-5">
        <span className="text-[0.59rem] tracking-[0.2em] text-[#8a7657]">{estate.tag}</span>
        <span className="text-[0.58rem] uppercase tracking-[0.16em] text-[#777168]">{estate.status === "active" ? "Available privately" : "Notable sale"}</span>
      </div>
      <h3 className="mt-3 font-display text-3xl leading-tight md:text-[2.15rem]">{estate.name} <span className="text-[#5a5751]">— {estate.location}</span></h3>
      <p className="mt-3 text-sm leading-6 text-[#5a5751]">{estate.price}</p>
      <p className="mt-1 text-[0.68rem] tracking-[0.08em] text-[#777168]">{estate.specs}</p>
      <button type="button" onClick={() => onInquiry(context)} className="group mt-5 border-b border-[#a68a64]/60 pb-1 text-[0.65rem] uppercase tracking-[0.15em] text-[#292723] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64]">Request Confidential Dossier <span className="inline-block transition-transform group-hover:translate-x-1">→</span></button>
    </motion.article>
  )
}

export function PortfolioSection({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  const [filter, setFilter] = useState<Filter>("all")
  const reduceMotion = useReducedMotion()
  const visibleEstates = estates.filter((estate) => filter === "all" || estate.status === filter)
  return (
    <section id="portfolio" className="scroll-mt-24 bg-[#faf9f6] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Reveal><p className="eyebrow">CURATED PORTFOLIO &amp; RECORD EXECUTIONS</p><h2 className="section-heading mt-5">Selected Estates &amp; Notable Sales.</h2></Reveal>
        <div role="tablist" aria-label="Filter estate portfolio" className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[#e5e2dc]">
          {filters.map((item) => <button key={item.key} type="button" role="tab" aria-selected={filter === item.key} onClick={() => setFilter(item.key)} className={`relative pb-4 text-[0.65rem] uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a68a64] ${filter === item.key ? "text-[#141414]" : "text-[#777168] hover:text-[#141414]"}`}><span>{item.label}</span>{filter === item.key && <motion.span layoutId="portfolio-filter" className="absolute inset-x-0 bottom-[-1px] h-px bg-[#a68a64]" transition={reduceMotion ? { duration: 0 } : { duration: 0.25 }} />}</button>)}
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-4">
          <AnimatePresence mode="popLayout">{visibleEstates.map((estate, index) => <EstateCard key={estate.id} estate={estate} index={index} onInquiry={onInquiry} />)}</AnimatePresence>
        </div>
      </div>
    </section>
  )
}
