import { slugify } from "./site"

export type Treatment = {
  slug: string
  name: string
  /** Nombre corto para titulares */
  short: string
  /** Principio activo */
  activeIngredient: string
  /** Frase de una línea */
  tagline: string
  /** Descripción media para hubs */
  summary: string
  /** Puntos clave / bullets */
  highlights: string[]
  /** Para quién está indicado */
  indicatedFor: string
  /** Cómo se administra */
  administration: string
  /** Preguntas frecuentes específicas */
  faqs: { q: string; a: string }[]
}

export const treatments: Treatment[] = [
  {
    slug: "ozempic",
    name: "Ozempic",
    short: "Ozempic",
    activeIngredient: "Semaglutida",
    tagline: "Control del apetito y del azúcar en sangre con semaglutida.",
    summary:
      "Ozempic (semaglutida) es un análogo del GLP-1 que ayuda a regular el apetito y los niveles de glucosa. Prescrito y supervisado por endocrinos, forma parte de un plan integral de pérdida de peso adaptado a cada paciente.",
    highlights: [
      "Reduce el apetito y la sensación de hambre",
      "Administración semanal mediante pluma precargada",
      "Supervisión continua por endocrinos colegiados",
      "Plan nutricional y seguimiento incluidos",
    ],
    indicatedFor:
      "Personas con sobrepeso u obesidad, o con diabetes tipo 2, que buscan un tratamiento médico supervisado para el control del peso.",
    administration:
      "Inyección subcutánea semanal con pluma precargada. La dosis se ajusta de forma progresiva bajo supervisión médica.",
    faqs: [
      {
        q: "¿Ozempic sirve para perder peso?",
        a: "La semaglutida ayuda a controlar el apetito, lo que facilita la pérdida de peso dentro de un plan médico supervisado por un endocrino.",
      },
      {
        q: "¿Necesito receta para Ozempic?",
        a: "Sí. Ozempic es un medicamento que requiere prescripción médica. En la primera consulta un endocrino valora tu caso.",
      },
    ],
  },
  {
    slug: "wegovy",
    name: "Wegovy",
    short: "Wegovy",
    activeIngredient: "Semaglutida",
    tagline: "Semaglutida específicamente indicada para el control de peso.",
    summary:
      "Wegovy (semaglutida) está específicamente indicado para el control del peso corporal en adultos. Se integra en un programa médico con seguimiento nutricional y ajuste de dosis por parte de endocrinos.",
    highlights: [
      "Indicado específicamente para pérdida de peso",
      "Dosis semanal ajustada de forma gradual",
      "Acompañamiento nutricional personalizado",
      "Seguimiento médico durante todo el tratamiento",
    ],
    indicatedFor:
      "Adultos con obesidad o sobrepeso con factores de riesgo asociados que buscan un tratamiento farmacológico supervisado.",
    administration:
      "Inyección subcutánea semanal. El endocrino incrementa la dosis de forma escalonada para mejorar la tolerancia.",
    faqs: [
      {
        q: "¿En qué se diferencia Wegovy de Ozempic?",
        a: "Ambos contienen semaglutida, pero Wegovy está específicamente indicado para el control del peso y su pauta de dosis es diferente.",
      },
      {
        q: "¿Cuánto peso se puede perder con Wegovy?",
        a: "Los resultados varían según cada persona y del plan seguido. El endocrino establece objetivos realistas en tu primera consulta.",
      },
    ],
  },
  {
    slug: "mounjaro",
    name: "Mounjaro",
    short: "Mounjaro",
    activeIngredient: "Tirzepatida",
    tagline: "Tirzepatida de doble acción para el control metabólico.",
    summary:
      "Mounjaro (tirzepatida) actúa sobre dos vías hormonales (GIP y GLP-1) para mejorar el control del apetito y metabólico. Se prescribe y supervisa por endocrinos dentro de un plan personalizado.",
    highlights: [
      "Doble acción hormonal (GIP y GLP-1)",
      "Administración semanal con pluma precargada",
      "Ajuste de dosis supervisado por endocrinos",
      "Enfoque integral con nutrición y seguimiento",
    ],
    indicatedFor:
      "Personas con obesidad, sobrepeso o diabetes tipo 2 que buscan un tratamiento metabólico avanzado bajo supervisión médica.",
    administration:
      "Inyección subcutánea semanal. La dosis se incrementa progresivamente según la tolerancia y la respuesta del paciente.",
    faqs: [
      {
        q: "¿Qué es la tirzepatida de Mounjaro?",
        a: "Es un fármaco de doble acción que actúa sobre los receptores GIP y GLP-1, ayudando a controlar el apetito y el metabolismo.",
      },
      {
        q: "¿Mounjaro requiere seguimiento médico?",
        a: "Sí. Todo el tratamiento se realiza bajo la supervisión de un endocrino, que ajusta la dosis y evalúa la evolución.",
      },
    ],
  },
  {
    slug: "consulta-endocrino",
    name: "Consulta de endocrino y pérdida de peso",
    short: "Consulta endocrino",
    activeIngredient: "Valoración médica personalizada",
    tagline: "Primera valoración con un endocrino para tu plan de pérdida de peso.",
    summary:
      "La consulta de endocrinología es el punto de partida de cualquier tratamiento de pérdida de peso. Un especialista evalúa tu historia clínica, analíticas y objetivos para diseñar un plan seguro y personalizado.",
    highlights: [
      "Valoración completa por un endocrino colegiado",
      "Plan personalizado según tu historia clínica",
      "Sin listas de espera",
      "Primera consulta por 25€",
    ],
    indicatedFor:
      "Cualquier persona que quiera perder peso de forma médica y segura, o que tenga dudas sobre qué tratamiento es adecuado para su caso.",
    administration:
      "Consulta médica presencial u online en la que el endocrino valora tu caso y propone el tratamiento más adecuado.",
    faqs: [
      {
        q: "¿Qué incluye la primera consulta?",
        a: "Una valoración de tu historia clínica y objetivos, con recomendaciones personalizadas sobre el tratamiento más adecuado para ti.",
      },
      {
        q: "¿Cuánto cuesta la primera consulta?",
        a: "La primera consulta cuesta 25€ y no hay listas de espera.",
      },
    ],
  },
]

export const treatmentSlugs = treatments.map((t) => t.slug)

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug)
}

export { slugify }
