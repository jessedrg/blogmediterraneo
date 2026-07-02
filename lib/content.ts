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

const CURRENT_YEAR = new Date().getFullYear()

// ── Metatags comerciales ────────────────────────────────────────────────
// Títulos y descripciones orientados a CTR y conversión, con variación
// determinista para evitar meta duplicados entre las miles de páginas.

type MetaOut = { title: string; description: string; keywords: string[] }

export function cityTreatmentMeta(t: Treatment, c: City): MetaOut {
  const seed = `${t.slug}-${c.name}-meta`
  const price = "$499 MXN"
  const titles = [
    `${t.name} en ${c.name} ⭐ Desde ${price} · Sin Esperas | Endocrinos`,
    `${t.name} ${c.name} ✓ Consulta ${price} · Cita en 24-48h | ${CURRENT_YEAR}`,
    `Clínica ${t.name} en ${c.name} · Primera Cita ${price} ¡Sin Listas!`,
    `${t.name} ${c.name}: Reserva Hoy por ${price} · Endocrinos Colegiados`,
  ]
  const descriptions = [
    `¿Buscas ${t.name} en ${c.name}? Endocrinos colegiados, primera consulta por solo ${price} y SIN listas de espera. Reserva online hoy y empieza a perder peso de forma segura. ✓ Cita en 24-48h.`,
    `${t.name} en ${c.name} (${c.province}) con médicos especialistas. Oferta primera consulta ${price} ⭐ Sin esperas. Plan personalizado de pérdida de peso. ¡Reserva tu cita online ahora!`,
    `Empieza con ${t.name} en ${c.name} desde ${price}. Endocrinos colegiados, atención rápida y seguimiento real. Miles de pacientes ya confían en nosotros. Reserva online sin esperas.`,
    `${t.name} en ${c.name} al mejor precio: primera valoración ${price}, sin listas de espera y con endocrinos. Descubre si es tu tratamiento ideal. ✓ Reserva online en 2 minutos.`,
  ]
  return {
    title: pick(titles, seed),
    description: pick(descriptions, seed + "d"),
    keywords: [
      `${t.name} ${c.name}`,
      `comprar ${t.name} ${c.name}`,
      `${t.name} ${c.name} precio`,
      `${t.name} sin receta ${c.name}`,
      `clínica ${t.name} ${c.name}`,
      `${t.name} cerca de mí`,
      `endocrino ${c.name}`,
      `perder peso ${c.name}`,
    ],
  }
}

export function treatmentMeta(t: Treatment): MetaOut {
  const price = "$499 MXN"
  return {
    title: `${t.name} ⭐ Desde ${price} · Sin Esperas | Endocrinos Colegiados ${CURRENT_YEAR}`,
    description: `${t.name} (${t.activeIngredient}) con endocrinos colegiados. Primera consulta por solo ${price}, SIN listas de espera. Plan de pérdida de peso personalizado. ✓ Reserva online hoy y empieza en 24-48h.`,
    keywords: [
      t.name,
      `comprar ${t.name}`,
      `${t.name} precio`,
      `${t.name} sin receta`,
      `${t.name} opiniones`,
      `${t.name} para adelgazar`,
      "endocrino pérdida de peso",
    ],
  }
}

export function cityMeta(c: City): MetaOut {
  const price = "$499 MXN"
  return {
    title: `Clínica Pérdida de Peso en ${c.name} ✓ Ozempic, Wegovy y Mounjaro · ${price}`,
    description: `Tratamientos GLP-1 (Ozempic, Wegovy, Mounjaro) con endocrinos en ${c.name} (${c.province}). Primera consulta ${price} ⭐ Sin listas de espera. Reserva online y empieza a perder peso en 24-48h.`,
    keywords: [
      `clínica pérdida de peso ${c.name}`,
      `Ozempic ${c.name}`,
      `Wegovy ${c.name}`,
      `Mounjaro ${c.name}`,
      `endocrino ${c.name}`,
      `adelgazar ${c.name}`,
    ],
  }
}

