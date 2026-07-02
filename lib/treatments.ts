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
  /** Mecanismo de acción explicado */
  mechanism: string
  /** Beneficios detallados */
  benefits: string[]
  /** Posibles efectos secundarios */
  sideEffects: string
  /** Resultados esperables */
  results: string
  /** Nota sobre precio y por qué no comprar sin receta */
  priceNote: string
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
    mechanism:
      "La semaglutida imita a la hormona GLP-1 que el organismo libera de forma natural tras comer. Al activar sus receptores, ralentiza el vaciado del estómago, aumenta la sensación de saciedad y reduce las señales de hambre en el cerebro. Además, ayuda a que el páncreas regule la liberación de insulina cuando sube la glucosa, lo que mejora el control del azúcar en sangre.",
    benefits: [
      "Menor apetito y reducción de los antojos entre horas",
      "Mayor sensación de saciedad con raciones más pequeñas",
      "Mejor control de la glucosa en sangre",
      "Una única administración semanal, cómoda de mantener",
      "Pérdida de peso progresiva y sostenible dentro de un plan médico",
    ],
    sideEffects:
      "Los efectos adversos más frecuentes son digestivos (náuseas, molestias estomacales o estreñimiento), sobre todo al inicio o al subir la dosis, y suelen disminuir con el tiempo. Por eso el endocrino incrementa la dosis de forma escalonada y ajusta la pauta a tu tolerancia. Existen situaciones en las que no está indicado, algo que solo puede valorar un profesional en consulta.",
    results:
      "Los resultados varían según cada persona, el punto de partida y la adherencia al plan. En general, combinado con pautas de nutrición y seguimiento, permite una pérdida de peso gradual a lo largo de las semanas. El endocrino establece objetivos realistas y revisa la evolución en cada visita.",
    priceNote:
      "El precio de Ozempic depende de la dosis y de la farmacia, y solo puede dispensarse con receta. Comprar semaglutida por internet o sin prescripción es peligroso e ilegal: existe riesgo de falsificaciones y de un uso sin control médico. La vía segura es una consulta con un endocrino, que en DoctorLife cuesta $499 MXN sin listas de espera.",
    faqs: [
      {
        q: "¿Ozempic sirve para perder peso?",
        a: "La semaglutida ayuda a controlar el apetito, lo que facilita la pérdida de peso dentro de un plan médico supervisado por un endocrino.",
      },
      {
        q: "¿Necesito receta para Ozempic?",
        a: "Sí. Ozempic es un medicamento que requiere prescripción médica. En la primera consulta un endocrino valora tu caso.",
      },
      {
        q: "¿Puedo comprar Ozempic sin receta por internet?",
        a: "No es seguro ni legal. La semaglutida solo se dispensa con receta y bajo control médico. Lo recomendable es reservar una consulta con un endocrino, que valorará si es adecuado para ti.",
      },
      {
        q: "¿Cuánto cuesta Ozempic?",
        a: "El precio depende de la dosis y de la farmacia. En DoctorLife la primera consulta con el endocrino cuesta $499 MXN y ahí se te informa de todo el proceso y del tratamiento.",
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
    mechanism:
      "Wegovy contiene semaglutida, un análogo del GLP-1. Actúa sobre los centros del apetito del cerebro para reducir el hambre y prolongar la saciedad, a la vez que ralentiza el vaciado gástrico. Su pauta de dosis está diseñada específicamente para el control del peso, con un incremento gradual hasta la dosis de mantenimiento.",
    benefits: [
      "Indicación específica para el control del peso corporal",
      "Reduce el hambre y la ansiedad por comer",
      "Escalado de dosis diseñado para mejorar la tolerancia",
      "Administración semanal cómoda",
      "Se integra con nutrición y seguimiento médico",
    ],
    sideEffects:
      "Los efectos secundarios más habituales son gastrointestinales (náuseas, diarrea o estreñimiento), especialmente al comenzar y al subir la dosis. Suelen ser transitorios. El endocrino ajusta el escalado para minimizarlos y valora contraindicaciones antes de prescribir.",
    results:
      "Combinado con cambios en la alimentación y actividad física, Wegovy puede favorecer una pérdida de peso significativa y sostenida en el tiempo. Los resultados dependen de cada paciente y del cumplimiento del plan; el especialista fija metas realistas y hace seguimiento.",
    priceNote:
      "El precio de Wegovy varía según la dosis y disponibilidad, y requiere receta médica. Adquirirlo sin prescripción entraña riesgos de seguridad y de producto falsificado. Lo correcto es una valoración con un endocrino: en DoctorLife la primera consulta cuesta $499 MXN, sin listas de espera.",
    faqs: [
      {
        q: "¿En qué se diferencia Wegovy de Ozempic?",
        a: "Ambos contienen semaglutida, pero Wegovy está específicamente indicado para el control del peso y su pauta de dosis es diferente.",
      },
      {
        q: "¿Cuánto peso se puede perder con Wegovy?",
        a: "Los resultados varían según cada persona y del plan seguido. El endocrino establece objetivos realistas en tu primera consulta.",
      },
      {
        q: "¿Dónde puedo comprar Wegovy de forma segura?",
        a: "Wegovy solo se dispensa en farmacia con receta. El primer paso seguro es una consulta con un endocrino que valore tu caso y, si procede, lo prescriba.",
      },
      {
        q: "¿Wegovy necesita receta?",
        a: "Sí, requiere prescripción médica. En DoctorLife un endocrino valora tu caso en la primera consulta por $499 MXN.",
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
    mechanism:
      "Mounjaro contiene tirzepatida, una molécula de doble acción que activa a la vez los receptores GIP y GLP-1. Esta combinación potencia el control del apetito, mejora la saciedad y favorece la regulación del metabolismo y de la glucosa. Es un enfoque más reciente que actúa sobre dos vías hormonales complementarias.",
    benefits: [
      "Doble mecanismo hormonal (GIP y GLP-1)",
      "Control potente del apetito y la saciedad",
      "Mejora del control metabólico y de la glucosa",
      "Administración semanal con pluma precargada",
      "Ajuste de dosis individualizado por el endocrino",
    ],
    sideEffects:
      "Al igual que otros fármacos de su clase, los efectos adversos más comunes son digestivos (náuseas, diarrea, estreñimiento) y suelen aparecer al inicio o al aumentar la dosis. El escalado progresivo y la supervisión del endocrino ayudan a mejorar la tolerancia. Su indicación debe valorarse siempre en consulta.",
    results:
      "La tirzepatida ha mostrado un efecto notable sobre el control del peso y metabólico dentro de un plan supervisado. Los resultados son individuales y dependen del cumplimiento del tratamiento y de las pautas de nutrición; el endocrino marca objetivos realistas y revisa la evolución.",
    priceNote:
      "El precio de Mounjaro depende de la dosis y solo se dispensa con receta. Comprar tirzepatida sin prescripción es arriesgado y desaconsejado. La forma segura de empezar es una consulta con un endocrino, que en DoctorLife cuesta $499 MXN sin esperas.",
    faqs: [
      {
        q: "¿Qué es la tirzepatida de Mounjaro?",
        a: "Es un fármaco de doble acción que actúa sobre los receptores GIP y GLP-1, ayudando a controlar el apetito y el metabolismo.",
      },
      {
        q: "¿Mounjaro requiere seguimiento médico?",
        a: "Sí. Todo el tratamiento se realiza bajo la supervisión de un endocrino, que ajusta la dosis y evalúa la evolución.",
      },
      {
        q: "¿Se puede comprar Mounjaro sin receta?",
        a: "No. La tirzepatida requiere receta y control médico. Lo recomendable es reservar una consulta con un endocrino que valore si es adecuado para ti.",
      },
      {
        q: "¿Cuánto cuesta empezar con Mounjaro?",
        a: "La primera consulta con el endocrino en DoctorLife cuesta $499 MXN. Allí se valora tu caso y se te explica el tratamiento y su coste.",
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
      "Primera consulta por $499 MXN",
    ],
    indicatedFor:
      "Cualquier persona que quiera perder peso de forma médica y segura, o que tenga dudas sobre qué tratamiento es adecuado para su caso.",
    administration:
      "Consulta médica presencial u online en la que el endocrino valora tu caso y propone el tratamiento más adecuado.",
    mechanism:
      "La consulta de endocrinología no es un fármaco, sino la evaluación médica que sustenta cualquier tratamiento de pérdida de peso. El especialista analiza tu historia clínica, tus analíticas y tus hábitos para entender las causas de tu situación y determinar qué opción (incluidos tratamientos GLP-1 como Ozempic, Wegovy o Mounjaro) es segura y adecuada para ti.",
    benefits: [
      "Diagnóstico y valoración por un endocrino colegiado",
      "Plan de pérdida de peso totalmente personalizado",
      "Resolución de dudas sobre Ozempic, Wegovy y Mounjaro",
      "Seguimiento y ajuste del tratamiento en el tiempo",
      "Primera consulta por $499 MXN y sin listas de espera",
    ],
    sideEffects:
      "La consulta en sí no tiene efectos secundarios. Su valor está en garantizar que cualquier tratamiento posterior se realice con seguridad, evitando riesgos de la automedicación o de productos adquiridos sin control médico.",
    results:
      "Al terminar la consulta tendrás claridad sobre tu situación y un plan concreto de próximos pasos. Los resultados del tratamiento dependerán de la opción elegida y del seguimiento, siempre con objetivos realistas fijados por el especialista.",
    priceNote:
      "La primera consulta cuesta $499 MXN, un precio transparente y sin sorpresas, y no hay listas de espera. Es la alternativa segura frente a comprar medicamentos por internet sin supervisión.",
    faqs: [
      {
        q: "¿Qué incluye la primera consulta?",
        a: "Una valoración de tu historia clínica y objetivos, con recomendaciones personalizadas sobre el tratamiento más adecuado para ti.",
      },
      {
        q: "¿Cuánto cuesta la primera consulta?",
        a: "La primera consulta cuesta $499 MXN y no hay listas de espera.",
      },
      {
        q: "¿La consulta puede ser online?",
        a: "Sí. La valoración con el endocrino puede realizarse de forma presencial u online, según tu preferencia y disponibilidad.",
      },
      {
        q: "¿Me dirán qué tratamiento me conviene?",
        a: "Sí. El endocrino valora tu caso y te indica si un tratamiento GLP-1 u otra opción es la más adecuada para ti.",
      },
    ],
  },
]

export const treatmentSlugs = treatments.map((t) => t.slug)

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug)
}

export { slugify }
