import { slugify } from "./site"

export type City = {
  name: string
  province: string
  region: string
}

// Municipios del centro peninsular de España: Comunidad de Madrid,
// Castilla-La Mancha, sur de Castilla y León y Extremadura.
// Combinados con los tratamientos generan el conjunto de páginas del sitio.
const raw: { province: string; region: string; cities: string[] }[] = [
  {
    province: "Madrid",
    region: "Comunidad de Madrid",
    cities: [
      "Madrid", "Móstoles", "Alcalá de Henares", "Fuenlabrada", "Leganés", "Getafe",
      "Alcorcón", "Torrejón de Ardoz", "Parla", "Alcobendas", "Las Rozas de Madrid",
      "San Sebastián de los Reyes", "Pozuelo de Alarcón", "Coslada", "Rivas-Vaciamadrid",
      "Valdemoro", "Majadahonda", "Collado Villalba", "Aranjuez", "Arganda del Rey",
      "Boadilla del Monte", "Pinto", "Colmenar Viejo", "Tres Cantos", "San Fernando de Henares",
      "Galapagar", "Villaviciosa de Odón", "Mejorada del Campo", "Torrelodones", "Ciempozuelos",
      "Navalcarnero", "Villanueva de la Cañada", "Arroyomolinos", "San Martín de la Vega",
      "Algete", "Paracuellos de Jarama", "Villanueva del Pardillo", "Humanes de Madrid",
      "El Escorial", "San Lorenzo de El Escorial", "Meco", "Griñón", "Sevilla la Nueva",
      "Guadarrama", "Villarejo de Salvanés", "Daganzo de Arriba", "Cercedilla", "Chinchón",
      "Morata de Tajuña", "Villa del Prado",
    ],
  },
  {
    province: "Toledo",
    region: "Castilla-La Mancha",
    cities: [
      "Toledo", "Talavera de la Reina", "Illescas", "Seseña", "Torrijos", "Yuncos",
      "Villaluenga de la Sagra", "Ocaña", "Consuegra", "Sonseca", "Bargas", "Mora",
      "Quintanar de la Orden", "Madridejos", "Fuensalida", "Yepes", "Villacañas",
      "La Puebla de Montalbán", "Corral de Almaguer", "Cebolla", "Camarena", "Numancia de la Sagra",
      "Recas", "Cabañas de la Sagra", "Los Yébenes", "Escalona", "Menasalbas", "Nambroca",
      "Almorox", "Santa Cruz de la Zarza", "Belvís de la Jara", "Añover de Tajo", "Pantoja",
      "El Toboso", "Ugena", "Casarrubios del Monte", "Argés", "Olías del Rey", "Gálvez",
    ],
  },
  {
    province: "Ciudad Real",
    region: "Castilla-La Mancha",
    cities: [
      "Ciudad Real", "Puertollano", "Tomelloso", "Alcázar de San Juan", "Valdepeñas",
      "Manzanares", "Daimiel", "La Solana", "Miguelturra", "Campo de Criptana",
      "Villarrubia de los Ojos", "Bolaños de Calatrava", "Almadén", "Socuéllamos",
      "Argamasilla de Alba", "Herencia", "Villanueva de los Infantes", "Malagón",
      "Almagro", "Pedro Muñoz", "La Roda", "Membrilla", "Moral de Calatrava",
      "Torralba de Calatrava", "Piedrabuena", "Almodóvar del Campo", "Villarrubia",
      "Carrión de Calatrava", "Calzada de Calatrava", "Fuente el Fresno",
    ],
  },
  {
    province: "Cuenca",
    region: "Castilla-La Mancha",
    cities: [
      "Cuenca", "Tarancón", "Motilla del Palancar", "San Clemente", "Las Pedroñeras",
      "Quintanar del Rey", "Iniesta", "Mota del Cuervo", "Villamayor de Santiago",
      "Casas de los Pinos", "Horcajo de Santiago", "Belmonte", "Sisante", "Villanueva de la Jara",
      "El Provencio", "Honrubia", "Cañete", "Priego", "Landete", "Minglanilla",
    ],
  },
  {
    province: "Guadalajara",
    region: "Castilla-La Mancha",
    cities: [
      "Guadalajara", "Azuqueca de Henares", "Alovera", "Cabanillas del Campo",
      "El Casar", "Marchamalo", "Villanueva de la Torre", "Yebes", "Sigüenza",
      "Molina de Aragón", "Torija", "Chiloeches", "Horche", "Pioz", "Fontanar",
      "Uceda", "Trillo", "Yunquera de Henares", "Pastrana", "Sacedón",
    ],
  },
  {
    province: "Albacete",
    region: "Castilla-La Mancha",
    cities: [
      "Albacete", "Hellín", "Villarrobledo", "Almansa", "La Roda", "Caudete",
      "Tobarra", "La Gineta", "Tarazona de la Mancha", "Madrigueras", "Chinchilla de Monte-Aragón",
      "Casas-Ibáñez", "Munera", "Balazote", "Elche de la Sierra", "Ontur",
      "Fuente-Álamo", "Pozo Cañada", "El Bonillo", "Alcaraz",
    ],
  },
  {
    province: "Ávila",
    region: "Castilla y León",
    cities: [
      "Ávila", "Arévalo", "Las Navas del Marqués", "Arenas de San Pedro", "El Tiemblo",
      "Candeleda", "Sotillo de la Adrada", "Cebreros", "El Barco de Ávila", "Burgohondo",
      "La Adrada", "Piedrahíta", "Madrigal de las Altas Torres", "Navaluenga", "Fontiveros",
    ],
  },
  {
    province: "Segovia",
    region: "Castilla y León",
    cities: [
      "Segovia", "Cuéllar", "El Espinar", "San Ildefonso", "Cantalejo", "Nava de la Asunción",
      "Carbonero el Mayor", "Palazuelos de Eresma", "Villacastín", "Coca", "Sepúlveda",
      "Riaza", "Ayllón", "Fuentepelayo", "Turégano",
    ],
  },
  {
    province: "Soria",
    region: "Castilla y León",
    cities: [
      "Soria", "Almazán", "El Burgo de Osma", "Ólvega", "Ágreda", "San Esteban de Gormaz",
      "Covaleda", "Duruelo de la Sierra", "Golmayo", "Berlanga de Duero", "Arcos de Jalón",
    ],
  },
  {
    province: "Valladolid",
    region: "Castilla y León",
    cities: [
      "Valladolid", "Medina del Campo", "Laguna de Duero", "Arroyo de la Encomienda",
      "Tordesillas", "Íscar", "Medina de Rioseco", "Peñafiel", "Tudela de Duero",
      "Cigales", "Simancas", "Zaratán", "La Cistérniga", "Boecillo", "Cabezón de Pisuerga",
      "Nava del Rey", "Olmedo", "Mojados", "Portillo", "Villanubla",
    ],
  },
  {
    province: "Salamanca",
    region: "Castilla y León",
    cities: [
      "Salamanca", "Béjar", "Ciudad Rodrigo", "Santa Marta de Tormes", "Guijuelo",
      "Villamayor", "Carbajosa de la Sagrada", "Peñaranda de Bracamonte", "Alba de Tormes",
      "Villares de la Reina", "Vitigudino", "Ledesma", "Cantalpino", "Lumbrales", "Tamames",
    ],
  },
  {
    province: "Palencia",
    region: "Castilla y León",
    cities: [
      "Palencia", "Aguilar de Campoo", "Guardo", "Venta de Baños", "Villamuriel de Cerrato",
      "Dueñas", "Carrión de los Condes", "Saldaña", "Herrera de Pisuerga", "Paredes de Nava",
      "Cervera de Pisuerga", "Baltanás", "Villada", "Frómista",
    ],
  },
  {
    province: "Cáceres",
    region: "Extremadura",
    cities: [
      "Cáceres", "Plasencia", "Navalmoral de la Mata", "Miajadas", "Trujillo", "Coria",
      "Moraleja", "Jaraíz de la Vera", "Montehermoso", "Arroyo de la Luz", "Malpartida de Cáceres",
      "Valencia de Alcántara", "Casar de Cáceres", "Hervás", "Talayuela", "Almendralejo",
      "Losar de la Vera", "Guadalupe", "Logrosán", "Torrejoncillo",
    ],
  },
  {
    province: "Badajoz",
    region: "Extremadura",
    cities: [
      "Badajoz", "Mérida", "Don Benito", "Almendralejo", "Villanueva de la Serena",
      "Zafra", "Montijo", "Villafranca de los Barros", "Olivenza", "Jerez de los Caballeros",
      "Azuaga", "Los Santos de Maimona", "Fuente del Maestre", "Castuera", "Puebla de la Calzada",
      "Talarrubias", "Almendral", "Guareña", "Aceuchal", "Fregenal de la Sierra",
      "Llerena", "Herrera del Duque", "Cabeza del Buey", "Quintana de la Serena",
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
