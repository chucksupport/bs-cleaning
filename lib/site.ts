// Central site configuration. Update contact details here once they are final.
export const siteConfig = {
  name: "B's Trash Bin Cleaning",
  tagline: "Pressure Washing Services",
  description:
    "Professional trash bin cleaning and pressure washing in Northeast Ohio.",
  url: "https://bstrashbincleaning.com",
  state: "Northeast Ohio",
  phone: "(330) 201-8614",
  // TODO: replace with the client's real inbox address
  email: "info@bstrashbincleaning.com",
} as const;

// Trash bin cleaning rates. Prices are per cleaning.
// Pressure washing stays quote-only — it varies too much by property.
export const binCleaningPlans = [
  {
    name: "Monthly",
    price: "$20",
    cadence: "per cleaning",
    body: "One cleaning every month. Our best rate — bins never get a chance to turn.",
    highlight: true,
  },
  {
    name: "Bi-Monthly",
    price: "$30",
    cadence: "per cleaning",
    body: "One cleaning every other month. A steady refresh at a lighter cadence.",
    highlight: false,
  },
  {
    name: "One-Time",
    price: "$40",
    cadence: "per cleaning",
    body: "A single deep clean, no commitment. Great before a party or after a move.",
    highlight: false,
  },
] as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/service-area", label: "Service Area" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
