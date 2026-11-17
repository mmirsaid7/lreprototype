export type InquiryIntent = "Selling a Property" | "Acquiring an Estate"

export type InquiryContext = {
  intent: InquiryIntent
  subject: string
}

export const generalInquiry: InquiryContext = {
  intent: "Selling a Property",
  subject: "Confidential Property Valuation",
}
