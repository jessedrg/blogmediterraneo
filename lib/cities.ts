import { slugify } from "./site"

export type City = {
  name: string
  province: string
  region: string
}

// Municipios de la costa mediterránea de España: Cataluña,
// Comunidad Valenciana, Región de Murcia, Islas Baleares y Andalucía oriental.
// Combinados con los tratamientos generan el conjunto de páginas del sitio.
const raw: { province: string; region: string; cities: string[] }[] = [
  {
    province: "Barcelona",
    region: "Cataluña",
    cities: [
      "Barcelona", "Hospitalet de Llobregat", "Badalona", "Terrassa", "Sabadell",
      "Mataró", "Santa Coloma de Gramenet", "Cornellà de Llobregat", "Sant Boi de Llobregat",
      "Sant Cugat del Vallès", "Rubí", "Manresa", "Vilanova i la Geltrú", "El Prat de Llobregat",
      "Castelldefels", "Viladecans", "Gavà", "Cerdanyola del Vallès", "Granollers",
      "Esplugues de Llobregat", "Sant Feliu de Llobregat", "Mollet del Vallès", "Vic",
      "Igualada", "Sant Adrià de Besòs", "Montcada i Reixac", "Sitges", "Sant Joan Despí",
      "Premià de Mar", "El Masnou", "Calella", "Pineda de Mar", "Malgrat de Mar",
      "Arenys de Mar", "Canet de Mar", "Sant Pol de Mar", "Vilassar de Mar",
      "Mongat", "Tiana", "Alella", "Badalona", "Sant Andreu de Llavaneres",
      "Caldes d'Estrac", "Cabrera de Mar", "Argentona", "Òrrius", "Dosrius",
      "Sant Vicenç de Montalt", "Sant Cebrià de Vallalta", "Tordera", "Palafolls",
      "Blanes", "Lloret de Mar", "Tossa de Mar", "Sant Feliu de Guíxols",
      "Palamós", "Calonge", "Platja d'Aro", "Santa Cristina d'Aro",
      "Begur", "Pals", "Torroella de Montgrí", "L'Estartit", "L'Escala",
      "Roses", "Cadaqués", "Port de la Selva", "Llançà", "Portbou",
      "Figueres", "Olot", "Ripoll", "Berga", "Martorell", "Sant Sadurní d'Anoia",
      "Vilafranca del Penedès", "Vendrell", "Calafell", "Cubelles",
    ],
  },
  {
    province: "Tarragona",
    region: "Cataluña",
    cities: [
      "Tarragona", "Reus", "Cambrils", "Salou", "Vila-seca", "Tortosa",
      "Valls", "Amposta", "El Vendrell", "Sant Carles de la Ràpita", "Deltebre",
      "L'Ametlla de Mar", "Calafell", "Torredembarra", "Altafulla", "Creixell",
      "Cunit", "Segur de Calafell", "Mont-roig del Camp", "Vandellòs",
      "L'Hospitalet de l'Infant", "Torreforta", "Constantí", "La Canonja",
      "Alcanar", "Les Cases d'Alcanar", "Ulldecona", "La Sénia", "Gandesa",
      "Mora d'Ebre", "Flix", "Falset", "Montblanc", "L'Espluga de Francolí",
      "Santa Coloma de Queralt", "Sarral", "Prades", "Cornudella de Montsant",
      "Porrera", "Gratallops", "La Vilella Baixa", "Ascó", "Vinebre",
      "Garcia", "Miravet", "Benissanet", "Xerta", "Tivenys", "Aldover",
      "Roquetes", "Jesús", "Camarles", "L'Aldea", "El Perelló", "L'Ampolla",
      "Pratdip", "Colldejou", "Llaberia", "Tivissa", "Rasquera",
      "El Pinell de Brai", "Prat de Comte", "Bot", "Horta de Sant Joan",
      "Arnes", "Paüls", "Alfara de Carles", "La Fatarella", "Vilalba dels Arcs",
    ],
  },
  {
    province: "Girona",
    region: "Cataluña",
    cities: [
      "Girona", "Figueres", "Blanes", "Lloret de Mar", "Sant Feliu de Guíxols",
      "Olot", "Salt", "Palafrugell", "Palamós", "Roses", "L'Escala",
      "Torroella de Montgrí", "Calonge", "Castell-Platja d'Aro", "Santa Cristina d'Aro",
      "Begur", "Pals", "Cadaqués", "Port de la Selva", "Llançà", "Portbou",
      "La Bisbal d'Empordà", "Ripoll", "Puigcerdà", "Banyoles", "Cassà de la Selva",
      "Llagostera", "Vidreres", "Maçanet de la Selva", "Sils", "Caldes de Malavella",
      "Santa Coloma de Farners", "Anglès", "Amer", "Besalú", "Bàscara",
      "Verges", "Bellcaire d'Empordà", "Castelló d'Empúries", "Empuriabrava",
      "Sant Pere Pescador", "Viladamat", "Ventalló", "L'Armentera", "Torroella de Fluvià",
      "Sant Miquel de Fluvià", "Palau de Santa Eulàlia", "Vilafant", "Navata",
      "Llers", "Pont de Molins", "La Jonquera", "Agullana", "Darnius",
      "Maçanet de Cabrenys", "Albanyà", "Beuda", "Serinyà", "Porqueres",
      "Cornellà del Terri", "Fontcoberta", "Sant Julià de Ramis", "Celrà", "Bordils",
      "Flaçà", "Foixà", "Cruïlles", "Monells", "Corçà", "Ullastret",
    ],
  },
  {
    province: "Valencia",
    region: "Comunidad Valenciana",
    cities: [
      "Valencia", "Torrent", "Gandía", "Paterna", "Sagunto", "Mislata",
      "Burjassot", "Ontinyent", "Manises", "Alfafar", "Xirivella", "Alaquàs",
      "Aldaia", "Catarroja", "Sueca", "Cullera", "Alzira", "Xàtiva",
      "Oliva", "Tavernes de la Valldigna", "Algemesí", "Requena", "Utiel",
      "Bétera", "Godella", "Rocafort", "Moncada", "Massanassa", "Sedaví",
      "Benetússer", "Paiporta", "Picanya", "Torrent", "Albal", "Silla",
      "Almussafes", "Benifaió", "Alginet", "Carlet", "L'Alcúdia", "Guadassuar",
      "Alberic", "Carcaixent", "La Pobla Llarga", "Manuel", "Canals", "L'Ènova",
      "Castelló de la Ribera", "Villanueva de Castellón", "Benimuslem", "Llaurí",
      "Favara", "Corbera", "Polinyà de Xúquer", "Riola", "Fortaleny", "Sollana",
      "El Perelló", "El Palmar", "El Saler", "Pinedo", "Massalfassar", "Museros",
      "Rafelbunyol", "La Pobla de Farnals", "Puçol", "El Puig", "Canet d'En Berenguer",
      "Port de Sagunt", "Estivella", "Algar de Palància", "Torres Torres", "Gilet",
      "Petrés", "Segart", "Serra", "Nàquera", "Olocau", "Marines", "Gátova",
    ],
  },
  {
    province: "Alicante",
    region: "Comunidad Valenciana",
    cities: [
      "Alicante", "Elche", "Torrevieja", "Orihuela", "Benidorm", "Alcoy",
      "San Vicente del Raspeig", "Elda", "Dénia", "Villena", "Santa Pola",
      "Petrer", "Crevillent", "Novelda", "Villajoyosa", "Altea", "Calpe",
      "Jávea", "Moraira", "Teulada", "Benissa", "Pedreguer", "Ondara",
      "El Verger", "Els Poblets", "Pego", "Gata de Gorgos", "Xàbia",
      "Pilar de la Horadada", "Guardamar del Segura", "Rojales", "San Fulgencio",
      "Almoradí", "Callosa de Segura", "Dolores", "Catral", "Redován",
      "Bigastro", "Jacarilla", "San Miguel de Salinas", "Los Montesinos",
      "Algorfa", "Benejúzar", "Rafal", "Benijófar", "Formentera del Segura",
      "Daya Nueva", "Daya Vieja", "Cox", "Granja de Rocamora", "Hondón de las Nieves",
      "La Romana", "Monóvar", "Pinoso", "Algueña", "Aspe", "Monforte del Cid",
      "Agost", "Busot", "Mutxamel", "El Campello", "Sant Joan d'Alacant",
      "Finestrat", "La Nucía", "Alfaz del Pi", "Polop", "Callosa d'En Sarrià",
      "Bolulla", "Tárbena", "Castell de Castells", "Guadalest", "Confrides",
      "Benimantell", "Sella", "Relleu", "Orxeta", "Aigües", "Tibi",
    ],
  },
  {
    province: "Castellón",
    region: "Comunidad Valenciana",
    cities: [
      "Castellón de la Plana", "Vila-real", "Burriana", "Vinaròs", "Benicarló",
      "Onda", "Nules", "Almassora", "Benicàssim", "Oropesa del Mar",
      "Peñíscola", "Alcalà de Xivert", "Alcossebre", "Torreblanca", "Cabanes",
      "La Vall d'Uixó", "Segorbe", "Moncofa", "Xilxes", "La Llosa", "Almenara",
      "Vall d'Alba", "Villafamés", "Borriol", "L'Alcora", "Lucena del Cid",
      "Figueroles", "Useras", "Costur", "Les Coves de Vinromà", "Sarratella",
      "La Serra d'En Galceran", "Benlloch", "Vilanova d'Alcolea", "Torre d'En Doménec",
      "Sant Mateu", "Catí", "Morella", "Forcall", "Cinctorres", "Portell de Morella",
      "La Mata de Morella", "Todolella", "Villores", "Castellfort", "Vilafranca del Cid",
      "Ares del Maestrat", "Benassal", "Culla", "Atzeneta del Maestrat", "Vistabella del Maestrat",
      "Xodos", "Villahermosa del Río", "Cortes de Arenoso", "Zucaina", "Montanejos",
      "Cirat", "Arañuel", "Toga", "Espadilla", "Ayódar", "Fuentes de Ayódar",
      "Torralba del Pinar", "Ludiente", "Castillo de Villamalefa", "Villanueva de Viver",
    ],
  },
  {
    province: "Murcia",
    region: "Región de Murcia",
    cities: [
      "Murcia", "Cartagena", "Lorca", "Molina de Segura", "Alcantarilla",
      "Mazarrón", "Cieza", "Águilas", "Yecla", "Jumilla", "San Javier",
      "Los Alcázares", "San Pedro del Pinatar", "Torre-Pacheco", "La Unión",
      "Las Torres de Cotillas", "Alhama de Murcia", "Totana", "La Manga del Mar Menor",
      "Puerto de Mazarrón", "Caravaca de la Cruz", "Cehegín", "Mula", "Bullas",
      "Archena", "Fortuna", "Abanilla", "Blanca", "Calasparra", "Moratalla",
      "Beniel", "Santomera", "Alguazas", "Ceutí", "Lorquí", "Villanueva del Segura",
      "Ojós", "Ricote", "Ulea", "Campos del Río", "Albudeite", "Pliego",
      "Librilla", "Aledo", "Fuente Álamo", "El Algar", "Los Belones", "Cabo de Palos",
      "La Azohía", "Isla Plana", "Bolnuevo", "El Mojón", "Santiago de la Ribera",
      "Lo Pagán", "Pilar de la Horadada", "Sucina", "Gea y Truyols", "Balsicas",
      "Roldán", "San Cayetano", "El Jimenado", "Lobosillo", "Corvera",
      "Valladolises", "Baños y Mendigo", "Jerónimo y Avileses", "La Palma",
      "Sangonera la Verde", "Sangonera la Seca", "Espinardo", "El Palmar",
    ],
  },
  {
    province: "Almería",
    region: "Andalucía",
    cities: [
      "Almería", "El Ejido", "Roquetas de Mar", "Adra", "Níjar", "Vícar",
      "Huércal-Overa", "Berja", "Vera", "Garrucha", "Mojácar", "Carboneras",
      "Cuevas del Almanzora", "Pulpí", "San Juan de los Terreros", "Águilas",
      "Los Gallardos", "Turre", "Bédar", "Antas", "Lubrín", "Sorbas",
      "Tabernas", "Lucainena de las Torres", "Turrillas", "Senés", "Castro de Filabres",
      "Olula de Castro", "Gérgal", "Nacimiento", "Alboloduy", "Santa Cruz de Marchena",
      "Fiñana", "Abla", "Abrucena", "Las Tres Villas", "Ohanes", "Beires",
      "Almócita", "Paterna del Río", "Bayárcal", "Laujar de Andarax", "Fondón",
      "Fuente Victoria", "Instinción", "Íllar", "Bentarique", "Terque", "Alhabia",
      "Huécija", "Santa Fe de Mondújar", "Gádor", "Rioja", "Benahadux", "Pechina",
      "Viator", "Huércal de Almería", "La Cañada de San Urbano", "Retamar",
      "Aguadulce", "Enix", "Felix", "Dalías", "La Mojonera", "Balanegra",
      "Balerma", "Almerimar", "San Agustín", "Las Negras", "Agua Amarga",
      "Rodalquilar", "San José", "Cabo de Gata", "La Isleta del Moro",
    ],
  },
  {
    province: "Málaga",
    region: "Andalucía",
    cities: [
      "Málaga", "Marbella", "Vélez-Málaga", "Mijas", "Fuengirola", "Torremolinos",
      "Benalmádena", "Estepona", "Rincón de la Victoria", "Alhaurín de la Torre",
      "Nerja", "Torrox", "Frigiliana", "Cómpeta", "Algarrobo", "Sayalonga",
      "Canillas de Albaida", "Archez", "Salares", "Sedella", "Canillas de Aceituno",
      "Alcaucín", "Viñuela", "La Caleta de Vélez", "Torre del Mar", "Benajarafe",
      "Chilches", "Iznate", "Macharaviaya", "Benagalbón", "Moclinejo", "El Borge",
      "Cútar", "Comares", "Benamargosa", "Benamocarra", "Almáchar", "El Palo",
      "Pedregalejo", "La Cala del Moral", "Totalán", "Olías", "Benalmádena Pueblo",
      "Arroyo de la Miel", "Torremuelle", "Carvajal", "Los Boliches", "Torreblanca",
      "La Campana", "Las Lagunas", "La Cala de Mijas", "Calahonda", "Riviera del Sol",
      "Cabopino", "Elviria", "Las Chapas", "San Pedro de Alcántara", "Nueva Andalucía",
      "Puerto Banús", "Guadalmina", "Benahavís", "Istán", "Ojén", "Coín",
      "Cártama", "Alhaurín el Grande", "Álora", "Pizarra", "Casarabonela",
      "Tolox", "Guaro", "Monda", "El Burgo", "Yunquera", "Alozaina",
    ],
  },
  {
    province: "Islas Baleares",
    region: "Islas Baleares",
    cities: [
      "Palma de Mallorca", "Calvià", "Manacor", "Llucmajor", "Inca", "Marratxí",
      "Alcúdia", "Pollença", "Sóller", "Felanitx", "Santanyí", "Son Servera",
      "Capdepera", "Artà", "Santa Margalida", "Campos", "Sa Pobla", "Binissalem",
      "Andratx", "Valldemossa", "Deià", "Bunyola", "Esporles", "Banyalbufar",
      "Estellencs", "Puigpunyent", "Santa Maria del Camí", "Consell", "Alaró",
      "Lloseta", "Selva", "Campanet", "Búger", "Muro", "Sineu", "Algaida",
      "Montuïri", "Porreres", "Petra", "Sant Joan", "Vilafranca de Bonany",
      "Ariany", "Maria de la Salut", "Lloret de Vistalegre", "Costitx",
      "Ibiza", "Santa Eulària des Riu", "Sant Antoni de Portmany", "Sant Josep de sa Talaia",
      "Sant Joan de Labritja", "Formentera", "Es Pujols", "La Savina",
      "Menorca", "Maó", "Ciutadella de Menorca", "Alaior", "Es Castell",
      "Sant Lluís", "Es Mercadal", "Ferreries", "Es Migjorn Gran", "Fornells",
      "Cala Galdana", "Son Bou", "Binibèquer", "Punta Prima", "Cala en Porter",
      "Porto Cristo", "Cala Millor", "Cala Ratjada", "Can Picafort", "Port de Pollença",
    ],
  },
  {
    province: "Granada",
    region: "Andalucía",
    cities: [
      "Granada", "Motril", "Almuñécar", "Salobreña", "La Herradura", "Castell de Ferro",
      "Calahonda", "Torrenueva Costa", "Carchuna", "Polopos", "Rubite", "Gualchos",
      "Lújar", "Órgiva", "Lanjarón", "Pampaneira", "Bubión", "Capileira",
      "Trevélez", "Pitres", "Pórtugos", "Busquístar", "Mecina Fondales", "Bérchules",
      "Cádiar", "Lobras", "Almegíjar", "Cástaras", "Juviles", "Válor",
      "Ugíjar", "Laroles", "Mairena", "Nechite", "Yegen", "Mecina Bombarón",
      "Albuñol", "Albondón", "Sorvilán", "Polopos", "La Rábita",
      "Santa Fe", "Armilla", "Maracena", "Atarfe", "Albolote", "Jun",
      "Peligros", "Pulianas", "Cúllar Vega", "Las Gabias", "Alhendín",
      "Otura", "La Malahá", "Ventas de Huelma", "Padul", "Dúrcal", "Lecrín",
      "El Valle", "Melegís", "Restábal", "Béznar", "Pinos del Valle",
      "Los Guájares", "Vélez de Benaudalla", "Los Tablones", "Jete", "Otívar",
      "Lentegí", "Itrabo", "Molvízar", "Lobres", "Salobreña",
    ],
  },
]

export const cities: City[] = raw.flatMap((group) =>
  group.cities.map((name) => ({
    name,
    province: group.province,
    region: group.region,
  })),
)

// Elimina duplicados de nombre (p. ej. Almendralejo aparece en dos provincias limítrofes)
const seen = new Set<string>()
export const uniqueCities: City[] = cities.filter((c) => {
  const key = slugify(c.name)
  if (seen.has(key)) return false
  seen.add(key)
  return true
})

export const citySlugs = uniqueCities.map((c) => slugify(c.name))

export function getCity(slug: string): City | undefined {
  return uniqueCities.find((c) => slugify(c.name) === slug)
}

export function citiesByProvince(): Record<string, City[]> {
  return uniqueCities.reduce<Record<string, City[]>>((acc, c) => {
    acc[c.province] = acc[c.province] || []
    acc[c.province].push(c)
    return acc
  }, {})
}

export const provinces = Array.from(new Set(uniqueCities.map((c) => c.province)))
export const regions = Array.from(new Set(uniqueCities.map((c) => c.region)))

export { slugify }
