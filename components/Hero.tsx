import { ArrowDown } from "lucide-react"
import { heroImage } from "@/data/estates"
import type { InquiryContext } from "@/lib/inquiry"
import { EstateImage } from "./EstateImage"

export function Hero({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return (
    <section id="top" className="relative flex h-[100svh] min-h-[760px] scroll-mt-24 items-end overflow-hidden bg-[#201e1b] pt-20 text-[#faf9f6]">
      <EstateImage src={heroImage} alt="Twilight view of a sculptural waterfront estate" className="hero-background !absolute !inset-0 !h-full !w-full opacity-80" priority />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/80 via-[#141414]/35 to-[#141414]/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/55 via-transparent to-[#141414]/15" />
      <div aria-hidden="true" className="hero-light-drift pointer-events-none absolute inset-0" />
      <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-28 pt-32 md:px-16 md:pb-36">
        <p className="mb-7 text-[0.67rem] tracking-[0.25em] text-[#d0b28b]">ARCHITECTURAL &amp; WATERFRONT PROPERTIES</p>
        <h1 className="max-w-4xl font-display text-5xl leading-[1.02] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[6.8rem]">Discreet Representation for Extraordinary Homes.</h1>
        <p className="mt-7 max-w-xl text-sm leading-7 text-white/80 md:text-base">Bespoke architectural storytelling and confidential private-client advisory — led personally by Julian Vance.</p>
        <button type="button" onClick={() => onInquiry({ intent: "Selling a Property", subject: "Confidential Property Valuation" })} className="mt-9 inline-flex min-h-14 items-center bg-[#a68a64] px-7 text-[0.68rem] uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#8f7451] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Schedule a Private Consultation</button>
      </div>
      <a href="#portfolio" aria-label="Scroll to selected estates" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[0.6rem] tracking-[0.2em] text-white/65 md:flex"><span className="h-px w-12 bg-[#d0b28b]" /><ArrowDown size={15} strokeWidth={1.25} /></a>
    </section>
  )
}
