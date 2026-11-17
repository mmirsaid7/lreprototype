import { Aperture, FileLock2, Film, Globe2 } from "lucide-react"
import { Reveal } from "./Reveal"

const pillars = [
  { number: "01", title: "Architectural Curation & Cinema Production", text: "Editorial twilight photography, 4K cinema-lens walkthrough films, and bespoke hardcover architectural monographs produced for each estate.", Icon: Aperture },
  { number: "02", title: "30-to-60-Day Whisper Circulation", text: "Discreet pre-market circulation exclusively to Julian’s vetted global registry of family offices, wealth managers, and pre-qualified cash principals prior to public exposure.", Icon: Film },
  { number: "03", title: "Tiered Data Room & NDA Security", text: "Floor plans, structural engineering dossiers, and owner identities are protected behind mandatory Non-Disclosure Agreements and verified liquid proof-of-funds screening.", Icon: FileLock2 },
  { number: "04", title: "Global Syndication & Private Salons", text: "Targeted placement across international financial publications paired with invitation-only twilight architectural salons hosted at the residence.", Icon: Globe2 },
]

export function ProgramSection() {
  return <section id="program" className="scroll-mt-24 border-y border-[#e5e2dc] bg-[#f4f1eb] px-6 py-24 md:px-12 md:py-32">
    <div className="mx-auto max-w-[1240px]"><Reveal><p className="eyebrow">THE AURELIA &amp; VANCE PROTOCOL</p><h2 className="section-heading mt-5 max-w-3xl">Four Pillars of Bespoke Seller Representation.</h2><p className="mt-6 max-w-xl text-sm leading-7 text-[#5a5751]">Engineered to protect owner privacy while commanding peak global valuation.</p></Reveal>
      <div className="mt-14 grid md:grid-cols-2">
        {pillars.map(({ number, title, text, Icon }, index) => <Reveal key={number} delay={index * 0.06} className={`border-[#dcd7cd] py-8 md:px-10 md:py-10 ${index < 2 ? "border-b" : ""} ${index % 2 === 0 ? "md:border-r md:pl-0 md:pr-10" : "md:pl-10 md:pr-0"}`}>
          <div className="flex items-start justify-between"><span className="font-display text-4xl text-[#a68a64]">{number}</span><Icon aria-hidden="true" size={23} strokeWidth={1.25} className="text-[#a68a64]" /></div>
          <h3 className="mt-6 max-w-md font-display text-2xl leading-snug md:text-3xl">{title}</h3><p className="mt-4 max-w-lg text-sm leading-7 text-[#5a5751]">{text}</p>
        </Reveal>)}
      </div>
    </div>
  </section>
}