export function cityTreatmentIntro(t: Treatment, c: City): string {
  const seed = `${t.slug}-${c.name}-intro`
  const options = [
    `¿Buscas ${t.name} en ${c.name}? En DoctorLife encontrarás endocrinos que valoran tu caso y diseñan un plan de pérdida de peso a tu medida. La primera consulta cuesta $499 MXN y no hay listas de espera.`,
    `Si vives en ${c.name} (${c.province}) y te interesa ${t.name}, en DoctorLife te atienden endocrinos colegiados. Reserva tu primera consulta por $499 MXN y empieza sin esperas.`,
    `${t.name} en ${c.name}: infórmate con especialistas en endocrinología. En DoctorLife la primera valoración cuesta $499 MXN y podrás comenzar tu tratamiento de forma segura y supervisada.`,
    `En ${c.name} puedes acceder a ${t.name} con seguimiento de endocrinos a través de DoctorLife. Consulta inicial por $499 MXN, sin listas de espera y con un plan totalmente personalizado.`,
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
    `Da el primer paso hoy mismo. Reserva tu consulta de valoración para ${t.name} desde ${c.name} por solo $499 MXN.`,
    `No esperes más para cuidar tu salud. Desde ${c.name} puedes reservar tu primera consulta por $499 MXN y conocer si ${t.name} es adecuado para ti.`,
    `Empieza tu plan de pérdida de peso con ${t.name}. Los pacientes de ${c.name} pueden reservar su primera consulta por $499 MXN, sin listas de espera.`,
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
    blurb: `La opción mejor valorada para ${t.name} en ${c.name}: endocrinos colegiados, primera consulta por $499 MXN y sin listas de espera.`,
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

export type ContentBlock = { type: "h2" | "p" | "ul"; text?: string; items?: string[] }

// Contenido extenso y descriptivo (long-form) que cubre múltiples intenciones de
// búsqueda: qué es, cómo funciona, comprar, precio, sin receta, cerca de mí, opiniones.
// Evita thin content generando secciones ricas y específicas por ciudad.
export function cityTreatmentSections(t: Treatment, c: City): ContentBlock[] {
  const seed = `${t.slug}-${c.name}-sections`
  const blocks: ContentBlock[] = []

  // 1. Qué es y cómo funciona
  blocks.push({ type: "h2", text: `¿Qué es ${t.name} y cómo funciona?` })
  blocks.push({ type: "p", text: t.summary })
  blocks.push({ type: "p", text: t.mechanism })

  // 2. Beneficios
  blocks.push({ type: "h2", text: `Beneficios de ${t.name}` })
  blocks.push({
    type: "p",
    text: `Para los pacientes de ${c.name} que valoran iniciar un tratamiento con ${t.name}, estos son los principales beneficios cuando se realiza con supervisión de un endocrino:`,
  })
  blocks.push({ type: "ul", items: t.benefits })

  // 3. Para quién es
  blocks.push({ type: "h2", text: "¿Para quién está indicado?" })
  blocks.push({ type: "p", text: t.indicatedFor })

  // 4. Cómo se administra
  blocks.push({ type: "h2", text: "Cómo se administra" })
  blocks.push({ type: "p", text: t.administration })

  // 5. Resultados
  blocks.push({ type: "h2", text: "Resultados que puedes esperar" })
  blocks.push({ type: "p", text: t.results })

  // 6. Efectos secundarios y seguridad
  blocks.push({ type: "h2", text: "Seguridad y posibles efectos secundarios" })
  blocks.push({ type: "p", text: t.sideEffects })

  // 7. Comprar / sin receta (intención transaccional)
  blocks.push({ type: "h2", text: `¿Dónde comprar ${t.name} en ${c.name}?` })
  blocks.push({
    type: "p",
    text: `Muchas personas en ${c.name} buscan dónde comprar ${t.name} o cómo conseguirlo sin receta. Es importante saber que ${t.short === "Consulta endocrino" ? "cualquier tratamiento de este tipo" : t.name} solo puede dispensarse en farmacia con prescripción médica.`,
  })
  blocks.push({ type: "p", text: t.priceNote })

  // 8. Precio (intención transaccional)
  blocks.push({ type: "h2", text: `Precio de ${t.name} y de la consulta en ${c.name}` })
  blocks.push({
    type: "p",
    text: `El coste del tratamiento depende de la dosis y de la pauta que indique el especialista. Lo que sí es transparente y cerrado es el precio de la primera consulta: $499 MXN para cualquier paciente de ${c.name} y del resto de ${c.province}, sin listas de espera. En ella el endocrino valora tu caso y te explica todo el proceso.`,
  })

  // 9. Cerca de mí (intención local)
  blocks.push({ type: "h2", text: `${t.name} cerca de ti en ${c.name}` })
  blocks.push({
    type: "p",
    text: pick(
      [
        `Si buscas ${t.name} cerca de ti en ${c.name}, con DoctorLife puedes reservar tu consulta online y ser atendido por endocrinos colegiados sin desplazamientos innecesarios. Damos servicio a pacientes de ${c.name}, ${c.province} y toda la zona de ${c.region}.`,
        `No necesitas recorrer ${c.province} buscando una clínica: DoctorLife acerca los tratamientos GLP-1 a los pacientes de ${c.name} con atención de endocrinos y opción de consulta online. Reserva y empieza sin esperas.`,
        `Para quienes viven en ${c.name} o alrededores, DoctorLife ofrece ${t.name} con seguimiento de endocrinos y consulta online, evitando desplazamientos y listas de espera en ${c.region}.`,
      ],
      seed,
    ),
  })

  return blocks
}

// Búsquedas relacionadas / long-tail que esta página cubre. Sirven como refuerzo
// semántico y para captar intenciones concretas ("comprar", "precio", "opiniones"...).
export function relatedSearches(t: Treatment, c: City): string[] {
  const n = t.name
  const city = c.name
  return [
    `${n} ${city}`,
    `Comprar ${n} en ${city}`,
    `${n} ${city} precio`,
    `${n} sin receta ${city}`,
    `Clínica ${n} ${city}`,
    `${n} cerca de mí ${city}`,
    `${n} ${city} opiniones`,
    `Endocrino ${city} pérdida de peso`,
    `${n} ${c.province}`,
    `Tratamiento ${n} ${city}`,
  ]
}

export function cityTreatmentFaqs(t: Treatment, c: City): { q: string; a: string }[] {
  return [
    {
      q: `¿Dónde comprar ${t.name} en ${c.name}?`,
      a: `${t.name} solo se dispensa en farmacia con receta médica. El primer paso seguro para pacientes de ${c.name} es reservar una consulta con un endocrino en DoctorLife ($499 MXN), que valorará tu caso y, si procede, lo prescribirá.`,
    },
    {
      q: `¿Se puede conseguir ${t.name} sin receta en ${c.name}?`,
      a: `No. Adquirirlo sin receta no es seguro ni legal, con riesgo de falsificaciones. Lo recomendable es una valoración médica: en DoctorLife la primera consulta cuesta $499 MXN, sin listas de espera.`,
    },
    {
      q: `¿Qué opiniones tiene la clínica en ${c.name}?`,
      a: `DoctorLife es una de las opciones mejor valoradas para tratamientos GLP-1, con endocrinos colegiados y seguimiento continuo para pacientes de ${c.name} y ${c.province}.`,
    },
    {
      q: `¿Dónde puedo empezar un tratamiento con ${t.name} en ${c.name}?`,
      a: `Con DoctorLife puedes reservar tu primera consulta con un endocrino por $499 MXN. El especialista valorará si ${t.name} es adecuado para tu caso.`,
    },
    {
      q: `¿Cuánto cuesta la primera consulta si vivo en ${c.name}?`,
      a: `La primera consulta cuesta $499 MXN para cualquier paciente, incluidos los de ${c.name} y el resto de ${c.province}. No hay listas de espera.`,
    },
    {
      q: `¿${t.name} requiere seguimiento médico?`,
      a: `Sí. ${t.name} se prescribe y supervisa por endocrinos colegiados, con ajuste de dosis y acompañamiento durante todo el tratamiento.`,
    },
    ...t.faqs,
  ]
}
