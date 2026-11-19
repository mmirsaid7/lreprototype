import { Minus, Plus } from "lucide-react"
import type { InquiryContext } from "@/lib/inquiry"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Reveal } from "./Reveal"

const faqs = [
  [
    "How do you protect our privacy and prevent unqualified buyers from touring our home?",
    "Every prospective buyer and their representative must execute a binding Non-Disclosure Agreement and provide verified liquid proof-of-funds or private bank confirmation prior to receiving floor plans, exact parcel details, or a private appointment. Julian personally accompanies every single showing.",
  ],
  [
    "If we choose the Private Whisper Mandate, do we risk leaving money on the table by staying off-market?",
    "Controlled scarcity often drives premium offers. Our 30-to-60-day Whisper Mandate places your estate directly before vetted family offices and cash principals who value uncontested access. If your target price is not achieved privately, we transition seamlessly into our Signature Global Release.",
  ],
  [
    "Are there upfront retainers for cinema-grade filming, twilight shoots, and print monographs?",
    "Zero upfront costs. Aurelia & Vance absorbs 100% of architectural film production, editorial photography, custom monographs, and private salon hosting. Our advisory fee is strictly performance-based upon a successful closing.",
  ],
  [
    "Will our estate be delegated to junior agents after signing?",
    "Never. Julian Vance strictly caps active mandates to guarantee principal-level advisory. From architectural curation and buyer vetting to final negotiation, Julian handles every step personally.",
  ],
  [
    "How do you accurately value bespoke architecture when there are no direct neighborhood comps?",
    "Standard price-per-square-foot formulas fail custom estates. We prepare a comprehensive provenance and replacement-cost dossier accounting for architectural pedigree, land scarcity, bespoke engineering, and real-time international buyer demand.",
  ],
]

export function AdvisoryFaq({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return (
    <section id="briefing" className="relative scroll-mt-24 bg-[#faf9f6] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a68a64]" />
              <p className="eyebrow">PRIVATE SELLER BRIEFING</p>
            </div>
            <h2 className="section-heading mt-5">Clarity &amp; Discretion Before You Commit.</h2>
            <p className="mt-6 text-sm leading-7 text-[#5a5751]">
              Addressing key considerations around privacy, off-market execution, production
              investment, and architectural valuation.
            </p>
            <button
              type="button"
              onClick={() =>
                onInquiry({
                  intent: "Selling a Property",
                  subject: "Confidential Property Valuation",
                })
              }
              className="group mt-7 inline-flex items-center gap-1.5 border-b border-[#a68a64] pb-1 text-sm text-[#141414] transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64]"
            >
              <span>Ask Julian a confidential question</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <Accordion multiple={false} className="border-t border-[#e5e2dc]">
            {faqs.map(([question, answer], index) => (
              <AccordionItem
                key={question}
                value={`faq-${index}`}
                className="border-b border-[#e5e2dc] transition-colors duration-200 hover:border-[#a68a64]/50"
              >
                <AccordionTrigger className="group/trigger gap-5 py-6 font-display text-xl leading-snug transition-colors hover:no-underline md:text-2xl text-left">
                  <span className="group-hover/trigger:text-black">{question}</span>
                  <span className="relative mt-1 text-[#a68a64] transition-transform duration-300">
                    <Plus
                      size={17}
                      strokeWidth={1.5}
                      className="group-aria-expanded/accordion-trigger:hidden"
                    />
                    <Minus
                      size={17}
                      strokeWidth={1.5}
                      className="hidden group-aria-expanded/accordion-trigger:block"
                    />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-9 text-sm leading-7 text-[#5a5751]">
                  <p>{answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
