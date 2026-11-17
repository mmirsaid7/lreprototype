import { agentImage } from "@/data/estates"
import type { InquiryContext } from "@/lib/inquiry"
import { EstateImage } from "./EstateImage"
import { Reveal } from "./Reveal"

export function AgentAuthority({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return <section className="bg-[#faf9f6] px-6 py-24 md:px-12 md:py-32"><div className="mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
    <Reveal><EstateImage src={agentImage} alt="Editorial portrait representing managing partner Julian Vance" className="aspect-[0.83] border border-[#e5e2dc] grayscale" /></Reveal>
    <Reveal delay={0.1}><p className="eyebrow">MANAGING PARTNER &amp; SENIOR ESTATES DIRECTOR</p><h2 className="mt-5 font-display text-5xl md:text-6xl">Julian Vance</h2><p className="mt-5 text-[0.64rem] uppercase tracking-[0.12em] text-[#777168]">California DRE #02084912 · 16 Years Private Client Advisory</p>
      <p className="mt-8 max-w-2xl text-[0.98rem] leading-8 text-[#5a5751]">With 16 years advising founders, architects, and multi-generational family offices, Julian Vance specializes in discreet, high-impact representation—combining bespoke architectural storytelling with direct global private-client reach. Julian strictly limits active mandates so every client receives principal-level execution from initial valuation to final closing.</p>
      <div className="mt-8 border-t border-[#e5e2dc] pt-5 text-sm text-[#45423d]"><p className="mb-2 text-[0.58rem] uppercase tracking-[0.18em] text-[#8a8277]">Direct Private Desk</p><a href="tel:+13105550194" className="hover:text-[#8a704e]">+1 (310) 555-0194</a><span className="mx-3 text-[#c7c1b6]">·</span><a href="mailto:julian@aureliavance.com" className="hover:text-[#8a704e]">julian@aureliavance.com</a></div>
      <button type="button" onClick={() => onInquiry({ intent: "Selling a Property", subject: "Confidential Property Valuation" })} className="mt-8 min-h-12 bg-[#141414] px-6 text-[0.65rem] uppercase tracking-[0.15em] text-white hover:bg-[#34312c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64]">Arrange a Confidential Valuation</button>
    </Reveal>
  </div></section>
}
