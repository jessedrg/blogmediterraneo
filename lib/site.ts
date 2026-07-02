export const site = {
  name: "DoctorLife",
  domain: "clinicasmediterraneo.com",
  url: "https://clinicasmediterraneo.com",
  // Every funnel button points here.
  ctaUrl: "https://doctorlife.io",
  // Nombre público del blog / sitio (igual que el dominio).
  siteName: "Clínicas Mediterráneo",
  consultationPrice: "$499 MXN",
  phone: "+34 910 000 000",
  legalName: "DoctorLife Clínicas",
  tagline: "Tratamientos médicos de pérdida de peso con endocrinos colegiados",
  description:
    "Clínica de tratamientos GLP-1 (Ozempic, Wegovy, Mounjaro) con endocrinos. Primera consulta por $499 MXN, sin listas de espera. Reserva online en todo el Mediterráneo.",
} as const

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}
