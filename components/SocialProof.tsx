"use client"

import type { InquiryContext } from "@/lib/inquiry"
import { Reveal } from "./Reveal"
import { AnimatedCounter } from "./ui/AnimatedCounter"
import { SpotlightCard } from "./ui/SpotlightCard"

const metrics = [
  ["$1.42B+", "Career Closed Estate Volume"],
  ["98.4%", "Average List-to-Sale Price Ratio"],
  ["18 Days", "Median Days on Market"],
  ["34%", "Closed Quietly Off-Market"],
]

const quotes = [
  {
    quote:
      "We wanted zero public footprint, no open houses, and no press leaks. Julian circulated our architectural dossier to four vetted principals within ten days and closed at $19.2M all-cash before the property ever touched the open market.",
    by: "Seller, Carbon Beach Architectural Residence ($19.2M)",
  },
  {
    quote:
      "Other brokerages told us our price target was unrealistic for the neighborhood. Julian’s cinema-grade monograph and private twilight salon brought two competing international buyers to the table, setting a new price-per-square-foot record for the enclave.",
    by: "Principal, Private Family Office ($24.8M)",
  },
  {
    quote:
      "Selling a custom-built hillside estate requires an advisor who speaks the language of architecture and engineering, not just square footage. Julian handled every structural dossier and buyer inquiry personally.",
    by: "Founder & Seller, Montecito Ridge Compound ($16.4M)",
  },
]

export function SocialProof({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return (
    <section
      id="track-record"
      className="relative scroll-mt-24 bg-[#f4f1eb] py-24 md:py-32"
    >
      {/* Top divider */}
      <div className="divider-glow absolute top-0 left-0 right-0" />

      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <Reveal>
          <p className="eyebrow text-center">AS FEATURED &amp; RECOGNIZED IN</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 text-center font-display text-lg tracking-wide text-[#514e48]/75 md:gap-x-14 md:text-xl">
            <span className="transition-colors hover:text-[#141414]">ARCHITECTURAL DIGEST</span>
            <span className="font-sans text-base font-medium tracking-tight transition-colors hover:text-[#141414]">
              THE WALL STREET JOURNAL
            </span>
            <span className="italic transition-colors hover:text-[#141414]">FINANCIAL TIMES</span>
            <span className="font-sans text-sm font-semibold tracking-[0.12em] transition-colors hover:text-[#141414]">
              ROBB REPORT
            </span>
            <span className="font-sans text-base tracking-[0.22em] transition-colors hover:text-[#141414]">
              DWELL
            </span>
          </div>
        </Reveal>

        {/* Scroll-triggered credibility stat counters */}
        <div className="mt-20 grid grid-cols-2 border-y border-[#dcd7cd] md:grid-cols-4">
          {metrics.map(([value, label], index) => (
            <Reveal
              key={label}
              delay={index * 0.05}
              className={`px-4 py-8 text-center md:px-6 md:py-10 ${
                index % 2 === 0 ? "border-r" : ""
              } ${index < 2 ? "border-b md:border-b-0" : ""} ${
                index === 1 ? "md:border-r" : ""
              } ${index === 2 ? "md:border-r" : ""} border-[#dcd7cd] transition-colors duration-200 hover:bg-[#eae6de]/40`}
            >
              <p className="font-display text-4xl md:text-5xl text-[#141414]">
                <AnimatedCounter value={value} />
              </p>
              <p className="mt-3 text-[0.58rem] uppercase leading-5 tracking-[0.14em] text-[#777168]">
                {label}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Testimonial Cards with subtle spotlight & layered depth */}
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {quotes.map((item, index) => (
            <Reveal key={item.by} delay={index * 0.08} className="h-full">
              <SpotlightCard className="flex h-full flex-col border border-[#dcd7cd] bg-white/60 p-7 md:p-8 shadow-layered shadow-layered-hover">
                <span className="font-display text-6xl leading-[0.7] text-[#a68a64]">“</span>
                <blockquote className="mt-5 flex-1 font-display text-[1.28rem] leading-[1.48] text-[#282621]">
                  {item.quote}
                </blockquote>
                <p className="mt-7 border-t border-[#dcd7cd] pt-4 text-[0.62rem] uppercase leading-5 tracking-[0.1em] text-[#777168]">
                  {item.by}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Interactive CTA text link */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() =>
              onInquiry({
                intent: "Selling a Property",
                subject: "Confidential Property Valuation",
              })
            }
            className="group relative inline-flex items-center gap-2 border-b border-[#a68a64] pb-1.5 text-sm text-[#292723] transition-all hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64]"
          >
            <span>Discuss your property’s valuation confidentially with Julian</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="divider-glow absolute bottom-0 left-0 right-0" />
    </section>
  )
}
