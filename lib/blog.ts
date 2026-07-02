export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readingTime: string
  /** Contenido en párrafos y encabezados sencillos */
  content: { type: "h2" | "p" | "ul"; text?: string; items?: string[] }[]
}

export const posts: BlogPost[] = [
  {
    slug: "que-es-el-glp1-y-como-ayuda-a-perder-peso",
    title: "Qué es el GLP-1 y cómo ayuda a perder peso",
    excerpt:
      "Explicamos de forma sencilla qué son los análogos del GLP-1, cómo actúan sobre el apetito y por qué se han convertido en una herramienta médica para el control del peso.",
    category: "Tratamientos",
    date: "2026-01-15",
    readingTime: "6 min",
    content: [
      { type: "p", text: "El GLP-1 (péptido similar al glucagón tipo 1) es una hormona que el cuerpo produce de forma natural en el intestino tras las comidas. Su función es ayudar a regular el azúcar en sangre y la sensación de saciedad." },
      { type: "h2", text: "Cómo actúan los análogos del GLP-1" },
      { type: "p", text: "Los medicamentos análogos del GLP-1, como la semaglutida (Ozempic, Wegovy) o la tirzepatida (Mounjaro), imitan esta hormona. Al hacerlo, ralentizan el vaciado del estómago y reducen el apetito, lo que facilita comer menos sin sentir hambre constante." },
      { type: "h2", text: "Por qué siempre bajo supervisión médica" },
      { type: "p", text: "Estos tratamientos requieren prescripción y seguimiento por parte de un endocrino. La dosis se ajusta de forma progresiva y se combina con pautas de nutrición para lograr resultados seguros y duraderos." },
      { type: "ul", items: ["Reducen el apetito y la ansiedad por la comida", "Se administran habitualmente una vez por semana", "Forman parte de un plan integral, no de una solución aislada"] },
      { type: "p", text: "En DoctorLife la primera consulta con un endocrino cuesta 25€ y no hay listas de espera, para que puedas valorar si un tratamiento GLP-1 es adecuado para ti." },
    ],
  },
  {
    slug: "ozempic-wegovy-mounjaro-diferencias",
    title: "Ozempic, Wegovy y Mounjaro: diferencias y cuál elegir",
    excerpt:
      "Comparamos los tres tratamientos GLP-1 más conocidos, sus principios activos y en qué casos suele recomendarse cada uno.",
    category: "Comparativas",
    date: "2026-01-22",
    readingTime: "7 min",
    content: [
      { type: "p", text: "Ozempic, Wegovy y Mounjaro son tres de los tratamientos más buscados para el control del peso. Aunque están relacionados, no son iguales." },
      { type: "h2", text: "Ozempic y Wegovy: semaglutida" },
      { type: "p", text: "Ambos contienen semaglutida. Ozempic se asocia habitualmente al control de la diabetes tipo 2, mientras que Wegovy está específicamente indicado para el control del peso con una pauta de dosis distinta." },
      { type: "h2", text: "Mounjaro: tirzepatida" },
      { type: "p", text: "Mounjaro contiene tirzepatida, una molécula de doble acción que actúa sobre dos vías hormonales (GIP y GLP-1). Esto puede ofrecer un enfoque metabólico diferente." },
      { type: "h2", text: "¿Cuál es mejor para mí?" },
      { type: "p", text: "No existe una respuesta única: depende de tu historia clínica, objetivos y tolerancia. Por eso la decisión siempre la toma un endocrino tras valorar tu caso en consulta." },
    ],
  },
  {
    slug: "primera-consulta-endocrino-que-esperar",
    title: "Primera consulta con el endocrino: qué esperar",
    excerpt:
      "Te contamos cómo es la primera visita, qué información conviene llevar y cómo se diseña tu plan de pérdida de peso personalizado.",
    category: "Consultas",
    date: "2026-02-03",
    readingTime: "5 min",
    content: [
      { type: "p", text: "La primera consulta es el punto de partida de cualquier tratamiento médico de pérdida de peso. Es una conversación tranquila en la que el especialista conoce tu situación." },
      { type: "h2", text: "Qué se valora" },
      { type: "ul", items: ["Tu historia clínica y antecedentes", "Objetivos y expectativas realistas", "Analíticas recientes, si dispones de ellas", "Hábitos de alimentación y actividad"] },
      { type: "h2", text: "Qué obtienes" },
      { type: "p", text: "Al final de la consulta tendrás una recomendación personalizada sobre el tratamiento más adecuado para tu caso, así como los siguientes pasos a seguir." },
      { type: "p", text: "En DoctorLife esta primera consulta cuesta 25€ y se realiza sin listas de espera." },
    ],
  },
  {
    slug: "mitos-y-verdades-sobre-los-tratamientos-de-perdida-de-peso",
    title: "Mitos y verdades sobre los tratamientos de pérdida de peso",
    excerpt:
      "Desmontamos las creencias más habituales sobre los medicamentos GLP-1 y explicamos qué dice la evidencia médica.",
    category: "Educación",
    date: "2026-02-14",
    readingTime: "6 min",
    content: [
      { type: "p", text: "Alrededor de los tratamientos de pérdida de peso circulan muchos mitos. Aquí aclaramos algunos de los más frecuentes." },
      { type: "h2", text: "\"Son una solución mágica\"" },
      { type: "p", text: "Falso. Los tratamientos GLP-1 son una herramienta que funciona dentro de un plan integral con nutrición y seguimiento médico." },
      { type: "h2", text: "\"Puedo comprarlos sin receta\"" },
      { type: "p", text: "Falso. Requieren prescripción médica y supervisión de un endocrino, tanto por seguridad como por eficacia." },
      { type: "h2", text: "\"Los resultados son iguales para todos\"" },
      { type: "p", text: "Falso. La respuesta es individual y depende de muchos factores. Por eso el plan siempre es personalizado." },
    ],
  },
  {
    slug: "como-encontrar-una-clinica-de-confianza-cerca-de-ti",
    title: "Cómo encontrar una clínica de confianza cerca de ti",
    excerpt:
      "Claves para elegir una clínica de tratamientos GLP-1 con garantías: profesionales colegiados, seguimiento y transparencia.",
    category: "Guías",
    date: "2026-02-25",
    readingTime: "5 min",
    content: [
      { type: "p", text: "Elegir dónde iniciar tu tratamiento es una decisión importante. Estas son algunas claves para hacerlo con seguridad." },
      { type: "ul", items: ["Que los tratamientos los prescriban endocrinos colegiados", "Que incluyan seguimiento y ajuste de dosis", "Que la información y los precios sean transparentes", "Que no haya listas de espera interminables"] },
      { type: "p", text: "En DoctorLife trabajamos con endocrinos, ofrecemos seguimiento continuo y la primera consulta cuesta 25€ sin listas de espera, en clínicas de toda España." },
    ],
  },
]

export const postSlugs = posts.map((p) => p.slug)

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug)
}
