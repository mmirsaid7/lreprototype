import { agentImage } from "@/data/estates"
import type { InquiryContext } from "@/lib/inquiry"
import { EstateImage } from "./EstateImage"
import { Reveal } from "./Reveal"

export function AgentAuthority({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return (
    <section className="relative bg-[#faf9f6] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <Reveal>
          <div className="group relative overflow-hidden border border-[#e5e2dc] shadow-layered shadow-layered-hover">
            <EstateImage
              src={agentImage}
              alt="Editorial portrait representing managing partner Julian Vance"
              className="aspect-[0.83] grayscale transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Subtle light vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a68a64]" />
            <p className="eyebrow">MANAGING PARTNER &amp; SENIOR ESTATES DIRECTOR</p>
          </div>
          <h2 className="mt-5 font-display text-5xl md:text-6xl text-[#141414]">
            Julian Vance
          </h2>
          <p className="mt-5 text-[0.64rem] uppercase tracking-[0.14em] text-[#777168]">
            California DRE #02084912 · 16 Years Private Client Advisory
          </p>
          <p className="mt-8 max-w-2xl text-[0.98rem] leading-8 text-[#5a5751]">
            With 16 years advising founders, architects, and multi-generational family offices,
            Julian Vance specializes in discreet, high-impact representation—combining bespoke
            architectural storytelling with direct global private-client reach. Julian strictly
            limits active mandates so every client receives principal-level execution from initial
            valuation to final closing.
          </p>

          <div className="mt-8 border-t border-[#e5e2dc] pt-5 text-sm text-[#45423d]">
            <p className="mb-2 text-[0.58rem] uppercase tracking-[0.18em] text-[#8a8277]">
              Direct Private Desk
            </p>
            <div className="flex items-center gap-2">
              <a
                href="tel:+13105550194"
                className="transition-colors hover:text-[#8a704e]"
              >
                +1 (310) 555-0194
              </a>
              <span className="text-[#c7c1b6]">·</span>
              <a
                href="mailto:julian@aureliavance.com"
                className="transition-colors hover:text-[#8a704e]"
              >
                julian@aureliavance.com
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onInquiry({
                intent: "Selling a Property",
                subject: "Confidential Property Valuation",
              })
            }
            className="mt-8 min-h-12 bg-[#141414] px-7 text-[0.65rem] uppercase tracking-[0.16em] text-white transition-all duration-200 hover:bg-[#2b2723] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64] active:scale-[0.98]"
          >
            Arrange a Confidential Valuation
          </button>
        </Reveal>
      </div>
    </section>
  )
}
