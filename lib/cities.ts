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
      "Morata de Tajuña", "Villa del Prado", "Torres de la Alameda", "Camarma de Esteruelas",
      "Fuente el Saz de Jarama", "Ajalvir", "Cobeña", "Valdemorillo", "Colmenarejo",
      "Villanueva de Perales", "Quijorna", "El Álamo", "Batres", "Serranillos del Valle",
      "Cubas de la Sagra", "Casarrubuelos", "Torrejón de la Calzada", "Torrejón de Velasco",
      "Titulcia", "Ciempozuelos", "Belmonte de Tajo", "Villaconejos", "Fuentidueña de Tajo",
      "Estremera", "Perales de Tajuña", "Tielmes", "Carabaña", "Orusco de Tajuña",
      "Ambite", "Loeches", "Pozuelo del Rey", "Nuevo Baztán", "Villalbilla", "Anchuelo",
      "Corpa", "Santorcaz", "Los Santos de la Humosa", "El Molar", "Pedrezuela",
      "San Agustín del Guadalix", "Guadalix de la Sierra", "Miraflores de la Sierra",
      "Manzanares el Real", "Soto del Real", "Bustarviejo", "Venturada", "El Vellón",
      "Torrelaguna", "Talamanca de Jarama", "Valdetorres de Jarama", "Fuente el Saz",
      "Navacerrada", "Los Molinos", "Alpedrete", "Collado Mediano", "Becerril de la Sierra",
      "Moralzarzal", "El Boalo", "Hoyo de Manzanares", "Colmenar del Arroyo",
      "Robledo de Chavela", "Santa María de la Alameda", "Zarzalejo", "Valdemaqueda",
      "Navas del Rey", "Pelayos de la Presa", "San Martín de Valdeiglesias", "Cadalso de los Vidrios",
      "Cenicientos", "Rozas de Puerto Real", "Villamanta", "Aldea del Fresno", "Chapinería",
      "Navalagamella", "Fresnedillas de la Oliva", "Villamantilla",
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
      "Cobisa", "Burguillos de Toledo", "Layos", "Cabañas de Yepes", "Villaminaya",
      "Mocejón", "Villaseca de la Sagra", "Magán", "Yuncler", "Cabañas de la Sagra",
      "Villaluenga", "Carranque", "Palomeque", "Chozas de Canales", "Méntrida",
      "Val de Santo Domingo", "Novés", "Portillo de Toledo", "Rielves", "Barcience",
      "Torre de Esteban Hambrán", "Santa Cruz del Retamar", "Maqueda", "Escalonilla",
      "La Puebla de Almoradiel", "Miguel Esteban", "Camuñas", "Villafranca de los Caballeros",
      "Turleque", "Villa de Don Fadrique", "Tembleque", "Villanueva de Alcardete",
      "Puebla de Don Rodrigo", "Los Navalmorales", "Navahermosa", "San Pablo de los Montes",
      "Los Navalucillos", "Espinoso del Rey", "Retuerta del Bullaque", "Urda",
      "Villafranca", "Malpica de Tajo", "El Carpio de Tajo", "Torrico", "Oropesa",
      "Lagartera", "Calera y Chozas", "Alcaudete de la Jara", "Los Cerralbos", "Cazalegas",
      "Talavera la Nueva", "Velada", "Cervera de los Montes", "Buenaventura", "La Iglesuela",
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
      "Aldea del Rey", "Granátula de Calatrava", "Valenzuela de Calatrava", "Pozuelo de Calatrava",
      "Ballesteros de Calatrava", "Cañada de Calatrava", "Corral de Calatrava", "Los Pozuelos",
      "Poblete", "Alcolea de Calatrava", "Picón", "Porzuna", "Luciana", "Abenójar",
      "Cabezarados", "Villamayor de Calatrava", "Argamasilla de Calatrava", "Villanueva de San Carlos",
      "Cabezarrubias del Puerto", "Hinojosas de Calatrava", "Mestanza", "Solana del Pino",
      "Fuencaliente", "Brazatortas", "Puebla de Don Rodrigo", "Fernán Caballero",
      "Torralba", "Carrizosa", "Alhambra", "Ruidera", "Alcubillas", "Cózar",
      "Torre de Juan Abad", "Santa Cruz de los Cáñamos", "Villahermosa", "Fuenllana",
      "Montiel", "Terrinches", "Villamanrique", "Puebla del Príncipe", "Almedina",
      "Torrenueva", "Castellar de Santiago", "Almuradiel", "Viso del Marqués",
      "Santa Cruz de Mudela", "Villanueva de la Fuente", "Albaladejo",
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
      "Tarancón", "Huete", "Villalba de la Sierra", "Palomera", "Mariana", "Chillarón de Cuenca",
      "Arcas del Villar", "Fuentes", "Villar de Olalla", "Cardenete", "Enguídanos", "Villora",
      "Iniesta", "Ledaña", "Casasimarro", "El Peral", "El Herrumblar", "Villagarcía del Llano",
      "Motilla del Palancar", "Gabaldón", "Olmedilla de Alarcón", "Alarcón", "Valverde de Júcar",
      "Belmontejo", "Villaverde y Pasaconsol", "La Almarcha", "Villarejo de Fuentes",
      "Villares del Saz", "Zafra de Záncara", "Torrejoncillo del Rey", "Villar de Cañas",
      "Montalbo", "Uclés", "Saelices", "Almendros", "Rozalén del Monte", "Tresjuncos",
      "Osa de la Vega", "Villaescusa de Haro", "Los Hinojosos", "Fuentelespino de Haro",
      "El Cañavate", "Vara de Rey", "Pozoamargo", "Casas de Fernando Alonso", "Casas de Haro",
      "Casas de Guijarro", "Pozorrubielos de la Mancha", "Alberca de Záncara",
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
      "Quer", "Villanueva de la Torre", "Valdeaveruelo", "Galápagos", "Tórtola de Henares",
      "Málaga del Fresno", "Fontanar", "Humanes", "Mohernando", "Robledillo de Mohernando",
      "Espinosa de Henares", "Jadraque", "Hita", "Torre del Burgo", "Heras de Ayuso",
      "Fuentelahiguera de Albatages", "Mesones", "Casa de Uceda", "Valdenuño Fernández",
      "Cogolludo", "Membrillera", "Miralrío", "Bujalaro", "Matillas", "Baides",
      "Alcolea del Pinar", "Mandayona", "Algora", "Torremocha del Campo", "Cifuentes",
      "Brihuega", "Tendilla", "Fuentelencina", "Auñón", "Alhóndiga", "Budia",
      "Durón", "Chillarón del Rey", "Alocén", "Escamilla", "Peralveche", "Zorita de los Canes",
      "Almonacid de Zorita", "Illana", "Albalate de Zorita", "Yebra", "Mazuecos",
      "Driebes", "Fuentenovilla", "Loranca de Tajuña", "Aranzueque", "Armuña de Tajuña",
      "Valfermoso de Tajuña", "Lupiana", "Iriépal", "Taracena", "Usanos",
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
      "La Herrera", "Barrax", "La Roda", "Villalgordo del Júcar", "Fuensanta", "Montalvos",
      "Minaya", "Villar de Chinchilla", "Pozohondo", "Peñas de San Pedro", "Lezuza",
      "El Ballestero", "Ossa de Montiel", "Munera", "Villapalacios", "Bienservida",
      "Villaverde de Guadalimar", "Vianos", "Salobre", "Riópar", "Cotillas",
      "Molinicos", "Yeste", "Nerpio", "Letur", "Férez", "Socovos", "Liétor",
      "Aýna", "Bogarra", "Paterna del Madera", "Robledo", "Casas de Lázaro",
      "Alcadozo", "Higueruela", "Hoya-Gonzalo", "Corral-Rubio", "Bonete", "Pétrola",
      "Montealegre del Castillo", "Alpera", "Alatoz", "Carcelén", "Alborea", "Casas de Ves",
      "Villatoya", "Balsa de Ves", "Villamalea", "Cenizate", "Golosalvo", "Motilleja",
      "Valdeganga", "Jorquera", "Alcalá del Júcar", "Navas de Jorquera", "Mahora",
    ],
  },
  {
    province: "Ávila",
    region: "Castilla y León",
    cities: [
      "Ávila", "Arévalo", "Las Navas del Marqués", "Arenas de San Pedro", "El Tiemblo",
      "Candeleda", "Sotillo de la Adrada", "Cebreros", "El Barco de Ávila", "Burgohondo",
      "La Adrada", "Piedrahíta", "Madrigal de las Altas Torres", "Navaluenga", "Fontiveros",
      "Mombeltrán", "Pedro Bernardo", "Lanzahíta", "Ramacastañas", "Casavieja", "Mijares",
      "Gavilanes", "Cuevas del Valle", "Villarejo del Valle", "San Esteban del Valle",
      "Santa Cruz del Valle", "El Hornillo", "El Arenal", "Guisando", "Poyales del Hoyo",
      "El Barraco", "Navalperal de Pinares", "El Hoyo de Pinares", "Navas del Marqués",
      "Sotillo de la Adrada", "Higuera de las Dueñas", "Fresnedilla", "Navahondilla",
      "Solosancho", "Sotalbo", "Mengamuñoz", "Villatoro", "Muñana", "Muñogalindo",
      "Riofrío", "Padiernos", "La Colilla", "Cardeñosa", "Mingorría", "Peñalba de Ávila",
      "Hernansancho", "Gotarrendura", "Sanchidrián", "Adanero", "Crespos", "Mamblas",
      "San Pedro del Arroyo", "Cabezas del Villar", "Barco de Ávila", "Becedas", "Gilbuena",
      "La Horcajada", "Bohoyo", "Navalonguilla", "Nava del Barco", "Tornadizos de Ávila",
    ],
  },
  {
    province: "Segovia",
    region: "Castilla y León",
    cities: [
      "Segovia", "Cuéllar", "El Espinar", "San Ildefonso", "Cantalejo", "Nava de la Asunción",
      "Carbonero el Mayor", "Palazuelos de Eresma", "Villacastín", "Coca", "Sepúlveda",
      "Riaza", "Ayllón", "Fuentepelayo", "Turégano",
      "La Granja", "Valsaín", "Torrecaballeros", "La Lastrilla", "San Cristóbal de Segovia",
      "Trescasas", "Espirdo", "Bernuy de Porreros", "Valverde del Majano", "Zamarramala",
      "Hontanares de Eresma", "Abades", "Garcillán", "Los Huertos", "Añe", "Bercial",
      "Santa María la Real de Nieva", "Nava de la Asunción", "Bernardos", "Migueláñez",
      "Aldeanueva del Codonal", "Ochando", "Armuña", "Sangarcía", "Marazoleja",
      "Martín Muñoz de las Posadas", "Codorniz", "Mudrián", "Fuentemilanos", "Juarros de Voltoya",
      "Cantimpalos", "Escarabajosa de Cabezas", "Mozoncillo", "Aguilafuente", "Lastras de Cuéllar",
      "Sanchonuño", "Chañe", "Fuentepiñel", "Vallelado", "Fuente el Olmo de Íscar",
      "Navas de Oro", "Samboal", "Navalmanzano", "Zarzuela del Pinar", "Cantalejo",
      "Sebúlcor", "Fuentidueña", "Sacramenia", "Cuevas de Provanco", "Cozuelos de Fuentidueña",
      "Sepúlveda", "Boceguillas", "Grajera", "Riaguas de San Bartolomé", "Cerezo de Abajo",
    ],
  },
  {
    province: "Soria",
    region: "Castilla y León",
    cities: [
      "Soria", "Almazán", "El Burgo de Osma", "Ólvega", "Ágreda", "San Esteban de Gormaz",
      "Covaleda", "Duruelo de la Sierra", "Golmayo", "Berlanga de Duero", "Arcos de Jalón",
      "Vinuesa", "Salduero", "Molinos de Duero", "Abejar", "Cabrejas del Pinar", "Navaleno",
      "San Leonardo de Yagüe", "Casarejos", "Espeja de San Marcelino", "Quintanas de Gormaz",
      "Langa de Duero", "San Esteban de Gormaz", "Recuerda", "Alcubilla de Avellaneda",
      "Almazul", "Deza", "Cihuela", "Serón de Nágima", "Gómara", "Tejado", "Almenar de Soria",
      "Los Rábanos", "Garray", "Renieblas", "Fuentecantos", "Ólvega", "Cueva de Ágreda",
      "Noviercas", "Fuentes de Magaña", "San Pedro Manrique", "Yanguas", "Villar del Río",
      "Almarza", "Sotillo del Rincón", "El Royo", "Rebollar", "Vizmanos", "Medinaceli",
      "Santa María de Huerta", "Arcos de Jalón", "Monteagudo de las Vicarías", "Morón de Almazán",
      "Coscurita", "Barca", "Velamazán", "Fuentelmonge", "Momblona", "Adradas",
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
      "Renedo de Esgueva", "Santovenia de Pisuerga", "Fuensaldaña", "Mucientes", "Villalba de los Alcores",
      "Aldeamayor de San Martín", "Viana de Cega", "Puente Duero", "Geria", "Ciguñuela",
      "Wamba", "Villán de Tordesillas", "Torrelobatón", "San Cebrián de Mazote", "Villabrágima",
      "Villalón de Campos", "Mayorga", "Villafrechós", "Villagarcía de Campos", "Villardefrades",
      "Pollos", "Castronuño", "Alaejos", "Siete Iglesias de Trabancos", "Fresno el Viejo",
      "Rueda", "La Seca", "Serrada", "Matapozuelos", "Pozaldez", "Ventosa de la Cuesta",
      "Íscar", "Pedrajas de San Esteban", "Megeces", "Cogeces de Íscar", "Alcazarén",
      "Bocos de Duero", "Quintanilla de Onésimo", "Sardón de Duero", "Traspinedo", "Olivares de Duero",
      "Pesquera de Duero", "Curiel de Duero", "Roturas", "Canalejas de Peñafiel", "Fompedraza",
      "Bahabón", "Campaspero", "Bocigas", "Villaverde de Medina", "Rubí de Bracamonte",
    ],
  },
  {
    province: "Salamanca",
    region: "Castilla y León",
    cities: [
      "Salamanca", "Béjar", "Ciudad Rodrigo", "Santa Marta de Tormes", "Guijuelo",
      "Villamayor", "Carbajosa de la Sagrada", "Peñaranda de Bracamonte", "Alba de Tormes",
      "Villares de la Reina", "Vitigudino", "Ledesma", "Cantalpino", "Lumbrales", "Tamames",
      "Cabrerizos", "Aldeatejada", "Doñinos de Salamanca", "Villamayor", "Castellanos de Moriscos",
      "Moriscos", "Monterrubio de Armuña", "La Vellés", "Pedrosillo el Ralo", "Calvarrasa de Abajo",
      "Calvarrasa de Arriba", "Terradillos", "Carbajosa de la Sagrada", "Miranda de Azán",
      "Arapiles", "Machacón", "Aldearrubia", "Babilafuente", "Villoruela", "Huerta",
      "Villoria", "Cantalapiedra", "Tarazona de Guareña", "Cantaracillo", "Macotera",
      "Peñaranda de Bracamonte", "Villar de Gallimazo", "Ventosa del Río Almar", "Alba de Tormes",
      "Coca de Alba", "Garcihernández", "Encinas de Abajo", "Pelabravo", "Los Santos",
      "La Fuente de San Esteban", "San Muñoz", "Matilla de los Caños del Río", "Buenamadre",
      "Villavieja de Yeltes", "Yecla de Yeltes", "Aldeadávila de la Ribera", "Mieza",
      "Hinojosa de Duero", "San Felices de los Gallegos", "Fuenteguinaldo", "Robleda",
      "El Bodón", "Sancti-Spíritus", "Fuentes de Oñoro", "Aldea del Obispo", "Gallegos de Argañán",
      "La Alberca", "Mogarraz", "Sotoserrano", "Miranda del Castañar", "Candelario",
      "Puerto de Béjar", "La Calzada de Béjar", "Montemayor del Río", "Valdelacasa", "El Cerro",
    ],
  },
  {
    province: "Palencia",
    region: "Castilla y León",
    cities: [
      "Palencia", "Aguilar de Campoo", "Guardo", "Venta de Baños", "Villamuriel de Cerrato",
      "Dueñas", "Carrión de los Condes", "Saldaña", "Herrera de Pisuerga", "Paredes de Nava",
      "Cervera de Pisuerga", "Baltanás", "Villada", "Frómista",
      "Grijota", "Villalobón", "Husillos", "Monzón de Campos", "Amusco", "Támara de Campos",
      "Astudillo", "Torquemada", "Villamediana", "Magaz de Pisuerga", "Hontoria de Cerrato",
      "Villamuriel de Cerrato", "Reinoso de Cerrato", "Tariego de Cerrato", "Cevico de la Torre",
      "Cevico Navero", "Vertavillo", "Población de Cerrato", "Villaviudas", "Cordovilla la Real",
      "Palenzuela", "Quintana del Puente", "Villahán", "Villodrigo", "Espinosa de Cerrato",
      "Becerril de Campos", "Paredes de Nava", "Fuentes de Nava", "Mazariegos", "Cisneros",
      "Boada de Campos", "Autilla del Pino", "Villaumbrales", "Pedraza de Campos", "Ampudia",
      "Torremormojón", "Meneses de Campos", "Frechilla", "Villalcázar de Sirga", "Osorno la Mayor",
      "Támara", "Lantadilla", "Melgar de Yuso", "Itero de la Vega", "Boadilla del Camino",
      "Alar del Rey", "Herrera de Pisuerga", "Villaprovedo", "Salinas de Pisuerga", "Barruelo de Santullán",
      "Guardo", "Velilla del Río Carrión", "Villalba de Guardo", "Mantinos", "Santibáñez de la Peña",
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
      "Malpartida de Plasencia", "Casas del Castañar", "Cabezuela del Valle", "Jerte", "Tornavacas",
      "Navaconcejo", "Piornal", "Barrado", "Garganta la Olla", "Cuacos de Yuste", "Jarandilla de la Vera",
      "Villanueva de la Vera", "Madrigal de la Vera", "Aldeanueva de la Vera", "Guijo de Santa Bárbara",
      "Casatejada", "Saucedilla", "Toril", "Serrejón", "Romangordo", "Almaraz", "Belvís de Monroy",
      "Millanes", "Valdehúncar", "Peraleda de la Mata", "Bohonal de Ibor", "Mesas de Ibor",
      "Berrocalejo", "Valdecañas de Tajo", "El Gordo", "Alía", "Castañar de Ibor",
      "Navalvillar de Ibor", "Robledollano", "Cañamero", "Berzocana", "Deleitosa", "Aldeacentenera",
      "Torrecillas de la Tiesa", "Jaraicejo", "Casas de Millán", "Cañaveral", "Portezuelo",
      "Garrovillas de Alconétar", "Hinojal", "Santiago del Campo", "Talaván", "Monroy",
      "Torreorgaz", "Torrequemada", "Sierra de Fuentes", "Aldea del Cano", "Casas de Don Antonio",
      "Aliseda", "Brozas", "Navas del Madroño", "Mata de Alcántara", "Alcántara", "Ceclavín",
      "Acehúche", "Zarza la Mayor", "Piedras Albas", "Membrío", "Salorino", "Herreruela",
      "Montánchez", "Alcuéscar", "Arroyomolinos", "Zarza de Montánchez", "Valdefuentes", "Torremocha",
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
      "Talavera la Real", "Lobón", "La Garrovilla", "Torremayor", "Esparragalejo", "Calamonte",
      "Arroyo de San Serván", "La Zarza", "Alange", "Torremejía", "Palomas", "Oliva de Mérida",
      "Almendralejo", "Solana de los Barros", "Corte de Peleas", "Nogales", "La Albuera",
      "Santa Marta", "Salvatierra de los Barros", "Feria", "La Parra", "Alconera", "Puebla de Sancho Pérez",
      "Medina de las Torres", "Valencia del Ventoso", "Burguillos del Cerro", "Valverde de Burguillos",
      "Atalaya", "Segura de León", "Fuentes de León", "Cabeza la Vaca", "Bodonal de la Sierra",
      "Higuera la Real", "Bienvenida", "Usagre", "Villagarcía de la Torre", "Casas de Reina",
      "Reina", "Trasierra", "Berlanga", "Valverde de Llerena", "Ahillones", "Azuaga",
      "Granja de Torrehermosa", "Malcocinado", "Campillo de Llerena", "Higuera de Llerena",
      "Retamal de Llerena", "Hornachos", "Puebla del Prior", "Ribera del Fresno", "Villalba de los Barros",
      "Aceuchal", "Villafranca de los Barros", "Los Santos de Maimona", "Zafra", "Fuente del Maestre",
      "Villagonzalo", "Guareña", "Manchita", "Valdetorres", "Cristina", "Rena", "Villar de Rena",
      "Don Álvaro", "San Pedro de Mérida", "Trujillanos", "Mirandilla", "El Carrascalejo",
      "Aljucén", "Carmonita", "Cordobilla de Lácara", "La Nava de Santiago", "Puebla de Obando",
      "La Roca de la Sierra", "Villar del Rey", "Sagrajas", "Alburquerque", "La Codosera",
      "San Vicente de Alcántara", "Valencia de Mombuey", "Oliva de la Frontera", "Higuera de Vargas",
      "Zahínos", "Barcarrota", "Almendral", "Torre de Miguel Sesmero", "Nogales",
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
