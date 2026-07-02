export const site = {
  name: "DoctorLife",
  domain: "clinicascentropeninsular.com",
  url: "https://clinicascentropeninsular.com",
  // Every funnel button points here.
  ctaUrl: "https://doctorlife.es",
  // Nombre público del blog / sitio (igual que el dominio).
  siteName: "Clínicas Centro Peninsular",
  consultationPrice: "25\u20ac",
  phone: "+34 910 000 000",
  legalName: "DoctorLife Clínicas",
  tagline: "Tratamientos médicos de pérdida de peso con endocrinos colegiados",
  description:
    "Clínica de tratamientos GLP-1 (Ozempic, Wegovy, Mounjaro) con endocrinos. Primera consulta por 25€, sin listas de espera. Reserva online en toda España.",
} as const

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}
