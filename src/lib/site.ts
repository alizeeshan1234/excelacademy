export const site = {
  name: "Excel Academy",
  legalName: "Excel Teachers Training Institute",
  tagline: "A forum of excellence for teachers training",
  description:
    "Excel Academy is a teacher training institute in Hyderabad. Pre-Primary, Elementary, Montessori and Early Childhood teacher training, Phonics and Spoken English, with online, regular and weekend batches and placement assistance.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://excelteacherstraining.com"
  ).replace(/\/$/, ""),
  address: {
    street: "9-11-185/p/30, Rethi Galli, Golconda Fort",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500008",
    country: "IN",
  },
  mapQuery:
    "9-11-185/p/30, Rethi galli, Golconda Fort, Hyderabad, Telangana 500008",
  studentLoginUrl: "https://studentlogin.excelteacherstraining.com/",
} as const;

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const nav = [
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/videos", label: "Videos" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;

/** Digits only, with country code, for wa.me and tel: links. */
export function digits(phone: string) {
  return phone.replace(/[^\d]/g, "");
}

export function whatsappLink(whatsapp: string, text?: string) {
  const base = `https://wa.me/${digits(whatsapp)}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function telLink(phone: string) {
  return `tel:+${digits(phone)}`;
}
