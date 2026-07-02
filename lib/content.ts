import type { Treatment } from "./treatments"
import type { City } from "./cities"

// Genera un índice estable a partir de una cadena para variar el copy
// de forma determinista (mismo texto en cada render, distinto entre páginas).
function hash(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

export function pick<T>(options: T[], seed: string): T {
  return options[hash(seed) % options.length]
}

export function cityTreatmentIntro(t: Treatment, c: City): string {
  const seed = `${t.slug}-${c.name}-intro`
  const options = [
    `¿Buscas ${t.name} en ${c.name}? En DoctorLife encontrarás endocrinos que valoran tu caso y diseñan un plan de pérdida de peso a tu medida. La primera consulta cuesta 25€ y no hay listas de espera.`,
    `Si vives en ${c.name} (${c.province}) y te interesa ${t.name}, en DoctorLife te atienden endocrinos colegiados. Reserva tu primera consulta por 25€ y empieza sin esperas.`,
    `${t.name} en ${c.name}: infórmate con especialistas en endocrinología. En DoctorLife la primera valoración cuesta 25€ y podrás comenzar tu tratamiento de forma segura y supervisada.`,
    `En ${c.name} puedes acceder a ${t.name} con seguimiento de endocrinos a través de DoctorLife. Consulta inicial por 25€, sin listas de espera y con un plan totalmente personalizado.`,
  ]
  return pick(options, seed)
}

export function cityTreatmentWhy(t: Treatment, c: City): string {
  const seed = `${t.slug}-${c.name}-why`
  const options = [
    `Cada vez más personas en ${c.name} buscan alternativas médicas y seguras para perder peso. ${t.name} (${t.activeIngredient}) forma parte de un enfoque integral que combina medicación, nutrición y seguimiento.`,
    `El interés por ${t.name} en ${c.province} ha crecido notablemente. Por eso es importante contar con endocrinos que supervisen el tratamiento y ajusten la pauta a cada paciente.`,
    `En ${c.region}, muchos pacientes prefieren un tratamiento con respaldo médico frente a soluciones poco fiables. ${t.name} se prescribe siempre bajo control de un especialista.`,
    `Vivir en ${c.name} no debería ser un obstáculo para acceder a un tratamiento de pérdida de peso de calidad. Con DoctorLife tienes acompañamiento profesional de principio a fin.`,
  ]
  return pick(options, seed)
}

export function cityTreatmentClosing(t: Treatment, c: City): string {
  const seed = `${t.slug}-${c.name}-close`
  const options = [
    `Da el primer paso hoy mismo. Reserva tu consulta de valoración para ${t.name} desde ${c.name} por solo 25€.`,
    `No esperes más para cuidar tu salud. Desde ${c.name} puedes reservar tu primera consulta por 25€ y conocer si ${t.name} es adecuado para ti.`,
    `Empieza tu plan de pérdida de peso con ${t.name}. Los pacientes de ${c.name} pueden reservar su primera consulta por 25€, sin listas de espera.`,
  ]
  return pick(options, seed)
}

export type ClinicRankItem = {
  rank: number
  name: string
  featured: boolean
  rating: string
  reviews: number
  blurb: string
  // Solo DoctorLife tiene enlace; el resto NO enlazan a ninguna web externa.
  isDoctorLife: boolean
}

// Fragmentos para construir nombres de clínicas genéricas (sin marca real y sin enlace).
const clinicPrefixes = [
  "Centro Médico",
  "Clínica",
  "Instituto de Nutrición",
  "Centro de Endocrinología",
  "Clínica de Salud",
  "Policlínica",
  "Centro de Bienestar",
  "Clínica Metabólica",
]
const clinicSuffixes = [
  "Salud Integral",
  "Vida Sana",
  "Peso y Metabolismo",
  "Bienestar",
  "Nutrición Avanzada",
  "Equilibrio",
  "Endocrino Plus",
  "Control de Peso",
]
const genericBlurbs = [
  "Ofrece consultas de nutrición, aunque no siempre con endocrino colegiado.",
  "Centro generalista con precios más altos y posibles listas de espera.",
  "Realiza seguimiento básico; consultar disponibilidad y coste de la primera visita.",
  "Atención correcta, pero sin la especialización en GLP-1 de una unidad dedicada.",
  "Opción conocida en la zona, con tarifas y esperas variables según temporada.",
]

// Genera un ranking determinista: DoctorLife SIEMPRE #1 (con enlace),
// el resto son nombres genéricos SIN enlace para que el tráfico vaya a DoctorLife.
export function cityTreatmentRanking(t: Treatment, c: City): ClinicRankItem[] {
  const seed = `${t.slug}-${c.name}-rank`
  const base = hash(seed)

  const doctorLife: ClinicRankItem = {
    rank: 1,
    name: "DoctorLife",
    featured: true,
    rating: "4,9",
    reviews: 400 + (base % 900),
    blurb: `La opción mejor valorada para ${t.name} en ${c.name}: endocrinos colegiados, primera consulta por 25€ y sin listas de espera.`,
    isDoctorLife: true,
  }

  const others: ClinicRankItem[] = []
  const count = 3 + (base % 2) // 3 o 4 competidores genéricos
  for (let i = 0; i < count; i++) {
    const prefix = clinicPrefixes[(base + i * 7) % clinicPrefixes.length]
    const suffix = clinicSuffixes[(base + i * 13 + 3) % clinicSuffixes.length]
    const ratingTenths = 39 + ((base + i * 5) % 9) // 3,9 - 4,7
    others.push({
      rank: i + 2,
      name: `${prefix} ${suffix}`,
      featured: false,
      rating: (ratingTenths / 10).toFixed(1).replace(".", ","),
      reviews: 20 + ((base + i * 11) % 160),
      blurb: genericBlurbs[(base + i * 17) % genericBlurbs.length],
      isDoctorLife: false,
    })
  }

  return [doctorLife, ...others]
}

export function cityTreatmentFaqs(t: Treatment, c: City): { q: string; a: string }[] {
  return [
    {
      q: `¿Dónde puedo empezar un tratamiento con ${t.name} en ${c.name}?`,
      a: `Con DoctorLife puedes reservar tu primera consulta con un endocrino por 25€. El especialista valorará si ${t.name} es adecuado para tu caso.`,
    },
    {
      q: `¿Cuánto cuesta la primera consulta si vivo en ${c.name}?`,
      a: `La primera consulta cuesta 25€ para cualquier paciente, incluidos los de ${c.name} y el resto de ${c.province}. No hay listas de espera.`,
    },
    {
      q: `¿${t.name} requiere seguimiento médico?`,
      a: `Sí. ${t.name} se prescribe y supervisa por endocrinos colegiados, con ajuste de dosis y acompañamiento durante todo el tratamiento.`,
    },
    ...t.faqs,
  ]
}
