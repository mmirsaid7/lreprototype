"use client"

import type { InquiryContext } from "@/lib/inquiry"
import { Reveal } from "./Reveal"

const links = [
  ["Portfolio", "#portfolio"],
  ["The Program", "#program"],
  ["Advisory Tiers", "#tiers"],
  ["Track Record", "#track-record"],
  ["Briefing", "#briefing"],
]

export function Footer({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  return (
    <footer>
      {/* Primary CTA Section with glowing radial accents and modern depth */}
      <section className="relative overflow-hidden bg-[#141414] px-6 py-24 text-[#faf9f6] md:px-12 md:py-32">
        {/* Glowing radial-gradient accent behind CTA section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(166,138,100,0.18)_0%,transparent_70%)] blur-[100px]"
        />

        {/* Floating subtle geometric elements */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-12 h-36 w-36 rounded-full border border-[#a68a64]/10 opacity-40 animate-float"
        />

        <div className="relative mx-auto max-w-[1240px] z-10">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c1a47d]" />
              <p className="eyebrow text-[#c1a47d]">CONFIDENTIAL ADVISORY</p>
            </div>
            <h2 className="mt-6 max-w-4xl font-display text-5xl leading-[1.08] md:text-6xl lg:text-7xl">
              Your property deserves{" "}
              <span className="text-gradient-gold italic">discreet, architectural</span>{" "}
              representation.
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/70">
              Initiate a direct, no-obligation conversation with Julian Vance regarding your
              estate’s market positioning.
            </p>

            <div className="mt-9 inline-block">
              <div className="relative group">
                {/* Ambient Pulse Ring */}
                <div className="absolute -inset-1 rounded-sm bg-gradient-to-r from-[#d0b28b] to-[#a68a64] opacity-35 blur-md transition-opacity duration-300 group-hover:opacity-75 animate-pulse-glow" />
                <button
                  type="button"
                  onClick={() =>
                    onInquiry({
                      intent: "Selling a Property",
                      subject: "Confidential Property Valuation",
                    })
                  }
                  className="relative min-h-13 bg-[#a68a64] px-8 text-[0.66rem] uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#8f7451] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98]"
                >
                  Initiate a Private Conversation
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer base line and copyright */}
      <div className="border-t border-[#262626] bg-[#0f0f0f] px-6 py-8 text-[#faf9f6] md:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[0.6rem] tracking-[0.15em] font-medium">
              AURELIA &amp; VANCE PRIVATE ESTATES
            </p>
            <p className="mt-2 text-[0.68rem] text-white/55">
              450 N. Canon Drive, Suite 300, Beverly Hills / Montecito
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-[0.62rem] text-white/60">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-[0.58rem] text-white/50">
            <span>DRE #02084912</span>
            <span>Equal Housing Opportunity</span>
            <a
              href="#privacy"
              onClick={(event) => event.preventDefault()}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={(event) => event.preventDefault()}
              className="transition-colors hover:text-white"
            >
              Terms of Advisory
            </a>
            <span>© 2026 Aurelia &amp; Vance</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
