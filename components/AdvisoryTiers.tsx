import { Check } from "lucide-react"
import type { InquiryContext } from "@/lib/inquiry"
import { Reveal } from "./Reveal"

const tiers = [
  { number: "01", title: "Private Whisper Mandate", ideal: "High-profile owners prioritizing 100% confidentiality & zero public footprint.", exposure: "Strictly Off-Market — vetted family office & private registry only.", media: "Private Architectural Dossier, Floor Plans & NDA-Gated Data Room.", fee: "Bespoke Success-Based Advisory. Zero upfront marketing retainer.", cta: "Inquire for Whisper Mandate →" },
  { number: "02", title: "Signature Architectural Representation", ideal: "Prime coastal & architectural estates seeking peak market valuation.", exposure: "Hybrid: 30-Day Whisper Launch followed by Curated Global Release.", media: "4K Cinema Film, Twilight Editorial Shoot & Bespoke Print Monograph.", fee: "Standard Tiered Commission. 100% of production costs absorbed by firm.", cta: "Request Signature Valuation →", featured: true },
  { number: "03", title: "Global Flagship & Trophy Mandate", ideal: "Ultra-rare trophy estates ($20M+) requiring international press & bespoke roadshows.", exposure: "Full International Syndication, PR Placement & Private Collector Showcases.", media: "All Signature Media + Architectural Staging Direction & Private Twilight Salon.", fee: "Custom Performance-Incentivized Tier with an escalating bonus above target record price.", cta: "Consult with Julian →" },
]

export function AdvisoryTiers({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return <section id="tiers" className="scroll-mt-24 bg-[#faf9f6] px-6 py-24 md:px-12 md:py-32">
    <div className="mx-auto max-w-[1240px]"><Reveal><p className="eyebrow">TRANSPARENT ADVISORY STRUCTURE</p><h2 className="section-heading mt-5 max-w-3xl">Three Tailored Representation Mandates.</h2><p className="mt-6 max-w-2xl text-sm leading-7 text-[#5a5751]">Zero upfront marketing retainers. Every mandate is structured around your privacy requirements and valuation objectives.</p></Reveal>
      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {tiers.map((tier, index) => <Reveal key={tier.number} delay={index * 0.07} className={`relative flex flex-col border p-7 md:p-8 ${tier.featured ? "border-[#a68a64]" : "border-[#e5e2dc]"}`}>
          {tier.featured && <p className="absolute -top-3 left-6 bg-[#faf9f6] px-2 text-[0.56rem] tracking-[0.2em] text-[#8c704c]">MOST SELECTED MANDATE</p>}
          <p className="text-[0.62rem] tracking-[0.2em] text-[#8c704c]">TIER {tier.number}</p><h3 className="mt-4 min-h-[5rem] font-display text-3xl leading-tight">{tier.title}</h3>
          <div className="mt-8 flex flex-col gap-6">
            {[ ["Ideal for", tier.ideal], ["Market exposure", tier.exposure], ["Media & production", tier.media], ["Fee structure", tier.fee] ].map(([label, text]) => <div key={label} className="border-t border-[#e5e2dc] pt-4"><p className="text-[0.58rem] uppercase tracking-[0.16em] text-[#8a8277]">{label}</p><p className="mt-2 text-sm leading-6 text-[#45423d]">{text}</p></div>)}
          </div>
          <button type="button" onClick={() => onInquiry({ intent: "Selling a Property", subject: tier.title })} className={`mt-9 flex min-h-12 items-center justify-center gap-2 px-4 text-[0.64rem] uppercase tracking-[0.13em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64] ${tier.featured ? "bg-[#141414] text-white hover:bg-[#34312c]" : "border border-[#c7c1b6] text-[#272520] hover:border-[#a68a64]"}`}><span>{tier.cta}</span>{tier.number === "02" && <Check aria-hidden="true" size={14} />}</button>
        </Reveal>)}
      </div>
    </div>
  </section>
}
