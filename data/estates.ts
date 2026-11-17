export type EstateStatus = "active" | "sold"

export type Estate = {
  id: string
  name: string
  location: string
  status: EstateStatus
  price: string
  specs: string
  tag: string
  image: string
  imageAlt: string
}

export const estates: Estate[] = [
  {
    id: "villa-solis",
    name: "Villa Solis",
    location: "Carbon Beach, Malibu",
    status: "active",
    price: "$28,500,000",
    specs: "6 Beds · 8 Baths · 7,400 Sq. Ft.",
    tag: "PRIVATE MANDATE",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Contemporary glass residence opening onto a tranquil garden",
  },
  {
    id: "glass-pavilion",
    name: "The Glass Pavilion",
    location: "Montecito Ridge",
    status: "sold",
    price: "SOLD — $24,800,000 | Record $4,150 / Sq. Ft.",
    specs: "5 Beds · 7 Baths · 5,975 Sq. Ft.",
    tag: "SOLD IN 11 DAYS",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Sculptural modern estate framed by mature landscaping",
  },
  {
    id: "casa-del-mar",
    name: "Casa del Mar",
    location: "Pacific Palisades",
    status: "active",
    price: "$19,750,000",
    specs: "5 Beds · 6 Baths · 6,200 Sq. Ft.",
    tag: "ARCHITECTURAL EXCLUSIVE",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Warm modern home with a courtyard and quiet architectural lines",
  },
  {
    id: "oakhaven-compound",
    name: "Oakhaven Compound",
    location: "Holmby Hills",
    status: "sold",
    price: "SOLD — $31,200,000 | Closed Quietly Off-Market",
    specs: "7 Beds · 10 Baths · 9,800 Sq. Ft.",
    tag: "OFF-MARKET SALE",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Private estate with a broad landscaped approach",
  },
]

export const heroImage =
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=90"

export const agentImage =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1100&q=85"
