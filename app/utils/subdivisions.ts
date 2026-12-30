export const SUBDIVISIONS: Record<string, string[]> = {
    buenos_aires: (
        "Adolfo Alsina (Buenos Aires)|Adolfo Gonzales Chaves|Alberti|Almirante Brown (Buenos Aires)|" +
        "Arrecifes|Avellaneda (Buenos Aires)|Ayacucho (Buenos Aires)|Azul|Bahía Blanca|Balcarce|" +
        "Baradero|Benito Juárez|Berazategui|Berisso|Bolívar|Bragado|" +
        "Brandsen|Campana|Cañuelas|Capitán Sarmiento|Carlos Casares|" +
        "Carlos Tejedor|Carmen de Areco|Castelli|Chacabuco (Buenos Aires)|Chascomús|Chivilcoy|" +
        "Colón (Buenos Aires)|Coronel de Marina Leonardo Rosales|Coronel Dorrego|" +
        "Coronel Pringles (Buenos Aires)|Coronel Suárez|Daireaux|Dolores|Ensenada|" +
        "Escobar|Esteban Echeverría|Exaltación de la Cruz|Ezeiza|" +
        "Florencio Varela|Florentino Ameghino (Buenos Aires)|General Alvarado|General Alvear (Buenos Aires)|General Arenales|" +
        "General Belgrano (Buenos Aires)|General Guido|General Juan Madariaga|" +
        "General La Madrid|General Las Heras|General Lavalle|General Paz (Buenos Aires)|" +
        "General Pinto|General Pueyrredón|General Rodríguez|General San Martín (Buenos Aires)|" +
        "General Viamonte|General Villegas|Guaminí|Hipólito Yrigoyen|" +
        "Hurlingham|Ituzaingó (Buenos Aires)|José C. Paz|Junín (Buenos Aires)|La Costa|La Matanza|" +
        "La Plata|Lanús|Laprida|Las Flores|Leandro N. Alem (Buenos Aires)|Lezama|Lincoln|" +
        "Lobería|Lobos|Lomas de Zamora|Luján|Magdalena|Maipú (Buenos Aires)|" +
        "Malvinas Argentinas|Mar Chiquita|Marcos Paz|Mercedes (Buenos Aires)|Merlo|" +
        "Monte|Monte Hermoso|Moreno (Buenos Aires)|Morón|Navarro|Necochea|Nueve de Julio (Buenos Aires)|Olavarría|" +
        "Patagones|Pehuajó|Pellegrini (Buenos Aires)|Pergamino|Pila|Pilar|Pinamar|" +
        "Presidente Perón|Puan|Punta Indio|Quilmes|Ramallo|Rauch|" +
        "Rivadavia (Buenos Aires)|Rojas|Roque Pérez|Saavedra (Buenos Aires)|Saladillo|Salliqueló|" +
        "Salto|San Andrés de Giles|San Antonio de Areco|San Cayetano|" +
        "San Fernando (Buenos Aires)|San Isidro|San Miguel (Buenos Aires)|San Nicolás (Buenos Aires)|San Pedro (Buenos Aires)|" +
        "San Vicente|Suipacha|Tandil|Tapalqué|Tigre|Tordillo|Tornquist|" +
        "Trenque Lauquen|Tres Arroyos|Tres de Febrero|Tres Lomas|Veinticinco de Mayo (Buenos Aires)|" +
        "Vicente López|Villa Gesell|Villarino|Zárate"
    ).split("|"),

    caba: (
        "Agronomía|Almagro|Balvanera|Barracas|Belgrano (CABA)|Boedo|Caballito|" +
        "Chacarita|Coghlan|Colegiales|Constitución (CABA)|Flores|Floresta|" +
        "La Boca|La Paternal|Liniers|Mataderos|Monte Castro|Montserrat|" +
        "Nueva Pompeya|Núñez|Palermo|Parque Avellaneda|" +
        "Parque Chacabuco|Parque Chas|Puerto Madero|Recoleta|Retiro|" +
        "Saavedra (CABA)|San Cristóbal (CABA)|San Nicolás (CABA)|San Telmo|Vélez Sarsfield|" +
        "Versalles|Villa Crespo|Villa del Parque|Villa Devoto|" +
        "Villa General Mitre|Villa Lugano|Villa Luro|Villa Ortúzar|" +
        "Villa Pueyrredón|Villa Real|Villa Riachuelo|Villa Santa Rita|" +
        "Villa Soldati|Villa Urquiza"
    ).split("|").filter((name, index, list) => list.indexOf(name) === index),

    catamarca: (
        "Ambato|Ancasti|Andalgalá|Antofagasta de la Sierra|Belén|Capayán|" +
        "Capital (Catamarca)|El Alto|Fray Mamerto Esquiú|La Paz (Catamarca)|Paclín|Pomán|" +
        "Santa María (Catamarca)|Santa Rosa (Catamarca)|Tinogasta|Valle Viejo"
    ).split("|"),

    chaco: (
        "Almirante Brown (Chaco)|Bermejo (Chaco)|Chacabuco (Chaco)|Comandante Fernández|Doce de Octubre|" +
        "Dos de Abril|Fray Justo Santa María de Oro|General Belgrano (Chaco)|" +
        "General Donovan|General Güemes (Chaco)|Independencia (Chaco)|Libertad|Libertador General San Martín (Chaco)|" +
        "Maipú (Chaco)|Mayor Luis Jorge Fontana|Nueve de Julio (Chaco)|O'Higgins|Presidencia de la Plaza|" +
        "Primero de Mayo|Quitilipi|San Fernando (Chaco)|San Lorenzo (Chaco)|Sargento Cabral|" +
        "Tapenagá|Veinticinco de Mayo (Chaco)"
    ).split("|"),

    chubut: (
        "Biedma|Cushamen|Escalante|Florentino Ameghino (Chubut)|Futaleufú|Gaiman|" +
        "Gastre|Languiñeo|Mártires|Paso de Indios|Rawson (Chubut)|Río Senguer|" +
        "Sarmiento (Chubut)|Tehuelches|Telsen"
    ).split("|"),

    cordoba: (
        "Calamuchita|Capital (Córdoba)|Colón (Córdoba)|Cruz del Eje|General Roca (Córdoba)|General San Martín (Córdoba)|" +
        "Ischilín|Juárez Celman|Marcos Juárez|Minas (Córdoba)|Pocho|Presidente Roque Sáenz Peña|" +
        "Punilla|Río Cuarto|Río Primero|Río Seco|Río Segundo|San Alberto|" +
        "San Javier (Córdoba)|San Justo (Córdoba)|Santa María (Córdoba)|Sobremonte|Tercero Arriba|" +
        "Totoral|Tulumba|Unión"
    ).split("|"),

    corrientes: (
        "Bella Vista|Berón de Astrada|Capital (Corrientes)|Concepción (Corrientes)|Curuzú Cuatiá|" +
        "Empedrado|Esquina|General Alvear (Corrientes)|General Paz (Corrientes)|Goya|Itatí|Ituzaingó (Corrientes)|" +
        "Lavalle (Corrientes)|Mburucuyá|Mercedes (Corrientes)|Monte Caseros|Paso de los Libres|" +
        "Saladas|San Cosme|San Luis del Palmar|San Martín (Corrientes)|San Miguel (Corrientes)|" +
        "San Roque|Santo Tomé|Sauce"
    ).split("|"),

    entre_rios: (
        "Colón (Entre Ríos)|Concordia|Diamante|Federación|Federal|Feliciano|Gualeguay|" +
        "Gualeguaychú|Islas del Ibicuy|La Paz (Entre Ríos)|Nogoyá|Paraná|San Salvador|" +
        "Tala|Uruguay|Victoria|Villaguay"
    ).split("|"),

    formosa: (
        "Bermejo (Formosa)|Formosa|Laishí|Matacos|Patiño|Pilagás|Pilcomayo|Pirané|Ramón Lista"
    ).split("|"),

    jujuy: (
        "Cochinoca|Dr. Manuel Belgrano|El Carmen|Humahuaca|Ledesma|Palpalá|" +
        "Rinconada|San Antonio (Jujuy)|San Pedro (Jujuy)|Santa Bárbara|Santa Catalina|Susques|" +
        "Tilcara|Tumbaya|Valle Grande|Yavi"
    ).split("|"),

    la_pampa: (
        "Atreucó|Caleu Caleu|Capital (La Pampa)|Catriló|Chalileo|Chapaleufú|Chical Co|Conhelo|Curacó|" +
        "Guatraché|Hucal|Lihuel Calel|Limay Mahuida|Loventué|Maracó|Puelén|" +
        "Quemú Quemú|Rancul|Realicó|Toay|Trenel|Utracán"
    ).split("|"),

    la_rioja: (
        "Arauco|Capital (La Rioja)|Castro Barros|Chamical|Chilecito|Famatina|" +
        "General Ángel Vicente Peñaloza|General Belgrano (La Rioja)|General Felipe Varela|General Juan Facundo Quiroga|" +
        "General Lamadrid|General Ortiz de Ocampo|General San Martín (La Rioja)|Independencia (La Rioja)|Rosario Vera Peñaloza|" +
        "San Blas de los Sauces|Sanagasta|Vinchina"
    ).split("|"),

    mendoza: (
        "Capital (Mendoza)|General Alvear (Mendoza)|Godoy Cruz|Guaymallén|Junín (Mendoza)|La Paz (Mendoza)|Las Heras|" +
        "Lavalle (Mendoza)|Luján de Cuyo|Maipú (Mendoza)|Malargüe|Rivadavia (Mendoza)|San Carlos (Mendoza)|San Martín (Mendoza)|" +
        "San Rafael|Santa Rosa (Mendoza)|Tunuyán|Tupungato"
    ).split("|"),

    misiones: (
        "Apóstoles|Cainguás|Candelaria|Capital (Misiones)|Concepción (Misiones)|Eldorado|" +
        "General Manuel Belgrano|Guaraní|Iguazú|Leandro N. Alem (Misiones)|Libertador General San Martín (Misiones)|" +
        "Montecarlo|Oberá|San Ignacio|San Javier (Misiones)|San Pedro (Misiones)|Veinticinco de Mayo (Misiones)"
    ).split("|"),

    neuquen: (
        "Aluminé|Añelo|Catán Lil|Chos Malal|Collón Curá|Confluencia|Huiliches|" +
        "Lácar|Loncopué|Los Lagos|Minas (Neuquén)|Ñorquín|Pehuenches|Picún Leufú|Picunches|Zapala"
    ).split("|"),

    rio_negro: (
        "Adolfo Alsina (Río Negro)|Avellaneda (Río Negro)|Bariloche|Conesa|El Cuy|" +
        "General Roca (Río Negro)|Nueve de Julio (Río Negro)|Ñorquincó|Pichi Mahuida|Pilcaniyeu|San Antonio (Río Negro)|Valcheta|Veinticinco de Mayo (Río Negro)"
    ).split("|"),

    salta: (
        "Anta|Cachi|Cafayate|Capital (Salta)|Cerrillos|Chicoana|General Güemes (Salta)|" +
        "General José de San Martín|Guachipas|Iruya|La Caldera|La Candelaria|" +
        "La Poma|La Viña|Los Andes|Metán|Molinos|Orán|Rivadavia (Salta)|" +
        "Rosario de la Frontera|Rosario de Lerma|San Carlos (Salta)|Santa Victoria"
    ).split("|"),

    san_juan: (
        "Albardón|Angaco|Calingasta|Capital (San Juan)|Caucete|Chimbas|" +
        "Iglesia|Jáchal|Nueve de Julio (San Juan)|Pocito|Rawson (San Juan)|Rivadavia (San Juan)|San Martín (San Juan)|Santa Lucía|Sarmiento (San Juan)|" +
        "Ullum|Valle Fértil|Veinticinco de Mayo (San Juan)|Zonda"
    ).split("|"),

    san_luis: (
        "Ayacucho (San Luis)|Belgrano (San Luis)|Chacabuco (San Luis)|Coronel Pringles (San Luis)|General Pedernera|" +
        "Gobernador Dupuy|Juan Martín de Pueyrredón|Junín (San Luis)|Libertador General San Martín (San Luis)"
    ).split("|"),

    santa_cruz: (
        "Corpen Aike|Deseado|Güer Aike|Lago Argentino|Lago Buenos Aires|Magallanes|Río Chico (Santa Cruz)"
    ).split("|"),

    santa_fe: (
        "Belgrano (Santa Fe)|Caseros|Castellanos|Constitución (Santa Fe)|Garay|General López|" +
        "General Obligado|Iriondo|La Capital (Santa Fe)|Las Colonias|Nueve de Julio (Santa Fe)|Rosario|San Cristóbal (Santa Fe)|" +
        "San Javier (Santa Fe)|San Jerónimo|San Justo (Santa Fe)|San Lorenzo (Santa Fe)|San Martín (Santa Fe)|Vera"
    ).split("|"),

    santiago_del_estero: (
        "Aguirre|Alberdi|Atamisqui|Avellaneda (Santiago del Estero)|Banda|Belgrano (Santiago del Estero)|Capital (Santiago del Estero)|" +
        "Choya|Copo|Figueroa|General Taboada|Guasayán|Jiménez|Juan Felipe Ibarra|" +
        "Loreto|Mitre|Moreno (Santiago del Estero)|Ojo de Agua|Pellegrini (Santiago del Estero)|Quebrachos|Río Hondo|Rivadavia (Santiago del Estero)|" +
        "Robles|Salavina|San Martín (Santiago del Estero)|Sarmiento (Santiago del Estero)|Silípica"
    ).split("|"),

    tierra_del_fuego: (
        "Antártida Argentina|Islas del Atlántico Sur|Río Grande|Tolhuin|Ushuaia"
    ).split("|"),

    tucuman: (
        "Burruyacú|Capital (Tucumán)|Chicligasta|Cruz Alta|Famaillá|Graneros|Juan Bautista Alberdi|" +
        "La Cocha|Leales|Lules|Monteros|Río Chico (Tucumán)|Simoca|Tafí del Valle|Tafí Viejo|" +
        "Trancas|Yerba Buena"
    ).split("|"),
};