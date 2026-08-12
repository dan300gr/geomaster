import type { Country } from "@/types/game";

const countryRecords = [
  { id: "us", name: "Estados Unidos", iso2: "US", capital: "Washington, D. C.", geographicLocation: "América del Norte", majorCities: ["Nueva York", "Los Ángeles", "Chicago", "Houston"] },
  { id: "ca", name: "Canadá", iso2: "CA", capital: "Ottawa", geographicLocation: "América del Norte", majorCities: ["Toronto", "Montreal", "Vancouver", "Calgary"] },
  { id: "cr", name: "Costa Rica", iso2: "CR", capital: "San José", geographicLocation: "América Central", majorCities: ["San José", "Alajuela", "Cartago", "Heredia"] },
  { id: "sv", name: "El Salvador", iso2: "SV", capital: "San Salvador", geographicLocation: "América Central", majorCities: ["San Salvador", "Santa Ana", "San Miguel", "Soyapango"] },
  { id: "gt", name: "Guatemala", iso2: "GT", capital: "Ciudad de Guatemala", geographicLocation: "América Central", majorCities: ["Ciudad de Guatemala", "Quetzaltenango", "Escuintla", "Antigua Guatemala"] },
  { id: "hn", name: "Honduras", iso2: "HN", capital: "Tegucigalpa", geographicLocation: "América Central", majorCities: ["Tegucigalpa", "San Pedro Sula", "La Ceiba", "Choloma"] },
  { id: "ni", name: "Nicaragua", iso2: "NI", capital: "Managua", geographicLocation: "América Central", majorCities: ["Managua", "León", "Masaya", "Granada"] },
  { id: "cl", name: "Chile", iso2: "CL", capital: "Santiago", geographicLocation: "América del Sur", majorCities: ["Santiago", "Valparaíso", "Concepción", "Antofagasta"] },
  { id: "co", name: "Colombia", iso2: "CO", capital: "Bogotá", geographicLocation: "América del Sur", majorCities: ["Bogotá", "Medellín", "Cali", "Barranquilla"] },
  { id: "uy", name: "Uruguay", iso2: "UY", capital: "Montevideo", geographicLocation: "América del Sur", majorCities: ["Montevideo", "Salto", "Ciudad de la Costa", "Paysandú"] },
  { id: "pe", name: "Perú", iso2: "PE", capital: "Lima", geographicLocation: "América del Sur", majorCities: ["Lima", "Arequipa", "Trujillo", "Cusco"] },
  { id: "pa", name: "Panamá", iso2: "PA", capital: "Ciudad de Panamá", geographicLocation: "América Central", majorCities: ["Ciudad de Panamá", "Colón", "David", "La Chorrera"] },
  { id: "il", name: "Israel", iso2: "IL", capital: "Jerusalén", geographicLocation: "Asia occidental", majorCities: ["Jerusalén", "Tel Aviv", "Haifa", "Rishon LeZion"] },
  { id: "jp", name: "Japón", iso2: "JP", capital: "Tokio", geographicLocation: "Asia oriental", majorCities: ["Tokio", "Yokohama", "Osaka", "Nagoya"] },
  { id: "gb", name: "Reino Unido", iso2: "GB", capital: "Londres", geographicLocation: "Europa occidental", majorCities: ["Londres", "Birmingham", "Manchester", "Glasgow"] },
  { id: "au", name: "Australia", iso2: "AU", capital: "Canberra", geographicLocation: "Oceanía", majorCities: ["Sídney", "Melbourne", "Brisbane", "Perth"] },
  { id: "bn", name: "Brunéi", iso2: "BN", capital: "Bandar Seri Begawan", geographicLocation: "Asia sudoriental", majorCities: ["Bandar Seri Begawan", "Kuala Belait", "Seria"] },
  { id: "my", name: "Malasia", iso2: "MY", capital: "Kuala Lumpur", geographicLocation: "Asia sudoriental", majorCities: ["Kuala Lumpur", "George Town", "Johor Bahru", "Ipoh"] },
  { id: "nz", name: "Nueva Zelanda", iso2: "NZ", capital: "Wellington", geographicLocation: "Oceanía", majorCities: ["Auckland", "Wellington", "Christchurch", "Hamilton"] },
  { id: "sg", name: "Singapur", iso2: "SG", capital: "Singapur", geographicLocation: "Asia sudoriental", majorCities: ["Singapur"] },
  { id: "vn", name: "Vietnam", iso2: "VN", capital: "Hanói", geographicLocation: "Asia sudoriental", majorCities: ["Hanói", "Ciudad Ho Chi Minh", "Da Nang", "Hai Phong"] },
  { id: "is", name: "Islandia", iso2: "IS", capital: "Reikiavik", geographicLocation: "Europa septentrional", majorCities: ["Reikiavik", "Kópavogur", "Hafnarfjörður", "Akureyri"] },
  { id: "li", name: "Liechtenstein", iso2: "LI", capital: "Vaduz", geographicLocation: "Europa central", majorCities: ["Vaduz", "Schaan", "Triesen", "Balzers"] },
  { id: "no", name: "Noruega", iso2: "NO", capital: "Oslo", geographicLocation: "Europa septentrional", majorCities: ["Oslo", "Bergen", "Trondheim", "Stavanger"] },
  { id: "ch", name: "Suiza", iso2: "CH", capital: "Berna", geographicLocation: "Europa central", majorCities: ["Zúrich", "Ginebra", "Basilea", "Lausana"] },
  { id: "at", name: "Austria", iso2: "AT", capital: "Viena", geographicLocation: "Europa central", majorCities: ["Viena", "Graz", "Linz", "Salzburgo"] },
  { id: "be", name: "Bélgica", iso2: "BE", capital: "Bruselas", geographicLocation: "Europa occidental", majorCities: ["Bruselas", "Amberes", "Gante", "Lieja"] },
  { id: "bg", name: "Bulgaria", iso2: "BG", capital: "Sofía", geographicLocation: "Europa oriental", majorCities: ["Sofía", "Plovdiv", "Varna", "Burgas"] },
  { id: "hr", name: "Croacia", iso2: "HR", capital: "Zagreb", geographicLocation: "Europa sudoriental", majorCities: ["Zagreb", "Split", "Rijeka", "Osijek"] },
  { id: "cy", name: "Chipre", iso2: "CY", capital: "Nicosia", geographicLocation: "Mediterráneo oriental", majorCities: ["Nicosia", "Limassol", "Lárnaca", "Pafos"] },
  { id: "cz", name: "República Checa", iso2: "CZ", capital: "Praga", geographicLocation: "Europa central", majorCities: ["Praga", "Brno", "Ostrava", "Plzeň"] },
  { id: "dk", name: "Dinamarca", iso2: "DK", capital: "Copenhague", geographicLocation: "Europa septentrional", majorCities: ["Copenhague", "Aarhus", "Odense", "Aalborg"] },
  { id: "ee", name: "Estonia", iso2: "EE", capital: "Tallin", geographicLocation: "Europa septentrional", majorCities: ["Tallin", "Tartu", "Narva", "Pärnu"] },
  { id: "fi", name: "Finlandia", iso2: "FI", capital: "Helsinki", geographicLocation: "Europa septentrional", majorCities: ["Helsinki", "Espoo", "Tampere", "Vantaa"] },
  { id: "fr", name: "Francia", iso2: "FR", capital: "París", geographicLocation: "Europa occidental", majorCities: ["París", "Marsella", "Lyon", "Toulouse"] },
  { id: "de", name: "Alemania", iso2: "DE", capital: "Berlín", geographicLocation: "Europa central", majorCities: ["Berlín", "Hamburgo", "Múnich", "Fráncfort"] },
  { id: "gr", name: "Grecia", iso2: "GR", capital: "Atenas", geographicLocation: "Europa meridional", majorCities: ["Atenas", "Tesalónica", "Patras", "Heraclión"] },
  { id: "hu", name: "Hungría", iso2: "HU", capital: "Budapest", geographicLocation: "Europa central", majorCities: ["Budapest", "Debrecen", "Szeged", "Miskolc"] },
  { id: "ie", name: "Irlanda", iso2: "IE", capital: "Dublín", geographicLocation: "Europa occidental", majorCities: ["Dublín", "Cork", "Limerick", "Galway"] },
  { id: "it", name: "Italia", iso2: "IT", capital: "Roma", geographicLocation: "Europa meridional", majorCities: ["Roma", "Milán", "Nápoles", "Turín"] },
  { id: "lv", name: "Letonia", iso2: "LV", capital: "Riga", geographicLocation: "Europa septentrional", majorCities: ["Riga", "Daugavpils", "Liepāja", "Jelgava"] },
  { id: "lt", name: "Lituania", iso2: "LT", capital: "Vilna", geographicLocation: "Europa septentrional", majorCities: ["Vilna", "Kaunas", "Klaipėda", "Šiauliai"] },
  { id: "lu", name: "Luxemburgo", iso2: "LU", capital: "Luxemburgo", geographicLocation: "Europa occidental", majorCities: ["Luxemburgo", "Esch-sur-Alzette", "Differdange"] },
  { id: "mt", name: "Malta", iso2: "MT", capital: "La Valeta", geographicLocation: "Mediterráneo", majorCities: ["La Valeta", "Birkirkara", "Mosta", "Qormi"] },
  { id: "nl", name: "Países Bajos", iso2: "NL", capital: "Ámsterdam", geographicLocation: "Europa occidental", majorCities: ["Ámsterdam", "Róterdam", "La Haya", "Utrecht"] },
  { id: "pl", name: "Polonia", iso2: "PL", capital: "Varsovia", geographicLocation: "Europa central", majorCities: ["Varsovia", "Cracovia", "Wrocław", "Poznań"] },
  { id: "pt", name: "Portugal", iso2: "PT", capital: "Lisboa", geographicLocation: "Europa suroccidental", majorCities: ["Lisboa", "Oporto", "Braga", "Coimbra"] },
  { id: "ro", name: "Rumania", iso2: "RO", capital: "Bucarest", geographicLocation: "Europa oriental", majorCities: ["Bucarest", "Cluj-Napoca", "Timișoara", "Iași"] },
  { id: "sk", name: "Eslovaquia", iso2: "SK", capital: "Bratislava", geographicLocation: "Europa central", majorCities: ["Bratislava", "Košice", "Prešov", "Žilina"] },
  { id: "si", name: "Eslovenia", iso2: "SI", capital: "Liubliana", geographicLocation: "Europa central", majorCities: ["Liubliana", "Maribor", "Kranj", "Celje"] },
  { id: "es", name: "España", iso2: "ES", capital: "Madrid", geographicLocation: "Europa suroccidental", majorCities: ["Madrid", "Barcelona", "Valencia", "Sevilla"] },
  { id: "se", name: "Suecia", iso2: "SE", capital: "Estocolmo", geographicLocation: "Europa septentrional", majorCities: ["Estocolmo", "Gotemburgo", "Malmö", "Uppsala"] },
] satisfies Country[];

