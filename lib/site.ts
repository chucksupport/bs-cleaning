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

// Trash bin cleaning rates. Each price covers one cleaning at that cadence.
// Pressure washing stays quote-only — it varies too much by property.
export const binCleaningPlans = [
  {
    name: "Monthly",
    price: "$20",
    cadence: "per month",
    body: "One cleaning per month for $20. Our best rate — bins never get a chance to turn.",
    highlight: true,
  },
  {
    name: "Bi-Monthly",
    price: "$30",
    cadence: "every other month",
    body: "One cleaning every other month for $30. A steady refresh at a lighter cadence.",
    highlight: false,
  },
  {
    name: "One-Time",
    price: "$40",
    cadence: "one cleaning",
    body: "A single deep clean for $40, no commitment. Great before a party or after a move.",
    highlight: false,
  },
] as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/service-area", label: "Service Area" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
