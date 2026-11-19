"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import type { InquiryContext } from "@/lib/inquiry"

const links = [
  ["Portfolio", "#portfolio"],
  ["The Program", "#program"],
  ["Advisory Tiers", "#tiers"],
  ["Track Record", "#track-record"],
  ["Briefing", "#briefing"],
]

export function Navbar({ onInquiry, drawerOpen }: { onInquiry: (context: InquiryContext) => void; drawerOpen: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const openGeneral = () => onInquiry({ intent: "Selling a Property", subject: "Confidential Property Valuation" })
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="fixed inset-x-0 top-0 z-40 h-20 border-b border-[#e5e2dc]/80 bg-[#faf9f6]/90 backdrop-blur-md transition-all">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10">
          <a href="#top" aria-label="Aurelia and Vance Private Estates home" className="group flex flex-col leading-none">
            <span className="font-display text-[1.35rem] tracking-[0.06em] transition-colors group-hover:text-[#a68a64]">AURELIA &amp; VANCE</span>
            <span className="mt-1.5 text-[0.58rem] tracking-[0.28em] text-[#5a5751]">PRIVATE ESTATES</span>
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {links.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
          </nav>
          <button type="button" onClick={openGeneral} className="hidden h-11 bg-[#141414] px-6 text-[0.68rem] uppercase tracking-[0.16em] text-[#faf9f6] transition-all hover:bg-[#2b2723] hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64] lg:block">Consult with Julian</button>
          <button type="button" className="flex size-11 items-center justify-center border border-[#e5e2dc] bg-white/50 transition-colors hover:bg-white lg:hidden" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
          </button>
        </div>
      </header>
      {menuOpen && <nav aria-label="Mobile navigation" className="fixed inset-x-0 top-20 z-40 border-b border-[#e5e2dc] bg-[#faf9f6] px-6 pb-8 pt-5 lg:hidden">
        <div className="mx-auto flex max-w-xl flex-col">
          {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="border-b border-[#e5e2dc] py-4 font-display text-2xl">{label}</a>)}
          <button type="button" onClick={() => { closeMenu(); openGeneral() }} className="mt-5 bg-[#141414] px-5 py-4 text-xs uppercase tracking-[0.15em] text-white">Consult with Julian</button>
        </div>
      </nav>}
      {!drawerOpen && !menuOpen && <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e5e2dc] bg-[#faf9f6]/95 p-3 backdrop-blur-md lg:hidden">
        <button type="button" onClick={openGeneral} className="w-full bg-[#141414] py-3.5 text-xs uppercase tracking-[0.16em] text-white">Consult with Julian</button>
      </div>}
    </>
  )
}
