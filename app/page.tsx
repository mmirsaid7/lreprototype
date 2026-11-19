"use client"

import { useState } from "react"
import { AdvisoryFaq } from "@/components/AdvisoryFaq"
import { AdvisoryTiers } from "@/components/AdvisoryTiers"
import { AgentAuthority } from "@/components/AgentAuthority"
import { AtmosphericBackground } from "@/components/AtmosphericBackground"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { InquiryDrawer } from "@/components/InquiryDrawer"
import { Navbar } from "@/components/Navbar"
import { PortfolioSection } from "@/components/PortfolioSection"
import { ProgramSection } from "@/components/ProgramSection"
import { SocialProof } from "@/components/SocialProof"
import { generalInquiry, type InquiryContext } from "@/lib/inquiry"

export default function Page() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [inquiryContext, setInquiryContext] = useState<InquiryContext>(generalInquiry)

  const openInquiry = (context: InquiryContext) => {
    setInquiryContext(context)
    setDrawerOpen(true)
  }

  return <>
    <AtmosphericBackground />
    <Navbar onInquiry={openInquiry} drawerOpen={drawerOpen} />
    <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
      <Hero onInquiry={openInquiry} />
      <PortfolioSection onInquiry={openInquiry} />
      <ProgramSection />
      <AdvisoryTiers onInquiry={openInquiry} />
      <SocialProof onInquiry={openInquiry} />
      <AgentAuthority onInquiry={openInquiry} />
      <AdvisoryFaq onInquiry={openInquiry} />
      <Footer onInquiry={openInquiry} />
    </main>
    <InquiryDrawer open={drawerOpen} context={inquiryContext} onOpenChange={setDrawerOpen} />
  </>
}
