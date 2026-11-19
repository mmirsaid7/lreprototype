"use client"

import { useEffect, useState, type FormEvent } from "react"
import { ArrowLeft, Check, LockKeyhole, Mail, Phone } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import type { InquiryContext, InquiryIntent } from "@/lib/inquiry"

const subjects = [
  "Confidential Property Valuation",
  "Private Whisper Mandate",
  "Signature Architectural Representation",
  "Global Flagship & Trophy Mandate",
  "Villa Solis",
  "The Glass Pavilion",
  "Casa del Mar",
  "Oakhaven Compound",
  "Similar Estate Valuation — The Glass Pavilion",
  "Similar Estate Valuation — Oakhaven Compound",
]

type ContactMethod = "phone" | "email"

export function InquiryDrawer({ open, context, onOpenChange }: { open: boolean; context: InquiryContext; onOpenChange: (open: boolean) => void }) {
  const [intent, setIntent] = useState<InquiryIntent>(context.intent)
  const [subject, setSubject] = useState(context.subject)
  const [name, setName] = useState("")
  const [method, setMethod] = useState<ContactMethod>("phone")
  const [contact, setContact] = useState("")
  const [notes, setNotes] = useState("")
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return
    setIntent(context.intent)
    setSubject(context.subject)
    setName("")
    setMethod("phone")
    setContact("")
    setNotes("")
    setErrors({})
    setSubmitted(false)
    setSubmitting(false)
  }, [open, context.intent, context.subject])

  const validate = () => {
    const next: { name?: string; contact?: string } = {}
    if (name.trim().length < 2) next.name = "Please enter your full name."
    if (method === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim())) next.contact = "Please enter a valid email address."
    if (method === "phone" && contact.replace(/\D/g, "").length < 7) next.contact = "Please enter a valid phone number."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    await new Promise((resolve) => window.setTimeout(resolve, 600))
    setSubmitting(false)
    setSubmitted(true)
  }

  return <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent side="right" className="!w-full !max-w-lg gap-0 overflow-y-auto border-l border-[#e5e2dc] bg-[#faf9f6]/95 backdrop-blur-md p-0 text-[#141414] shadow-2xl sm:!max-w-lg" aria-describedby="inquiry-description">
      <div className="flex items-start gap-4 border-b border-[#e5e2dc] px-6 py-7 pr-16 md:px-8 bg-white/40">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#d8d1c4] bg-[#efebe3] font-display text-lg text-[#8c704c] shadow-sm" aria-hidden="true">JV</div>
        <div><SheetTitle className="font-display text-2xl font-normal">Julian Vance</SheetTitle><p className="mt-1 text-[0.57rem] uppercase tracking-[0.14em] text-[#777168]">Managing Partner &amp; Senior Estates Director</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs"><a className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8c704c]" href="tel:+13105550194"><Phone size={13} strokeWidth={1.25} />+1 310-555-0194</a><a className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8c704c]" href="mailto:julian@aureliavance.com"><Mail size={13} strokeWidth={1.25} />julian@aureliavance.com</a></div>
        </div>
      </div>
      <div className="px-6 pb-8 pt-6 md:px-8">
        <SheetDescription id="inquiry-description" className="mb-7 text-sm leading-6 text-[#5a5751]">A considered first conversation, handled personally and with discretion.</SheetDescription>
        {submitted ? <div className="flex min-h-[55vh] flex-col justify-center py-8" role="status" aria-live="polite"><span className="flex size-12 items-center justify-center rounded-full border border-[#a68a64] bg-[#a68a64]/10 text-[#8c704c] shadow-sm"><Check size={20} strokeWidth={1.4} /></span><p className="eyebrow mt-7">PRIVATE INQUIRY RECEIVED</p><h2 className="mt-4 font-display text-4xl">Thank you, {name.trim().split(/\s+/)[0]}.</h2><p className="mt-5 text-sm leading-7 text-[#5a5751]">Your inquiry is ready for Julian’s personal review. He will respond within two hours.</p><a href="tel:+13105550194" className="mt-7 inline-block border-b border-[#a68a64] pb-1 text-sm text-[#141414] transition-colors hover:text-[#8c704c]">For priority access, call +1 (310) 555-0194</a><button type="button" onClick={() => { setSubmitted(false); setName(""); setContact(""); setNotes(""); setErrors({}) }} className="mt-10 inline-flex items-center gap-2 self-start text-[0.63rem] uppercase tracking-[0.15em] text-[#5a5751] transition-colors hover:text-[#141414]"><ArrowLeft size={14} strokeWidth={1.25} />Submit Another Inquiry</button></div> : <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          <fieldset><legend className="mb-2 text-[0.59rem] uppercase tracking-[0.16em] text-[#777168]">I am interested in</legend><div className="grid grid-cols-2 border border-[#d8d1c4] p-1 bg-white/40" role="group" aria-label="Inquiry intent">{(["Selling a Property", "Acquiring an Estate"] as const).map((option) => <button key={option} type="button" aria-pressed={intent === option} onClick={() => setIntent(option)} className={`min-h-11 px-2 text-[0.62rem] leading-4 transition-all focus-visible:outline-2 focus-visible:outline-[#a68a64] ${intent === option ? "bg-[#141414] text-[#faf9f6] shadow-sm" : "text-[#5a5751] hover:bg-[#efebe3]"}`}>{option}</button>)}</div></fieldset>
          <div><label htmlFor="inquiry-subject" className="field-label">Mandate / subject</label><select id="inquiry-subject" value={subject} onChange={(event) => setSubject(event.target.value)} className="field-control transition-all"><option>{context.subject}</option>{subjects.filter((item) => item !== context.subject).map((item) => <option key={item}>{item}</option>)}<option>Other private inquiry</option></select></div>
          <div><label htmlFor="inquiry-name" className="field-label">Full name <span aria-hidden="true">*</span></label><input id="inquiry-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className="field-control transition-all" placeholder="Your name" />{errors.name && <p id="name-error" className="field-error" role="alert">{errors.name}</p>}</div>
          <fieldset><legend className="mb-2 text-[0.59rem] uppercase tracking-[0.16em] text-[#777168]">Preferred contact</legend><div className="mb-3 flex gap-5">{([{ key: "phone", label: "Phone / WhatsApp" }, { key: "email", label: "Private Email" }] as const).map((item) => <label key={item.key} className="flex cursor-pointer items-center gap-2 text-xs text-[#5a5751]"><input type="radio" name="contact-method" value={item.key} checked={method === item.key} onChange={() => { setMethod(item.key); setContact(""); setErrors((current) => ({ ...current, contact: undefined })) }} className="accent-[#a68a64]" />{item.label}</label>)}</div><input id="inquiry-contact" type={method === "email" ? "email" : "tel"} autoComplete={method === "email" ? "email" : "tel"} value={contact} onChange={(event) => setContact(event.target.value)} aria-label={method === "email" ? "Private email address" : "Phone or WhatsApp number"} aria-invalid={Boolean(errors.contact)} aria-describedby={errors.contact ? "contact-error" : undefined} className="field-control transition-all" placeholder={method === "email" ? "name@example.com" : "+1 (___) ___-____"} />{errors.contact && <p id="contact-error" className="field-error" role="alert">{errors.contact}</p>}</fieldset>
          {intent === "Selling a Property" && <div><label htmlFor="inquiry-notes" className="field-label">Property address / notes <span className="normal-case tracking-normal text-[#8a8277]">(optional)</span></label><textarea id="inquiry-notes" value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} className="field-control resize-y transition-all" placeholder="Share only what feels appropriate." /></div>}
          <button type="submit" disabled={submitting} className="mt-1 min-h-13 bg-[#141414] px-5 text-[0.65rem] uppercase tracking-[0.16em] text-white transition-all hover:bg-[#34312c] hover:shadow-md disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a68a64] active:scale-[0.99]">{submitting ? "Preparing your inquiry…" : "Request Direct Response"}</button>
          <p className="flex items-start gap-2 text-[0.68rem] leading-5 text-[#777168]"><LockKeyhole size={14} strokeWidth={1.25} className="mt-0.5 shrink-0 text-[#a68a64]" />Strict confidentiality guaranteed. Julian responds personally within 2 hours.</p>
        </form>}
        <p className="mt-8 border-t border-[#e5e2dc] pt-4 text-[0.61rem] leading-5 text-[#8a8277]">This prototype simulates an inquiry locally and does not transmit or store your information.</p>
      </div>
    </SheetContent>
  </Sheet>
}