export const ACTIVE_COUNTRY_IDS = countryRecords.map((country) => country.id);

export const countries = countryRecords.filter((country) => ACTIVE_COUNTRY_IDS.includes(country.id));

export function validateCountries(records: Country[]): true {
  const ids = new Set<string>();
  const isoCodes = new Set<string>();
  const serialized = new Set<string>();

  for (const country of records) {
    if (!country.id.trim() || ids.has(country.id)) throw new Error(`ID de país inválido o duplicado: ${country.id}`);
    if (!/^[A-Z]{2}$/.test(country.iso2) || isoCodes.has(country.iso2)) throw new Error(`ISO inválido o duplicado: ${country.iso2}`);
    if (!country.name.trim() || !country.capital.trim() || !country.geographicLocation.trim()) throw new Error(`Datos incompletos: ${country.id}`);
    if (country.majorCities.length === 0 || country.majorCities.some((city) => !city.trim())) throw new Error(`Ciudades inválidas: ${country.id}`);

    const signature = JSON.stringify(country);
    if (serialized.has(signature)) throw new Error(`Registro duplicado: ${country.id}`);

    ids.add(country.id);
    isoCodes.add(country.iso2);
    serialized.add(signature);
  }

  return true;
}

validateCountries(countries);

export const countryById = new Map(countries.map((country) => [country.id, country]));
