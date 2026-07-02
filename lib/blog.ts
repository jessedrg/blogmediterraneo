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
      "Explicamos en profundidad qué son los análogos del GLP-1, cómo actúan sobre el apetito y el metabolismo, y por qué se han convertido en una herramienta médica clave para el control del peso.",
    category: "Tratamientos",
    date: "2026-01-15",
    readingTime: "9 min",
    content: [
      { type: "p", text: "El GLP-1 (péptido similar al glucagón tipo 1) es una hormona que el cuerpo produce de forma natural en el intestino tras las comidas. Su función es ayudar a regular el azúcar en sangre y transmitir al cerebro la señal de saciedad, es decir, la sensación de que ya hemos comido suficiente. En los últimos años, los medicamentos que imitan esta hormona han transformado el abordaje médico del sobrepeso y la obesidad." },
      { type: "p", text: "En este artículo explicamos qué son exactamente los análogos del GLP-1, cómo funcionan dentro del organismo, qué papel juegan medicamentos como Ozempic, Wegovy o Mounjaro, y por qué siempre deben utilizarse bajo la supervisión de un endocrino." },
      { type: "h2", text: "Cómo actúan los análogos del GLP-1" },
      { type: "p", text: "Los medicamentos análogos del GLP-1, como la semaglutida (presente en Ozempic y Wegovy) o la tirzepatida (presente en Mounjaro, que además actúa sobre otra vía llamada GIP), imitan la acción de la hormona natural. Al activar sus receptores, producen varios efectos combinados que facilitan la pérdida de peso." },
      { type: "ul", items: ["Ralentizan el vaciado del estómago, por lo que la sensación de llenado dura más tiempo", "Reducen el apetito y la ansiedad por la comida al actuar sobre los centros de saciedad del cerebro", "Ayudan al páncreas a regular la insulina cuando sube la glucosa, mejorando el control del azúcar en sangre", "Disminuyen los antojos y el picoteo entre horas"] },
      { type: "p", text: "El resultado es que la persona come menos cantidad sin sentir el hambre constante que suele acompañar a las dietas restrictivas, lo que hace más sostenible el cambio de hábitos a medio y largo plazo." },
      { type: "h2", text: "¿Sirven solo para la diabetes o también para adelgazar?" },
      { type: "p", text: "Originalmente, algunos de estos fármacos se desarrollaron para el tratamiento de la diabetes tipo 2, ya que mejoran el control glucémico. Sin embargo, al observarse su efecto sobre el apetito y el peso, se desarrollaron indicaciones específicas para el control del peso corporal, como es el caso de Wegovy. La decisión sobre cuál es adecuado para cada persona corresponde siempre a un médico." },
      { type: "h2", text: "Por qué siempre bajo supervisión médica" },
      { type: "p", text: "Estos tratamientos requieren prescripción y seguimiento por parte de un endocrino. La dosis no es fija: se ajusta de forma progresiva y escalonada para mejorar la tolerancia y reducir posibles efectos secundarios, sobre todo digestivos. Además, existen situaciones clínicas en las que no están indicados, algo que solo puede valorar un profesional tras revisar tu historia clínica." },
      { type: "p", text: "Por eso es fundamental huir de la automedicación y de la compra de estos productos sin receta por internet, una práctica peligrosa por el riesgo de falsificaciones y de un uso sin control." },
      { type: "h2", text: "Un enfoque integral, no una solución aislada" },
      { type: "p", text: "Los análogos del GLP-1 no son una solución mágica ni funcionan solos. Su máxima eficacia se alcanza cuando se integran en un plan que incluye pautas de nutrición, actividad física adaptada y seguimiento médico continuo. La medicación facilita el proceso, pero el cambio de hábitos es lo que consolida los resultados en el tiempo." },
      { type: "ul", items: ["Reducen el apetito y la ansiedad por la comida", "Se administran habitualmente una vez por semana", "Forman parte de un plan integral, no de una solución aislada", "Requieren ajuste de dosis y seguimiento por un endocrino"] },
      { type: "p", text: "En DoctorLife la primera consulta con un endocrino cuesta 25€ y no hay listas de espera, para que puedas valorar con un especialista si un tratamiento GLP-1 es adecuado para ti y cómo integrarlo en un plan seguro y personalizado." },
    ],
  },
  {
    slug: "ozempic-wegovy-mounjaro-diferencias",
    title: "Ozempic, Wegovy y Mounjaro: diferencias y cuál elegir",
    excerpt:
      "Comparamos en detalle los tres tratamientos GLP-1 más conocidos, sus principios activos, sus indicaciones y en qué casos suele recomendarse cada uno.",
    category: "Comparativas",
    date: "2026-01-22",
    readingTime: "10 min",
    content: [
      { type: "p", text: "Ozempic, Wegovy y Mounjaro son tres de los tratamientos más buscados para el control del peso y del metabolismo. Aunque están relacionados y pertenecen a la misma familia de fármacos, no son iguales: se diferencian en el principio activo, en su indicación oficial y en su pauta de uso. Entender estas diferencias ayuda a tener expectativas realistas, pero la elección final siempre corresponde a un endocrino." },
      { type: "h2", text: "Ozempic: semaglutida orientada al control glucémico" },
      { type: "p", text: "Ozempic contiene semaglutida y se asocia habitualmente al tratamiento de la diabetes tipo 2, donde ayuda a controlar los niveles de azúcar en sangre. Su efecto sobre el apetito también favorece la pérdida de peso, motivo por el que se ha popularizado, aunque su indicación principal es el control glucémico. Se administra mediante una inyección subcutánea semanal." },
      { type: "h2", text: "Wegovy: semaglutida indicada para el peso" },
      { type: "p", text: "Wegovy también contiene semaglutida, pero está específicamente indicado para el control del peso corporal en adultos con obesidad o sobrepeso con factores de riesgo. Su pauta de dosis está diseñada para este objetivo, con un escalado gradual hasta la dosis de mantenimiento. Comparte mecanismo con Ozempic, pero su desarrollo y aprobación se orientan a la pérdida de peso." },
      { type: "h2", text: "Mounjaro: tirzepatida de doble acción" },
      { type: "p", text: "Mounjaro contiene tirzepatida, una molécula más reciente y de doble acción: actúa sobre dos vías hormonales, los receptores GIP y GLP-1, de forma simultánea. Este doble mecanismo puede ofrecer un enfoque metabólico diferente y potente sobre el apetito y el control de la glucosa. También se administra de forma semanal con ajuste progresivo de dosis." },
      { type: "h2", text: "Tabla rápida de diferencias" },
      { type: "ul", items: ["Ozempic — Principio activo: semaglutida. Enfoque habitual: diabetes tipo 2 y control glucémico", "Wegovy — Principio activo: semaglutida. Enfoque: control del peso corporal", "Mounjaro — Principio activo: tirzepatida. Enfoque: doble acción GIP y GLP-1 sobre metabolismo y apetito", "Los tres: administración semanal subcutánea, requieren receta y seguimiento médico"] },
      { type: "h2", text: "¿Cuál es mejor para mí?" },
      { type: "p", text: "No existe una respuesta única ni un tratamiento universalmente mejor. La elección depende de tu historia clínica, tus objetivos, tu tolerancia, la presencia de otras condiciones como la diabetes y la valoración del especialista. Lo que funciona muy bien para una persona puede no ser lo más adecuado para otra." },
      { type: "p", text: "Por eso la decisión siempre la toma un endocrino tras valorar tu caso en consulta, y no debe basarse en recomendaciones de terceros ni en la compra por cuenta propia. El seguimiento posterior es igual de importante que la elección inicial, ya que permite ajustar la dosis y evaluar la respuesta." },
      { type: "p", text: "En DoctorLife puedes reservar tu primera consulta por 25€, sin listas de espera, para que un endocrino te indique cuál de estas opciones encaja mejor con tu situación." },
    ],
  },
  {
    slug: "comprar-ozempic-wegovy-mounjaro-sin-receta-riesgos",
    title: "Comprar Ozempic, Wegovy o Mounjaro sin receta: por qué no debes hacerlo",
    excerpt:
      "Cada vez más personas buscan comprar tratamientos GLP-1 por internet o sin receta. Explicamos los riesgos reales y cuál es la vía segura para acceder a ellos.",
    category: "Seguridad",
    date: "2026-03-05",
    readingTime: "8 min",
    content: [
      { type: "p", text: "Búsquedas como \"comprar Ozempic sin receta\", \"Wegovy barato online\" o \"conseguir Mounjaro sin médico\" se han disparado. La demanda de estos tratamientos ha crecido tanto que han aparecido numerosos sitios que prometen venderlos sin prescripción. En este artículo explicamos por qué esta vía es peligrosa y qué alternativa segura existe." },
      { type: "h2", text: "Son medicamentos con receta por un motivo" },
      { type: "p", text: "Ozempic, Wegovy y Mounjaro son medicamentos sujetos a prescripción médica. Esto no es un trámite burocrático: significa que su uso requiere una valoración clínica previa, un ajuste de dosis individualizado y un seguimiento para detectar y manejar posibles efectos adversos. Utilizarlos sin control médico puede ser peligroso." },
      { type: "h2", text: "Los riesgos de comprar sin receta" },
      { type: "ul", items: ["Falsificaciones: productos que no contienen el principio activo real o lo hacen en cantidades incorrectas", "Conservación inadecuada: estos fármacos requieren condiciones específicas de temperatura", "Dosis mal ajustada: aumenta el riesgo de efectos secundarios y reduce la eficacia", "Ausencia de seguimiento: no se detectan a tiempo contraindicaciones ni complicaciones", "Riesgo legal y económico: comprar en canales no autorizados es ilegal y sin garantías"] },
      { type: "h2", text: "El falso ahorro" },
      { type: "p", text: "Muchas personas recurren a estos canales buscando ahorrar o evitar esperas. Sin embargo, el riesgo para la salud y la posibilidad de recibir un producto falsificado o mal conservado convierten ese supuesto ahorro en un peligro real. La salud no es el lugar para asumir estos riesgos." },
      { type: "h2", text: "La vía segura: consulta con un endocrino" },
      { type: "p", text: "La forma correcta y segura de acceder a un tratamiento GLP-1 es a través de una consulta médica. Un endocrino valora si el tratamiento es adecuado para ti, lo prescribe con la dosis correcta, te indica cómo administrarlo y hace un seguimiento de tu evolución. Así se garantiza tanto la seguridad como la eficacia." },
      { type: "p", text: "En DoctorLife hemos eliminado las dos barreras que empujan a la gente a los canales inseguros: el precio y la espera. La primera consulta con un endocrino cuesta 25€ y no hay listas de espera. Es la manera de acceder a estos tratamientos con todas las garantías." },
    ],
  },
  {
    slug: "precio-tratamientos-glp1-cuanto-cuesta-empezar",
    title: "Precio de los tratamientos GLP-1: cuánto cuesta empezar",
    excerpt:
      "Analizamos qué factores influyen en el precio de tratamientos como Ozempic, Wegovy y Mounjaro, y cómo empezar de forma transparente por 25€ la primera consulta.",
    category: "Guías",
    date: "2026-03-18",
    readingTime: "7 min",
    content: [
      { type: "p", text: "Una de las dudas más frecuentes de quienes se plantean un tratamiento de pérdida de peso es cuánto cuesta. El precio de los tratamientos GLP-1 puede generar confusión porque depende de varios factores. En esta guía explicamos qué influye en el coste y cómo empezar sin sorpresas." },
      { type: "h2", text: "Factores que influyen en el precio" },
      { type: "ul", items: ["El medicamento concreto y su principio activo (semaglutida, tirzepatida...)", "La dosis prescrita, que se ajusta de forma progresiva", "La duración del tratamiento, que es individual", "La farmacia donde se dispensa"] },
      { type: "p", text: "Por eso no existe un precio único aplicable a todo el mundo: el coste real depende de la pauta que el endocrino considere adecuada para tu caso tras la valoración." },
      { type: "h2", text: "El precio de la primera consulta sí es claro" },
      { type: "p", text: "Lo que sí puede ser transparente y cerrado es el precio de la primera consulta médica. En DoctorLife esa primera valoración con un endocrino cuesta 25€, un importe fijo y sin sorpresas. En ella el especialista evalúa tu caso, resuelve tus dudas y te explica el tratamiento más adecuado junto con su coste orientativo." },
      { type: "h2", text: "Cuidado con las ofertas demasiado buenas" },
      { type: "p", text: "Los precios excepcionalmente bajos en canales no oficiales suelen ser una señal de alarma: pueden corresponder a productos falsificados o mal conservados. Un tratamiento seguro tiene un coste asociado a la calidad del medicamento y al seguimiento médico que lo acompaña." },
      { type: "h2", text: "Invertir en seguimiento, no solo en medicación" },
      { type: "p", text: "Al valorar el coste conviene recordar que un buen tratamiento no es solo el fármaco, sino también el acompañamiento: ajuste de dosis, resolución de dudas, control de efectos secundarios y seguimiento de resultados. Ese seguimiento es lo que marca la diferencia entre un tratamiento eficaz y seguro y uno que no lo es." },
      { type: "p", text: "Si quieres saber cuánto costaría tu tratamiento concreto, el primer paso es reservar tu consulta por 25€ en DoctorLife, sin listas de espera." },
    ],
  },
  {
    slug: "primera-consulta-endocrino-que-esperar",
    title: "Primera consulta con el endocrino: qué esperar",
    excerpt:
      "Te contamos con detalle cómo es la primera visita, qué información conviene llevar, qué se valora y cómo se diseña tu plan de pérdida de peso personalizado.",
    category: "Consultas",
    date: "2026-02-03",
    readingTime: "7 min",
    content: [
      { type: "p", text: "La primera consulta es el punto de partida de cualquier tratamiento médico de pérdida de peso. Muchas personas llegan con dudas o cierta preocupación, pero se trata de una conversación tranquila en la que el especialista conoce tu situación y te orienta. Saber qué esperar ayuda a aprovecharla al máximo." },
      { type: "h2", text: "Qué se valora en la consulta" },
      { type: "p", text: "El endocrino realiza una valoración completa para entender tu punto de partida y las causas de tu situación. Esto le permite proponer un plan seguro y realista, adaptado a ti." },
      { type: "ul", items: ["Tu historia clínica y antecedentes personales y familiares", "Objetivos y expectativas, para fijar metas realistas", "Analíticas recientes, si dispones de ellas", "Hábitos de alimentación, actividad física y descanso", "Tratamientos o medicaciones que estés tomando"] },
      { type: "h2", text: "Cómo prepararte" },
      { type: "p", text: "No necesitas una preparación especial, pero ayuda llevar contigo cualquier analítica reciente, una lista de la medicación que tomas y las dudas que quieras plantear. Anotar tus preguntas de antemano es una buena forma de no olvidar nada durante la visita." },
      { type: "h2", text: "Qué obtienes al terminar" },
      { type: "p", text: "Al final de la consulta tendrás una recomendación personalizada sobre el tratamiento más adecuado para tu caso, ya sea un tratamiento GLP-1 u otra opción, así como los siguientes pasos a seguir y una idea clara del proceso y del seguimiento." },
      { type: "h2", text: "El seguimiento posterior" },
      { type: "p", text: "La primera consulta no es un punto final, sino el inicio de un acompañamiento. El seguimiento permite ajustar la dosis, resolver dudas que surjan y evaluar la evolución para asegurar que el tratamiento funciona de forma segura y eficaz." },
      { type: "p", text: "En DoctorLife esta primera consulta cuesta 25€ y se realiza sin listas de espera, de forma presencial u online según tu preferencia." },
    ],
  },
  {
    slug: "mitos-y-verdades-sobre-los-tratamientos-de-perdida-de-peso",
    title: "Mitos y verdades sobre los tratamientos de pérdida de peso",
    excerpt:
      "Desmontamos las creencias más habituales sobre los medicamentos GLP-1 y explicamos qué dice realmente la evidencia médica.",
    category: "Educación",
    date: "2026-02-14",
    readingTime: "8 min",
    content: [
      { type: "p", text: "Alrededor de los tratamientos de pérdida de peso circulan muchos mitos, alimentados por la publicidad, las redes sociales y la desinformación. Aclarar qué es cierto y qué no lo es resulta esencial para tomar decisiones informadas y seguras. Repasamos los mitos más frecuentes." },
      { type: "h2", text: "\"Son una solución mágica\"" },
      { type: "p", text: "Falso. Los tratamientos GLP-1 son una herramienta eficaz, pero no funcionan solos ni de forma instantánea. Su máximo beneficio se obtiene dentro de un plan integral que incluye cambios en la alimentación, actividad física y seguimiento médico. La medicación facilita el proceso; los hábitos consolidan los resultados." },
      { type: "h2", text: "\"Puedo comprarlos sin receta\"" },
      { type: "p", text: "Falso y peligroso. Requieren prescripción médica y supervisión de un endocrino, tanto por seguridad como por eficacia. Comprarlos sin receta en canales no oficiales expone a falsificaciones, dosis incorrectas y ausencia de seguimiento." },
      { type: "h2", text: "\"Los resultados son iguales para todos\"" },
      { type: "p", text: "Falso. La respuesta al tratamiento es individual y depende de muchos factores: punto de partida, genética, hábitos, adherencia y tolerancia. Por eso el plan siempre es personalizado y los objetivos, realistas y adaptados a cada persona." },
      { type: "h2", text: "\"Si dejo de tomarlo recupero todo el peso\"" },
      { type: "p", text: "Es un matiz importante: el tratamiento forma parte de un proceso de cambio de hábitos. El seguimiento médico y la consolidación de esos hábitos son clave para mantener los resultados a largo plazo. Por eso el acompañamiento profesional es tan importante como la medicación." },
      { type: "h2", text: "\"Solo sirven para personas con mucho sobrepeso\"" },
      { type: "p", text: "No necesariamente. La indicación depende de la valoración clínica de cada caso, que tiene en cuenta el peso, pero también los factores de riesgo y la historia clínica. Solo un endocrino puede determinar si un tratamiento es adecuado para ti." },
      { type: "p", text: "Si tienes dudas sobre qué es cierto en tu caso concreto, lo mejor es resolverlas con un especialista. En DoctorLife la primera consulta cuesta 25€, sin listas de espera." },
    ],
  },
  {
    slug: "como-encontrar-una-clinica-de-confianza-cerca-de-ti",
    title: "Cómo encontrar una clínica de confianza cerca de ti",
    excerpt:
      "Claves para elegir una clínica de tratamientos GLP-1 con garantías: profesionales colegiados, seguimiento real, transparencia y sin listas de espera.",
    category: "Guías",
    date: "2026-02-25",
    readingTime: "7 min",
    content: [
      { type: "p", text: "Elegir dónde iniciar tu tratamiento es una decisión importante que influye directamente en su seguridad y en sus resultados. Ante la multitud de opciones que han surgido, conviene saber distinguir una clínica de confianza de otras que no ofrecen las mismas garantías. Estas son las claves para hacerlo con seguridad." },
      { type: "h2", text: "Profesionales colegiados" },
      { type: "p", text: "El primer requisito es que los tratamientos los prescriban y supervisen endocrinos colegiados, es decir, médicos especialistas en el sistema endocrino y metabólico. Desconfía de los centros donde no queda claro quién prescribe ni supervisa el tratamiento." },
      { type: "h2", text: "Seguimiento real, no solo la primera visita" },
      { type: "p", text: "Un buen tratamiento incluye ajuste de dosis y seguimiento continuo, no solo una consulta inicial y una receta. El acompañamiento a lo largo del proceso es lo que permite detectar efectos secundarios, resolver dudas y evaluar la evolución." },
      { type: "h2", text: "Transparencia en la información y los precios" },
      { type: "p", text: "La clínica debe ofrecer información clara sobre el tratamiento, sus riesgos y su coste. Los precios opacos o las promesas exageradas son señales de alarma. La transparencia es un indicador de profesionalidad." },
      { type: "h2", text: "Sin listas de espera interminables" },
      { type: "p", text: "El acceso ágil también importa: las esperas excesivas retrasan el inicio del tratamiento y empujan a algunas personas hacia canales inseguros. Una clínica de confianza facilita el acceso sin comprometer la calidad." },
      { type: "h2", text: "Checklist para elegir bien" },
      { type: "ul", items: ["Que los tratamientos los prescriban endocrinos colegiados", "Que incluyan seguimiento y ajuste de dosis", "Que la información y los precios sean transparentes", "Que no haya listas de espera interminables", "Que ofrezcan opción de consulta online si te resulta más cómodo"] },
      { type: "p", text: "En DoctorLife trabajamos con endocrinos colegiados, ofrecemos seguimiento continuo y la primera consulta cuesta 25€ sin listas de espera, con atención a pacientes de toda España. Es nuestra forma de reunir todas estas garantías en un mismo sitio." },
    ],
  },
]

export const postSlugs = posts.map((p) => p.slug)

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug)
}
