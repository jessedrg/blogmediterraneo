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
