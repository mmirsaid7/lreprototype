"use client"

import { Aperture, FileLock2, Film, Globe2 } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { Reveal } from "./Reveal"
import { SpotlightCard } from "./ui/SpotlightCard"
import { iconEntryVariants } from "@/lib/motion"

const pillars = [
  {
    number: "01",
    title: "Architectural Curation & Cinema Production",
    text: "Editorial twilight photography, 4K cinema-lens walkthrough films, and bespoke hardcover architectural monographs produced for each estate.",
    Icon: Aperture,
  },
  {
    number: "02",
    title: "30-to-60-Day Whisper Circulation",
    text: "Discreet pre-market circulation exclusively to Julian’s vetted global registry of family offices, wealth managers, and pre-qualified cash principals prior to public exposure.",
    Icon: Film,
  },
  {
    number: "03",
    title: "Tiered Data Room & NDA Security",
    text: "Floor plans, structural engineering dossiers, and owner identities are protected behind mandatory Non-Disclosure Agreements and verified liquid proof-of-funds screening.",
    Icon: FileLock2,
  },
  {
    number: "04",
    title: "Global Syndication & Private Salons",
    text: "Targeted placement across international financial publications paired with invitation-only twilight architectural salons hosted at the residence.",
    Icon: Globe2,
  },
]

export function ProgramSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="program" className="relative scroll-mt-24 bg-[#f4f1eb] py-24 md:py-32">
      {/* Top illuminated divider */}
      <div className="divider-glow absolute top-0 left-0 right-0" />

      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a68a64]" />
            <p className="eyebrow">THE AURELIA &amp; VANCE PROTOCOL</p>
          </div>
          <h2 className="section-heading mt-5 max-w-3xl">
            Four Pillars of Bespoke Seller Representation.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#5a5751]">
            Engineered to protect owner privacy while commanding peak global valuation.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-px bg-[#dcd7cd]">
          {pillars.map(({ number, title, text, Icon }, index) => (
            <Reveal
              key={number}
              delay={index * 0.08}
              className="h-full"
            >
              <SpotlightCard className="group h-full bg-[#f4f1eb] p-8 md:p-10 transition-colors duration-300 hover:bg-[#faf9f6]">
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <span className="font-display text-4xl text-[#a68a64] transition-transform duration-300 group-hover:scale-105 inline-block">
                      {number}
                    </span>
                    <span className="absolute -bottom-1 left-0 h-[1px] w-6 bg-[#a68a64]/40 transition-all duration-300 group-hover:w-10 group-hover:bg-[#a68a64]" />
                  </div>

                  {/* Scroll-triggered animated icon */}
                  <motion.div
                    variants={iconEntryVariants}
                    initial={reduceMotion ? false : "hidden"}
                    whileInView={reduceMotion ? undefined : "visible"}
                    viewport={{ once: true, amount: 0.4 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dcd7cd] bg-white/70 shadow-sm transition-all duration-300 group-hover:border-[#a68a64]/60 group-hover:bg-[#a68a64]/10 group-hover:scale-110"
                  >
                    <Icon
                      aria-hidden="true"
                      size={20}
                      strokeWidth={1.4}
                      className="text-[#a68a64] transition-transform duration-300 group-hover:rotate-6"
                    />
                  </motion.div>
                </div>

                <h3 className="mt-8 max-w-md font-display text-2xl leading-snug md:text-3xl text-[#141414] transition-colors duration-200 group-hover:text-black">
                  {title}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-7 text-[#5a5751]">
                  {text}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Bottom illuminated divider */}
      <div className="divider-glow absolute bottom-0 left-0 right-0" />
    </section>
  )
}
