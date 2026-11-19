"use client"

import type { InquiryContext } from "@/lib/inquiry"

const links = [
  ["Portfolio", "#portfolio"],
  ["The Program", "#program"],
  ["Advisory Tiers", "#tiers"],
  ["Track Record", "#track-record"],
  ["Briefing", "#briefing"],
]

export function Navbar({ onInquiry }: { onInquiry: (context: InquiryContext) => void }) {
  const openGeneral = () => onInquiry({ intent: "Selling a Property", subject: "Confidential Property Valuation" })

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#e5e2dc]/80 bg-[#faf9f6]/90 backdrop-blur-md transition-all">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-3 px-5 sm:gap-x-6 md:px-10 lg:h-20 lg:flex-nowrap">
          <a href="#top" aria-label="Aurelia and Vance Private Estates home" className="group flex h-16 shrink-0 flex-col justify-center leading-none lg:h-auto">
            <span className="font-display text-[1rem] tracking-[0.04em] transition-colors group-hover:text-[#a68a64] sm:text-[1.35rem] sm:tracking-[0.06em]">AURELIA &amp; VANCE</span>
            <span className="mt-1.5 text-[0.55rem] tracking-[0.28em] text-[#5a5751] sm:text-[0.58rem]">PRIVATE ESTATES</span>
          </a>
          <button type="button" onClick={openGeneral} className="h-10 shrink-0 whitespace-nowrap bg-[#141414] px-3 text-[0.58rem]! uppercase leading-none! tracking-[0.08em] text-[#faf9f6] transition-all hover:bg-[#2b2723] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64] sm:h-11 sm:px-6 sm:text-[0.68rem]! sm:tracking-[0.15em] lg:order-last">Consult with Julian</button>
          <nav aria-label="Primary navigation" className="-mx-5 w-[calc(100%+2.5rem)] overflow-x-auto border-t border-[#e5e2dc] md:-mx-10 md:w-[calc(100%+5rem)] lg:mx-0 lg:w-auto lg:overflow-visible lg:border-t-0">
            <ul className="flex min-w-max items-center gap-6 px-5 py-3 md:justify-center md:px-10 lg:gap-7 lg:p-0">
              {links.map(([label, href]) => <li key={href}><a href={href} className="nav-link whitespace-nowrap">{label}</a></li>)}
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}
