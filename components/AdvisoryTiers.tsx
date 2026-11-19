"use client"

import { Check, Sparkles } from "lucide-react"
import type { InquiryContext } from "@/lib/inquiry"
import { Reveal } from "./Reveal"
import { SpotlightCard } from "./ui/SpotlightCard"

const tiers = [
  {
    number: "01",
    title: "Private Whisper Mandate",
    ideal: "High-profile owners prioritizing 100% confidentiality & zero public footprint.",
    exposure: "Strictly Off-Market — vetted family office & private registry only.",
    media: "Private Architectural Dossier, Floor Plans & NDA-Gated Data Room.",
    fee: "Bespoke Success-Based Advisory. Zero upfront marketing retainer.",
    cta: "Inquire for Whisper Mandate",
  },
  {
    number: "02",
    title: "Signature Architectural Representation",
    ideal: "Prime coastal & architectural estates seeking peak market valuation.",
    exposure: "Hybrid: 30-Day Whisper Launch followed by Curated Global Release.",
    media: "4K Cinema Film, Twilight Editorial Shoot & Bespoke Print Monograph.",
    fee: "Standard Tiered Commission. 100% of production costs absorbed by firm.",
    cta: "Request Signature Valuation",
    featured: true,
  },
  {
    number: "03",
    title: "Global Flagship & Trophy Mandate",
    ideal: "Ultra-rare trophy estates ($20M+) requiring international press & bespoke roadshows.",
    exposure: "Full International Syndication, PR Placement & Private Collector Showcases.",
    media: "All Signature Media + Architectural Staging Direction & Private Twilight Salon.",
    fee: "Custom Performance-Incentivized Tier with an escalating bonus above target record price.",
    cta: "Consult with Julian",
  },
]

export function AdvisoryTiers({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return (
    <section id="tiers" className="relative scroll-mt-24 bg-[#faf9f6] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a68a64]" />
            <p className="eyebrow">TRANSPARENT ADVISORY STRUCTURE</p>
          </div>
          <h2 className="section-heading mt-5 max-w-3xl">
            Three Tailored Representation Mandates.
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#5a5751]">
            Zero upfront marketing retainers. Every mandate is structured around your privacy
            requirements and valuation objectives.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, index) => (
            <Reveal key={tier.number} delay={index * 0.08} className="h-full">
              <SpotlightCard
                className={`relative flex h-full flex-col p-8 md:p-9 transition-all duration-300 shadow-layered shadow-layered-hover ${
                  tier.featured
                    ? "border-2 border-[#a68a64] bg-[#fbf9f4]"
                    : "border border-[#e5e2dc] bg-[#faf9f6]"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3.5 left-7 flex items-center gap-1.5 bg-[#141414] px-3 py-0.5 text-[0.56rem] tracking-[0.2em] text-[#faf9f6] uppercase shadow-sm">
                    <Sparkles size={11} className="text-[#d0b28b]" />
                    <span>Most Selected Mandate</span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <p className="text-[0.62rem] font-medium tracking-[0.2em] text-[#8c704c]">
                    TIER {tier.number}
                  </p>
                  {tier.featured && (
                    <span className="h-2 w-2 rounded-full bg-[#a68a64] animate-ping opacity-75" />
                  )}
                </div>

                <h3 className="mt-4 min-h-[5rem] font-display text-3xl leading-tight text-[#141414]">
                  {tier.title}
                </h3>

                <div className="mt-6 flex flex-1 flex-col gap-5">
                  {[
                    ["Ideal for", tier.ideal],
                    ["Market exposure", tier.exposure],
                    ["Media & production", tier.media],
                    ["Fee structure", tier.fee],
                  ].map(([label, text]) => (
                    <div key={label} className="border-t border-[#e5e2dc] pt-3.5">
                      <p className="text-[0.58rem] uppercase tracking-[0.16em] text-[#8a8277]">
                        {label}
                      </p>
                      <p className="mt-1.5 text-sm leading-6 text-[#45423d]">{text}</p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onInquiry({ intent: "Selling a Property", subject: tier.title })
                  }
                  className={`mt-9 flex min-h-12 w-full items-center justify-center gap-2 px-4 text-[0.66rem] uppercase tracking-[0.15em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64] active:scale-[0.98] ${
                    tier.featured
                      ? "bg-[#141414] text-white hover:bg-[#2e2a25] shadow-md hover:shadow-lg"
                      : "border border-[#c7c1b6] text-[#272520] hover:border-[#a68a64] hover:bg-[#f4f1eb]"
                  }`}
                >
                  <span>{tier.cta}</span>
                  {tier.featured ? (
                    <Check aria-hidden="true" size={14} className="text-[#d0b28b]" />
                  ) : (
                    <span className="text-xs">→</span>
                  )}
                </button>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
