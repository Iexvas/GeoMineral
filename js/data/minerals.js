/**
 * CodeMine — Base de Datos Canónica Universitaria de Mineralogía y Petrografía
 * Compendio académico (253 fichas con propiedades ópticas, de campo y visor 3D)
 * Fuentes: Nesse (2012), Klein & Dutrow (Dana 2007), Deer-Howie-Zussman (1992), Handbook of Mineralogy (MSA)
 */

const MINERALS_DATA = [
  {
    "id": "cuarzo",
    "name": "Cuarzo",
    "englishName": "Quartz",
    "aliases": [
      "cuarzo ahumado",
      "cristal de roca",
      "citrine",
      "cuarzo hialino",
      "amatista",
      "citrino",
      "rock crystal",
      "prasiolita",
      "quartz",
      "smoky quartz",
      "amethyst",
      "cuarzo lechoso"
    ],
    "formula": "SiO₂",
    "group": "Tectosilicatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "2.65",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 7, fractura concoidea vítrea, ausencia de clivaje.",
      "occurrencesEcuador": "Granitos de la Cordillera Real, riolitas/dacitas volcánicas andinas, vetas de Portovelo."
    },
    "opticalProps": {
      "pplColor": "Incoloro, límpido y transparente",
      "pleochroism": "Nulo",
      "relief": "Bajo positivo (n = 1.544 - 1.553)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Gris a blanco pajizo)",
      "extinction": "Recta / ondulante",
      "twinning": "Maclas de Dauphiné/Brasil",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "tridimita",
    "name": "Tridimita",
    "englishName": "Tridymite",
    "aliases": [
      "tridymite",
      "tridymita"
    ],
    "formula": "SiO₂",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico / Hexagonal",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Poco clara",
      "fracture": "Concoidea",
      "density": "2.26",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo de alta T en cavidades de rocas volcánicas, cristales tabulares.",
      "occurrencesEcuador": "Vesículas de lavas andesíticas del Cotopaxi y Guagua Pichincha."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n ~ 1.47)",
      "birefringence": 0.004,
      "birefringenceOrder": "1.er orden muy bajo (Gris oscuro a negro)",
      "extinction": "Paralela",
      "twinning": "Maclas en sectores triangulares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "cristobalita",
    "name": "Cristobalita",
    "englishName": "Cristobalite",
    "aliases": [
      "cristobalite"
    ],
    "formula": "SiO₂",
    "group": "Tectosilicatos",
    "crystalSystem": "Tetragonal / Isométrico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Ausente",
      "fracture": "Concoidea",
      "density": "2.32",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Esferulitas blancas lechosas en cavidades de lavas félsicas.",
      "occurrencesEcuador": "Domos dacíticos de la Cordillera Occidental y tobas de Pululahua."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n ~ 1.484)",
      "birefringence": 0.003,
      "birefringenceOrder": "1.er orden muy bajo (Gris plomo)",
      "extinction": "Ondulante / sectorial",
      "twinning": "Estructura esferulítica fibroso-radial",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "calcedonia",
    "name": "Calcedonia (Ágata / Jaspe)",
    "englishName": "Chalcedony",
    "aliases": [
      "chalcedony",
      "onix",
      "agate",
      "chert",
      "flint",
      "cornalina",
      "jasper",
      "pedernal",
      "onyx",
      "agata",
      "carnelian",
      "jaspe"
    ],
    "formula": "SiO₂",
    "group": "Tectosilicatos",
    "crystalSystem": "Trigonal (Criptocristalino)",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Céreo a vítreo",
      "cleavage": "Ausente",
      "fracture": "Concoidea",
      "density": "2.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Hábito botroidal, bandeamiento concéntrico (ágata), nódulos microcristalinos.",
      "occurrencesEcuador": "Vetas hidrotermales en Azuay (San Bartolomé) y geodas en basaltos."
    },
    "opticalProps": {
      "pplColor": "Incoloro a parduzco claro",
      "pleochroism": "Nulo",
      "relief": "Bajo positivo (n = 1.530 - 1.540)",
      "birefringence": 0.006,
      "birefringenceOrder": "1.er orden bajo (Gris a blanco)",
      "extinction": "Ondulante radial",
      "twinning": "Agregados fibroso-radiales",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "opalo",
    "name": "Ópalo",
    "englishName": "Opal",
    "aliases": [
      "opal",
      "opalo de fuego",
      "opalo",
      "hyalite",
      "opalo noble",
      "hialita",
      "wood opal",
      "fire opal",
      "precious opal"
    ],
    "formula": "SiO₂ · nH₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Amorfo",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Ausente",
      "fracture": "Concoidea",
      "density": "2.10",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Brillo vítreo/resinoso, juego de colores, isótropo al microscopio.",
      "occurrencesEcuador": "Sinter silíceo en campos geotérmicos de Chachimbiro y Tufiño."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo límpido",
      "pleochroism": "Nulo",
      "relief": "Bajo a medio negativo (n = 1.435 - 1.455)",
      "birefringence": 0.0,
      "birefringenceOrder": "Completamente isótropo (Negro en XPL)",
      "extinction": "Isótropo permanente 360°",
      "twinning": "Ausente (amorfo)",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "ortosa",
    "name": "Ortosa (Ortoclasa)",
    "englishName": "Orthoclase",
    "aliases": [
      "feldespato potasico",
      "orthoclase",
      "potassium feldspar",
      "ortoclasa",
      "k-feldspar"
    ],
    "formula": "KAlSi₃O₈",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto en dos direcciones a 90°",
      "fracture": "Irregular",
      "density": "2.56",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rosado salmón a blanco, dureza 6, clivaje ortogonal a 90°.",
      "occurrencesEcuador": "Batolito de Zamora, Batolito de Abitagua y pegmatitas de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro (frecuentemente turbio por alteración)",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.518 - 1.526)",
      "birefringence": 0.007,
      "birefringenceOrder": "1.er orden (Gris de primer orden a blanco)",
      "extinction": "Oblicua (5° - 12°)",
      "twinning": "Macla simple de Carlsbad",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "microclina",
    "name": "Microclina",
    "englishName": "Microcline",
    "aliases": [
      "k-feldspar",
      "microcline",
      "amazonita",
      "amazonite"
    ],
    "formula": "KAlSi₃O₈",
    "group": "Tectosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a ~89.5°",
      "fracture": "Irregular",
      "density": "2.56",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color blanco, rosado o verde amazonita, macla en tartán al microscopio.",
      "occurrencesEcuador": "Pegmatitas y gneises del Complejo Metamórfico El Oro."
    },
    "opticalProps": {
      "pplColor": "Incoloro con turbidez sericítica",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.514 - 1.529)",
      "birefringence": 0.007,
      "birefringenceOrder": "1.er orden (Gris claro a blanco)",
      "extinction": "Oblicua (15°)",
      "twinning": "Macla en enrejado o tartán cruzado (Albita + Periclina)",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "sanidina",
    "name": "Sanidina",
    "englishName": "Sanidine",
    "aliases": [
      "sanidine"
    ],
    "formula": "KAlSi₃O₈",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo cristalino",
      "cleavage": "Perfecto a 90°",
      "fracture": "Concoidea",
      "density": "2.52",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Fenocristales tabulares límpidos vítreos en rocas volcánicas, 2V muy pequeño.",
      "occurrencesEcuador": "Domos riolíticos y dacíticos del Ilaló, Pululahua y Quilotoa."
    },
    "opticalProps": {
      "pplColor": "Incoloro y perfectamente transparente",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.518 - 1.525)",
      "birefringence": 0.006,
      "birefringenceOrder": "1.er orden (Gris oscuro a gris claro)",
      "extinction": "Oblicua baja (0° - 5°)",
      "twinning": "Macla simple de Carlsbad",
      "opticalSign": "Biaxial (-) con 2V pequeño (0° - 12°)"
    }
  },
  {
    "id": "adularia",
    "name": "Adularia",
    "englishName": "Adularia",
    "aliases": [
      "piedra de luna",
      "adularia",
      "moonstone",
      "valencianita"
    ],
    "formula": "KAlSi₃O₈",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto {001} y {010}",
      "fracture": "Concoidea",
      "density": "2.56",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Hábito rómbico pseudoortorrómbico en vetas epitermales de baja temperatura.",
      "occurrencesEcuador": "Guía metalogénica en yacimientos epitermales: Fruta del Norte y Portovelo."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo",
      "birefringence": 0.007,
      "birefringenceOrder": "1.er orden (Gris claro)",
      "extinction": "Oblicua",
      "twinning": "Maclas en sectores romboidales",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "albita",
    "name": "Albita",
    "englishName": "Albite",
    "aliases": [
      "cleavelandita",
      "albite",
      "plagioclasa sodica",
      "cleavelandite"
    ],
    "formula": "NaAlSi₃O₈ (An₀-An₁₀)",
    "group": "Tectosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a ~86°",
      "fracture": "Irregular",
      "density": "2.62",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color blanco nieve, maclas polisintéticas laminares paralelas.",
      "occurrencesEcuador": "Esquistos verdes de la Cordillera Real y alteración sódica hidrotermal."
    },
    "opticalProps": {
      "pplColor": "Incoloro y limpio",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.527 - 1.538)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden (Gris pajizo a blanco)",
      "extinction": "Oblicua (12° - 19°)",
      "twinning": "Macla polisintética de Albita",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "oligoclasa",
    "name": "Oligoclasa",
    "englishName": "Oligoclase",
    "aliases": [
      "oligoclase",
      "sunstone",
      "piedra de sol"
    ],
    "formula": "(Na,Ca)Al(Si,Al)₃O₈ (An₁₀-An₃₀)",
    "group": "Tectosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 86°",
      "fracture": "Irregular",
      "density": "2.65",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Plagioclasa común en granodioritas y dacitas.",
      "occurrencesEcuador": "Granodioritas y tonalitas del Batolito de Tangula y Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo (n ≈ bálsamo)",
      "birefringence": 0.008,
      "birefringenceOrder": "1.er orden (Gris)",
      "extinction": "Oblicua (0° - 12°)",
      "twinning": "Polisintética fina de Albita",
      "opticalSign": "Biaxial (-/+)"
    }
  },
  {
    "id": "andesina",
    "name": "Andesina",
    "englishName": "Andesine",
    "aliases": [
      "andesine"
    ],
    "formula": "(Na,Ca)Al(Si,Al)₃O₈ (An₃₀-An₅₀)",
    "group": "Tectosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto en {001} y {010}",
      "fracture": "Irregular",
      "density": "2.68",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Nombrada por los Andes; mineral esencial de las andesitas ecuatorianas.",
      "occurrencesEcuador": "Fenocristal dominante en lavas andesíticas de Pichincha, Cotopaxi, Tungurahua."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo positivo (n = 1.543 - 1.562)",
      "birefringence": 0.007,
      "birefringenceOrder": "1.er orden (Gris claro a blanco)",
      "extinction": "Oblicua (13° - 27°)",
      "twinning": "Macla polisintética de Albita y zonación oscilatoria",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "labradorita",
    "name": "Labradorita",
    "englishName": "Labradorite",
    "aliases": [
      "labradorite",
      "spectrolite",
      "espectrolita"
    ],
    "formula": "(Ca,Na)Al(Si,Al)₃O₈ (An₅₀-An₇₀)",
    "group": "Tectosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto {001} y {010}",
      "fracture": "Irregular",
      "density": "2.70",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color gris oscuro con iridiscencia labradorescente azul-verdosa.",
      "occurrencesEcuador": "Gabros y basaltos oceánicos de la Formación Piñón (Costa ecuatoriana)."
    },
    "opticalProps": {
      "pplColor": "Incoloro a grisáceo",
      "pleochroism": "Nulo",
      "relief": "Bajo positivo (n = 1.559 - 1.568)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Gris brillante a blanco)",
      "extinction": "Oblicua alta (28° - 39°)",
      "twinning": "Polisintética Albita-Carlsbad y Periclina",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "bytownita",
    "name": "Bytownita",
    "englishName": "Bytownite",
    "aliases": [
      "bytownite"
    ],
    "formula": "(Ca,Na)Al(Si,Al)₃O₈ (An₇₀-An₉₀)",
    "group": "Tectosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto",
      "fracture": "Irregular",
      "density": "2.73",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Plagioclasa cálcica en rocas máficas y acumulados básicos.",
      "occurrencesEcuador": "Basaltos y gabros máficos de la Cordillera Occidental."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.567 - 1.577)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Blanco amarillento)",
      "extinction": "Oblicua (39° - 50°)",
      "twinning": "Polisintética de Albita ancha",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "anortita",
    "name": "Anortita",
    "englishName": "Anorthite",
    "aliases": [
      "plagioclasa calcica",
      "anorthite"
    ],
    "formula": "CaAl₂Si₂O₈ (An₉₀-An₁₀₀)",
    "group": "Tectosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 85°50'",
      "fracture": "Irregular",
      "density": "2.76",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Término extremo cálcico de plagioclasas, descompone en HCl.",
      "occurrencesEcuador": "Skarns cálcicos y acumulados ultramáficos de la Unidad San Juan."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.575 - 1.588)",
      "birefringence": 0.012,
      "birefringenceOrder": "1.er orden alto (Amarillo pajizo)",
      "extinction": "Oblicua (> 50°)",
      "twinning": "Polisintética de Albita y Periclina",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "nefelina",
    "name": "Nefelina",
    "englishName": "Nepheline",
    "aliases": [
      "nepheline",
      "eleolita"
    ],
    "formula": "Na₃K(Al₄Si₄O₁₆)",
    "group": "Tectosilicatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Graso a vítreo",
      "cleavage": "Pobre",
      "fracture": "Subconcoidea",
      "density": "2.60",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Feldespatoide subsaturado, brillo graso distintivo, gelifica en HCl.",
      "occurrencesEcuador": "Sienitas nefelínicas de las estribaciones orientales de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro con posible alteración",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.526 - 1.542)",
      "birefringence": 0.004,
      "birefringenceOrder": "1.er orden muy bajo (Gris oscuro)",
      "extinction": "Recta",
      "twinning": "Raras",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "leucita",
    "name": "Leucita",
    "englishName": "Leucite",
    "aliases": [
      "leucite"
    ],
    "formula": "KAlSi₂O₆",
    "group": "Tectosilicatos",
    "crystalSystem": "Tetragonal / Isométrico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo a mate",
      "cleavage": "Muy imperfecto",
      "fracture": "Concoidea",
      "density": "2.47",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales trapezoédricos blancos en rocas volcánicas ultrapotásicas.",
      "occurrencesEcuador": "Lavas alcalinas subsaturadas raras de la Cuenca Oriente."
    },
    "opticalProps": {
      "pplColor": "Incoloro con inclusiones concéntricas",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.508 - 1.511)",
      "birefringence": 0.001,
      "birefringenceOrder": "Casi isótropo (Gris muy oscuro)",
      "extinction": "Ondulante",
      "twinning": "Maclas laminares múltiples complejas",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "sodalita",
    "name": "Sodalita",
    "englishName": "Sodalite",
    "aliases": [
      "sodalite"
    ],
    "formula": "Na₈(Al₆Si₆O₂₄)Cl₂",
    "group": "Tectosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo a graso",
      "cleavage": "Pobre {110}",
      "fracture": "Concoidea",
      "density": "2.29",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul rey intenso a marino, fluorescencia naranja bajo UV.",
      "occurrencesEcuador": "Pegmatitas alcalinas y sienitas de grano grueso."
    },
    "opticalProps": {
      "pplColor": "Incoloro a azul pálido",
      "pleochroism": "Nulo",
      "relief": "Medio negativo (n = 1.483 - 1.487)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo (Negro en XPL)",
      "extinction": "Isótropo 360°",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "lazurita",
    "name": "Lazurita",
    "englishName": "Lazurite",
    "aliases": [
      "lapis lazuli",
      "lazurite",
      "lapislazuli"
    ],
    "formula": "(Na,Ca)₈(AlSiO₄)₆(SO₄,S,Cl)₂",
    "group": "Tectosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 5.5",
      "streak": "Azul claro",
      "luster": "Vítreo a mate",
      "cleavage": "Imperfecto",
      "fracture": "Irregular",
      "density": "2.40",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul ultramar profundo, raya azul claro, asociada con pirita.",
      "occurrencesEcuador": "Mármoles y skarns de contacto metasomático."
    },
    "opticalProps": {
      "pplColor": "Azul intenso a turquesa",
      "pleochroism": "Nulo",
      "relief": "Medio negativo (n = 1.50 - 1.52)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo (Negro en XPL)",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "cancrinita",
    "name": "Cancrinita",
    "englishName": "Cancrinite",
    "aliases": [
      "cancrinite"
    ],
    "formula": "Na₆Ca₂(AlSiO₄)₆(CO₃)₂",
    "group": "Tectosilicatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto {1010}",
      "fracture": "Irregular",
      "density": "2.45",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Feldespatoide con carbonato en su estructura, efervece en ácido caliente.",
      "occurrencesEcuador": "Sienitas alcalinas y producto de alteración de nefelina."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden brillante (Azul, amarillo, rojo)",
      "extinction": "Recta",
      "twinning": "Raras",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "analcima",
    "name": "Analcima",
    "englishName": "Analcime",
    "aliases": [
      "analcime",
      "analcita"
    ],
    "formula": "NaAlSi₂O₆ · H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Muy imperfecto",
      "fracture": "Subconcoidea",
      "density": "2.26",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales trapezoédricos blancos en vesículas de basaltos.",
      "occurrencesEcuador": "Basaltos oceánicos de la Formación Piñón (Cordillera Chongón-Colonche)."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido",
      "pleochroism": "Nulo",
      "relief": "Medio negativo (n = 1.486 - 1.489)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo",
      "extinction": "Isótropo en XPL",
      "twinning": "Maclas en sectores anómalos",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "natrolita",
    "name": "Natrolita",
    "englishName": "Natrolite",
    "aliases": [
      "natrolite"
    ],
    "formula": "Na₂Al₂Si₃O₁₀ · 2H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto en {110}",
      "fracture": "Astillosa",
      "density": "2.25",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agregados aciculares y radiados blancos en cavidades volcánicas.",
      "occurrencesEcuador": "Vesículas hidrotermales en basaltos de la Formación Macuchi."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.477 - 1.490)",
      "birefringence": 0.013,
      "birefringenceOrder": "1.er orden brillante (Amarillo pajizo a blanco)",
      "extinction": "Recta",
      "twinning": "Raras",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "estilbita",
    "name": "Estilbita",
    "englishName": "Stilbite",
    "aliases": [
      "stilbite-ca",
      "stilbite"
    ],
    "formula": "NaCa₄(Al₉Si₂₇O₇₂) · 28H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Perlado a vítreo",
      "cleavage": "Perfecto en {010}",
      "fracture": "Irregular",
      "density": "2.16",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agregados en forma de gavilla o haz de trigo con brillo nacarado.",
      "occurrencesEcuador": "Lavas almohadilladas de la Unidad San Lorenzo y basaltos de Manabí."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.492 - 1.508)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Gris a blanco)",
      "extinction": "Oblicua (5°)",
      "twinning": "Maclas cruciformes",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "heulandita",
    "name": "Heulandita",
    "englishName": "Heulandite",
    "aliases": [
      "heulandite-ca",
      "heulandite"
    ],
    "formula": "(Ca,Na)₂₋₃Al₃(Al,Si)₂Si₁₃O₃₆ · 12H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Perlado marcado",
      "cleavage": "Perfecto en {010}",
      "fracture": "Subconcoidea",
      "density": "2.20",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales en forma de ataúd ('coffin-shaped') con clivaje nacarado.",
      "occurrencesEcuador": "Alteración zeolítica en rocas volcánicas submarinas del arco Macuchi."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.496 - 1.505)",
      "birefringence": 0.007,
      "birefringenceOrder": "1.er orden bajo (Gris plomo)",
      "extinction": "Oblicua baja (0° - 15°)",
      "twinning": "Raras",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "chabazita",
    "name": "Chabazita",
    "englishName": "Chabazite",
    "aliases": [
      "chabazite",
      "chabazite-ca"
    ],
    "formula": "(Ca,Na₂,K₂)[Al₂Si₄O₁₂] · 6H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0 - 5.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno romboédrico {1011}",
      "fracture": "Irregular",
      "density": "2.08",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales pseudo-cúbicos romboédricos transparentes en cavidades de basaltos.",
      "occurrencesEcuador": "Cavidades en basaltos amigdaloides de la Cordillera Chongón-Colonche."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.47 - 1.49)",
      "birefringence": 0.003,
      "birefringenceOrder": "1.er orden muy bajo (Gris oscuro)",
      "extinction": "Ondulante / sectorial",
      "twinning": "Maclas de penetración",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "clinoptilolita",
    "name": "Clinoptilolita",
    "englishName": "Clinoptilolite",
    "aliases": [
      "clinoptilolite-ca",
      "clinoptilolite",
      "zeolita clinoptilolita",
      "clinoptilolite-na"
    ],
    "formula": "(Na,K,Ca)₂₋₃Al₃(Al,Si)₂Si₁₃O₃₆ · 12H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto {010}",
      "fracture": "Irregular",
      "density": "2.15",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Zeolita de alta sílice ampliamente utilizada en filtración e intercambio catiónico.",
      "occurrencesEcuador": "Tobas zeolíticas alteradas de la Formación Cayo (Costa ecuatoriana)."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.478)",
      "birefringence": 0.006,
      "birefringenceOrder": "1.er orden (Gris plomo)",
      "extinction": "Oblicua baja",
      "twinning": "Lamelas finas",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "mordenita",
    "name": "Mordenita",
    "englishName": "Mordenite",
    "aliases": [
      "ptilolita",
      "mordenite"
    ],
    "formula": "(Ca,Na₂,K₂)Al₂Si₁₀O₂₄ · 7H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0 - 5.0",
      "streak": "Blanca",
      "luster": "Sedoso a vítreo",
      "cleavage": "Perfecto {010}",
      "fracture": "Fibrosa",
      "density": "2.12",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Zeolita fibroso-algodonosa en cavidades de rocas volcánicas ácidas.",
      "occurrencesEcuador": "Depósitos zeolíticos de la Península de Santa Elena y Guayas."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.475)",
      "birefringence": 0.005,
      "birefringenceOrder": "1.er orden bajo",
      "extinction": "Recta paralela a las fibras",
      "twinning": "Fibras delgadas",
      "opticalSign": "Biaxial (+/-)"
    }
  },
  {
    "id": "escolecita",
    "name": "Escolecita",
    "englishName": "Scolecite",
    "aliases": [
      "scolecite"
    ],
    "formula": "CaAl₂Si₃O₁₀ · 3H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto {110}",
      "fracture": "Astillosa",
      "density": "2.27",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agregados aciculares radiados que se retuercen al soplete ('scolex' = gusano).",
      "occurrencesEcuador": "Geodas y amígdalas en basaltos oceánicos."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.51 - 1.52)",
      "birefringence": 0.008,
      "birefringenceOrder": "1.er orden",
      "extinction": "Oblicua (15° - 18°)",
      "twinning": "Maclas de contacto",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "laumontita",
    "name": "Laumontita",
    "englishName": "Laumontite",
    "aliases": [
      "leonhardita",
      "laumontite"
    ],
    "formula": "CaAl₂Si₄O₁₂ · 4H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto {010} y {110}",
      "fracture": "Irregular",
      "density": "2.25",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Zeolita blanca que se deshidrata rápidamente al aire volviéndose yesosa y quebradiza.",
      "occurrencesEcuador": "Facies zeolita en rocas volcanosedimentarias de la Formación Macuchi."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.50 - 1.52)",
      "birefringence": 0.012,
      "birefringenceOrder": "1.er orden (Blanco amarillento)",
      "extinction": "Oblicua (20° - 40°)",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "petalita",
    "name": "Petalita",
    "englishName": "Petalite",
    "aliases": [
      "castorita",
      "petalite"
    ],
    "formula": "LiAlSi₄O₁₀",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Subconcoidea",
      "density": "2.42",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena importante de litio, aspecto similar al feldespato con clivaje nacarado perfecto.",
      "occurrencesEcuador": "Pegmatitas graníticas ricas en litio y cesio."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.50 - 1.51)",
      "birefringence": 0.014,
      "birefringenceOrder": "1.er orden (Blanco pajizo)",
      "extinction": "Oblicua (2° - 8°)",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "pollucita",
    "name": "Pollucita",
    "englishName": "Pollucite",
    "aliases": [
      "pollucite"
    ],
    "formula": "(Cs,Na)₂Al₂Si₄O₁₂ · 2H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "2.90",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Principal mena de cesio, cristales masivos incoloros a blancos semejantes al cuarzo.",
      "occurrencesEcuador": "Pegmatitas pegmatíticas zonadas altamente evolucionadas de tipo LCT."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.52)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "harmotoma",
    "name": "Harmotoma",
    "englishName": "Harmotome",
    "aliases": [
      "harmotome"
    ],
    "formula": "Ba₂(Na,K)[Al₅Si₁₁O₃₂] · 12H₂O",
    "group": "Tectosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 4.5,
      "mohsRange": "4.0 - 4.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno {010}",
      "fracture": "Irregular",
      "density": "2.46",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Zeolita de bario, típica macla cruciforme en cruz doble en cavidades volcánicas.",
      "occurrencesEcuador": "Vesículas en basaltos y vetas hidrotermales de barita."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.50)",
      "birefringence": 0.008,
      "birefringenceOrder": "1.er orden",
      "extinction": "Oblicua",
      "twinning": "Maclas cruciformes de penetración",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "moscovita",
    "name": "Moscovita",
    "englishName": "Muscovite",
    "aliases": [
      "isinglass",
      "mica blanca",
      "muscovite",
      "white mica",
      "sericite",
      "sericita"
    ],
    "formula": "KAl₂(AlSi₃O₁₀)(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Nacarado a vítreo",
      "cleavage": "Perfecto basal {001} (hojuelas elásticas)",
      "fracture": "Micácea",
      "density": "2.82",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Láminas transparentes flexibles elásticas, brillo nacarado plateado.",
      "occurrencesEcuador": "Micaesquistos y gneises de la Cordillera Real (Unidad Monte Olivo, Chigüinda)."
    },
    "opticalProps": {
      "pplColor": "Incoloro y límpido",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.587 - 1.615)",
      "birefringence": 0.04,
      "birefringenceOrder": "3.er orden brillante (Colores vivos de alto orden)",
      "extinction": "Paralela a las trazas de clivaje (0° - 2°)",
      "twinning": "Macla de la Mica (rara vez visible)",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "biotita",
    "name": "Biotita",
    "englishName": "Biotite",
    "aliases": [
      "mica negra",
      "lepidomelana",
      "black mica",
      "biotite"
    ],
    "formula": "K(Mg,Fe)₃(AlSi₃O₁₀)(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Gris a parda",
      "luster": "Vítreo a submetálico",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Micácea",
      "density": "3.00",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Láminas flexibles pardo oscuras a negras, pleocroísmo intenso al microscopio.",
      "occurrencesEcuador": "Granodioritas andinas, dioritas, gneises y andesitas biotíticas."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo a pardo amarillento o verdoso",
      "pleochroism": "Muy fuerte (Pardo oscuro a amarillo pajizo)",
      "relief": "Medio a alto positivo (n = 1.605 - 1.660)",
      "birefringence": 0.05,
      "birefringenceOrder": "3.er orden alto (Enmascarado por el color del mineral)",
      "extinction": "Paralela / casi recta (0° - 3° con 'extinción en ojo de perdiz')",
      "twinning": "Macla de la Mica",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "flogopita",
    "name": "Flogopita",
    "englishName": "Phlogopite",
    "aliases": [
      "phlogopite",
      "bronze mica",
      "mica magnesiana"
    ],
    "formula": "KMg₃(AlSi₃O₁₀)(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Blanca",
      "luster": "Nacarado a cobrizo",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Micácea",
      "density": "2.80",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mica magnesiana de color pardo cobrizo dorado, común en mármoles y skarns.",
      "occurrencesEcuador": "Mármoles dolomíticos y rocas ultramáficas de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo amarillento pálido",
      "pleochroism": "Débil a moderado",
      "relief": "Medio positivo (n = 1.56 - 1.60)",
      "birefringence": 0.04,
      "birefringenceOrder": "3.er orden vivo",
      "extinction": "Paralela (0° - 2°)",
      "twinning": "Macla de la mica",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "lepidolita",
    "name": "Lepidolita",
    "englishName": "Lepidolite",
    "aliases": [
      "lithium mica",
      "mica de litio",
      "lepidolite"
    ],
    "formula": "K(Li,Al)₃(Si,Al)₄O₁₀(F,OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Blanca",
      "luster": "Perlado a vítreo",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Micácea",
      "density": "2.85",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rosado lila a violeta característico, mica rica en litio en pegmatitas.",
      "occurrencesEcuador": "Pegmatitas graníticas complejas y greisens."
    },
    "opticalProps": {
      "pplColor": "Incoloro a rosado pálido",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.55 - 1.58)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Paralela",
      "twinning": "Macla de la mica",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "annita",
    "name": "Annita (Biotita férrica)",
    "englishName": "Annite",
    "aliases": [
      "annite",
      "biotita ferrica"
    ],
    "formula": "KFe²⁺₃(AlSi₃O₁₀)(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Gris oscura",
      "luster": "Submetálico",
      "cleavage": "Perfecto {001}",
      "fracture": "Micácea",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Término extremo de hierro de la serie de la biotita, color negro brillante.",
      "occurrencesEcuador": "Granitos peralcalinos y gneises de alto grado."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo oscuro a negro opaco",
      "pleochroism": "Extremo (Pardo oscuro a amarillo verdoso)",
      "relief": "Alto positivo (n = 1.68 - 1.70)",
      "birefringence": 0.06,
      "birefringenceOrder": "3.er a 4.° orden",
      "extinction": "Paralela",
      "twinning": "Macla de la mica",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "margarita",
    "name": "Margarita (Mica frágil)",
    "englishName": "Margarite",
    "aliases": [
      "mica fragil",
      "margarite",
      "brittle mica"
    ],
    "formula": "CaAl₂(Al₂Si₂O₁₀)(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "3.5 - 4.5",
      "streak": "Blanca",
      "luster": "Nacarado a perlado",
      "cleavage": "Perfecto basal {001} (hojuelas frágiles y quebradizas)",
      "fracture": "Micácea",
      "density": "3.05",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mica frágil de calcio, dureza 4 (mucho más dura que moscovita), asociada a corindón.",
      "occurrencesEcuador": "Metamorfismo de rocas aluminosas y bauxitas."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio a alto positivo (n = 1.63 - 1.65)",
      "birefringence": 0.012,
      "birefringenceOrder": "1.er orden brillante (Amarillo pajizo a blanco)",
      "extinction": "Paralela a casi recta",
      "twinning": "Macla de la mica",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "clorita",
    "name": "Clorita (Clinocloro)",
    "englishName": "Chlorite",
    "aliases": [
      "clinocloro",
      "chlorite",
      "clinochlore",
      "penninite",
      "chamosita",
      "pennina",
      "chamosite"
    ],
    "formula": "(Mg,Fe)₅Al(Si₃Al)O₁₀(OH)₈",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Verdosa",
      "luster": "Perlado a vítreo",
      "cleavage": "Perfecto basal {001} (hojuelas flexibles pero no elásticas)",
      "fracture": "Micácea",
      "density": "2.80",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Color verde botella a verde pasto, láminas flexibles NO elásticas.",
      "occurrencesEcuador": "Facies esquistos verdes de la Cordillera Real y alteración propilítica en pórfidos."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a verde esmeralda",
      "pleochroism": "Marcado (Verde oscuro a verde amarillento)",
      "relief": "Medio positivo (n = 1.57 - 1.66)",
      "birefringence": 0.005,
      "birefringenceOrder": "1.er orden muy bajo / Colores anómalos azul Berlín ('berlin blue') o marrón tabaco",
      "extinction": "Recta / casi recta (0° - 3°)",
      "twinning": "Polisintética",
      "opticalSign": "Biaxial (+/-)"
    }
  },
  {
    "id": "antigorita",
    "name": "Antigorita (Serpentina)",
    "englishName": "Antigorite",
    "aliases": [
      "serpentine",
      "antigorite",
      "serpentina"
    ],
    "formula": "Mg₃Si₂O₅(OH)₄",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Graso a céreo",
      "cleavage": "Perfecto {001}",
      "fracture": "Astillosa",
      "density": "2.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color verde manzana a oscuro, tacto jabonoso graso, hábito laminar.",
      "occurrencesEcuador": "Complejos ofiolíticos alterados (Unidad Peltetec, Cordillera Real)."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a incoloro",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.56 - 1.57)",
      "birefringence": 0.007,
      "birefringenceOrder": "1.er orden bajo (Gris a amarillo de primer orden)",
      "extinction": "Recta a lo largo de las láminas",
      "twinning": "Textura en cortina o malla",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "crisotilo",
    "name": "Crisotilo (Asbesto blanco)",
    "englishName": "Chrysotile",
    "aliases": [
      "white asbestos",
      "chrysotile",
      "amianto",
      "asbesto blanco"
    ],
    "formula": "Mg₃Si₂O₅(OH)₄",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico / Ortorrómbico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Blanca",
      "luster": "Sedoso brillante",
      "cleavage": "Perfecto fibroso",
      "fracture": "Fibrosa flexible",
      "density": "2.55",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Fibras blancas sedosas muy flexibles y resistentes al calor (asbesto).",
      "occurrencesEcuador": "Vetas en peridotitas serpentinizadas de la Falla Calacalí-Pujilí y Peltetec."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde pálido",
      "pleochroism": "Nulo a muy débil",
      "relief": "Bajo a medio positivo (n = 1.54 - 1.55)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden (Gris a blanco pajizo)",
      "extinction": "Recta con elongación positiva",
      "twinning": "Fibroso paralelo",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "lizardita",
    "name": "Lizardita (Serpentina masiva)",
    "englishName": "Lizardite",
    "aliases": [
      "lizardite"
    ],
    "formula": "Mg₃Si₂O₅(OH)₄",
    "group": "Filosilicatos",
    "crystalSystem": "Trigonal / Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Blanca",
      "luster": "Céreo a mate",
      "cleavage": "Perfecto {001}",
      "fracture": "Subconcoidea",
      "density": "2.55",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Variedad microcristalina masiva de serpentina verde claro en ofiolitas.",
      "occurrencesEcuador": "Matriz masiva en peridotitas serpentinizadas de la Unidad Peltetec."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde pálido",
      "pleochroism": "Débil",
      "relief": "Bajo a medio (n = 1.54 - 1.56)",
      "birefringence": 0.006,
      "birefringenceOrder": "1.er orden muy bajo (Gris plomo)",
      "extinction": "Recta",
      "twinning": "Agregados en mosaico",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "talco",
    "name": "Talco",
    "englishName": "Talc",
    "aliases": [
      "piedra jabon",
      "soapstone",
      "talc",
      "esteatita"
    ],
    "formula": "Mg₃Si₄O₁₀(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico / Triclínico",
    "fieldProps": {
      "mohs": 1.0,
      "mohsRange": "1.0",
      "streak": "Blanca",
      "luster": "Nacarado a graso",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Alabeada",
      "density": "2.75",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 1 (se raya con la uña), tacto extremadamente grasoso/jabonoso.",
      "occurrencesEcuador": "Esquistos talcosos de la Cordillera Real (Complejo El Oro, Unidad El Recreo)."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.54 - 1.59)",
      "birefringence": 0.045,
      "birefringenceOrder": "3.er orden brillante (Semejante a moscovita)",
      "extinction": "Recta paralela a la exfoliación",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "pirofilita",
    "name": "Pirofilita",
    "englishName": "Pyrophyllite",
    "aliases": [
      "pyrophyllite",
      "agalmatolita"
    ],
    "formula": "Al₂Si₄O₁₀(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.0 - 2.0",
      "streak": "Blanca",
      "luster": "Perlado a graso",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Astillosa",
      "density": "2.80",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Tacto grasoso similar al talco pero contiene aluminio, en zonas argílicas.",
      "occurrencesEcuador": "Alteración argílica avanzada en pórfidos de cobre y epitermales de alta sulfuración."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.55 - 1.60)",
      "birefringence": 0.05,
      "birefringenceOrder": "3.er orden alto",
      "extinction": "Recta a oblicua baja",
      "twinning": "Agregados fibroso-radiados",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "caolinita",
    "name": "Caolinita",
    "englishName": "Kaolinite",
    "aliases": [
      "kaolinite",
      "caolin",
      "kaolin",
      "china clay"
    ],
    "formula": "Al₂Si₂O₅(OH)₄",
    "group": "Filosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Mate a terroso",
      "cleavage": "Perfecto basal {001} (microscópico)",
      "fracture": "Terrosa",
      "density": "2.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Aspecto terroso blanco, olor a tierra mojada al humedecer, plasticidad.",
      "occurrencesEcuador": "Alteración argílica en yacimientos epitermales de Azuay y Loja."
    },
    "opticalProps": {
      "pplColor": "Incoloro a turbio blanquecino",
      "pleochroism": "Nulo",
      "relief": "Bajo positivo (n = 1.56)",
      "birefringence": 0.006,
      "birefringenceOrder": "1.er orden bajo (Gris plomo apagado)",
      "extinction": "Recta",
      "twinning": "Placas hexagonales microscópicas en agregados 'en acordeón'",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "esmectita",
    "name": "Esmectita (Montmorillonita)",
    "englishName": "Smectite",
    "aliases": [
      "montmorillonita",
      "smectite",
      "bentonite",
      "bentonita",
      "montmorillonite"
    ],
    "formula": "(Na,Ca)₀.₃₃(Al,Mg)₂(Si₄O₁₀)(OH)₂ · nH₂O",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.0 - 2.0",
      "streak": "Blanca",
      "luster": "Mate / jabonoso",
      "cleavage": "Perfecto microscópico",
      "fracture": "Terrosa",
      "density": "2.35",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Arcilla expansiva, se hincha notablemente al contacto con agua.",
      "occurrencesEcuador": "Capas de bentonita en la Cuenca de Loja y alteración argílica intermedia."
    },
    "opticalProps": {
      "pplColor": "Turbio amarillento a incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo (n = 1.50 - 1.53)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden moderado",
      "extinction": "Ondulante",
      "twinning": "Agregados criptocristalinos",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "illita",
    "name": "Illita",
    "englishName": "Illite",
    "aliases": [
      "illite",
      "hidromica"
    ],
    "formula": "(K,H₃O)(Al,Mg,Fe)₂(Si,Al)₄O₁₀[(OH)₂,H₂O]",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Mate",
      "cleavage": "Perfecto basal",
      "fracture": "Micácea",
      "density": "2.75",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mica arcillosa de grano muy fino en pizarras y alteración hidrotermal ilítica.",
      "occurrencesEcuador": "Pizarras de la Formación Napo y alteración filítica en pórfidos cupríferos."
    },
    "opticalProps": {
      "pplColor": "Incoloro a turbio",
      "pleochroism": "Nulo a débil",
      "relief": "Medio positivo (n = 1.57 - 1.60)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Paralela",
      "twinning": "Agregados micáceos muy finos",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "glauconita",
    "name": "Glauconita",
    "englishName": "Glauconite",
    "aliases": [
      "arena verde",
      "green sand",
      "glauconite"
    ],
    "formula": "(K,Na)(Fe³⁺,Al,Mg)₂(Si,Al)₄O₁₀(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0",
      "streak": "Verde pálida",
      "luster": "Mate a terroso",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Terrosa",
      "density": "2.65",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Gránulos redondeados verde oliva en areniscas marinas de plataforma.",
      "occurrencesEcuador": "Areniscas glauconíticas de la Formación Napo (Cuenca Oriente)."
    },
    "opticalProps": {
      "pplColor": "Verde pasto a verde oliva brillante",
      "pleochroism": "Marcado (Verde a verde amarillento)",
      "relief": "Medio a alto positivo (n = 1.59 - 1.64)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° orden (Enmascarado por el verde)",
      "extinction": "Paralela",
      "twinning": "Pellets ovoides microcristalinos",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "nontronita",
    "name": "Nontronita",
    "englishName": "Nontronite",
    "aliases": [
      "nontronite"
    ],
    "formula": "Na₀.₃Fe³⁺₂(Si,Al)₄O₁₀(OH)₂ · nH₂O",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.0",
      "streak": "Amarilla verdosa",
      "luster": "Céreo a terroso",
      "cleavage": "Perfecto {001}",
      "fracture": "Terrosa",
      "density": "2.30",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Arcilla esmectita rica en hierro férrico, color verde pistacho a pardo amarillento.",
      "occurrencesEcuador": "Sedimentos hidrotermales submarinos y alteración de basaltos submarinos."
    },
    "opticalProps": {
      "pplColor": "Amarillo verdoso a pardo verdoso",
      "pleochroism": "Fuerte",
      "relief": "Medio a alto (n = 1.56 - 1.63)",
      "birefringence": 0.035,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Paralela",
      "twinning": "Microcristalino",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "vermiculita",
    "name": "Vermiculita",
    "englishName": "Vermiculite",
    "aliases": [
      "vermiculite"
    ],
    "formula": "(Mg,Fe,Al)₃(Al,Si)₄O₁₀(OH)₂ · 4H₂O",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.0",
      "streak": "Gris",
      "luster": "Perlado a graso",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Micácea",
      "density": "2.40",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mica alterada que se exfolia e hincha enormemente al calentarse formando gusanos.",
      "occurrencesEcuador": "Zonas de intemperismo sobre rocas ultramáficas y biotitas alteradas."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo amarillento",
      "pleochroism": "Moderado",
      "relief": "Medio positivo (n = 1.56 - 1.58)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden",
      "extinction": "Paralela",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "sepiolita",
    "name": "Sepiolita (Espuma de mar)",
    "englishName": "Sepiolite",
    "aliases": [
      "sepiolite",
      "meerschaum",
      "espuma de mar"
    ],
    "formula": "Mg₄Si₆O₁₅(OH)₂ · 6H₂O",
    "group": "Filosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Mate a terroso",
      "cleavage": "Ausente",
      "fracture": "Concoidea a terrosa",
      "density": "2.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Masa blanca porosa extremadamente liviana que flota en agua al secarse.",
      "occurrencesEcuador": "Sedimentos lacustres y alteración de serpentinitas."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.52)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden (Gris)",
      "extinction": "Recta a lo largo de fibras",
      "twinning": "Agregados porosos",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "paligorskita",
    "name": "Paligorskita (Atapulgita)",
    "englishName": "Palygorskite",
    "aliases": [
      "atapulgita",
      "attapulgite",
      "palygorskite"
    ],
    "formula": "(Mg,Al)₂Si₄O₁₀(OH) · 4H₂O",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Mate a céreo",
      "cleavage": "Fácil en {110}",
      "fracture": "Astillosa",
      "density": "2.15",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agregados correosos y fibrosos ('cuero de montaña') en suelos y cuencas salinas.",
      "occurrencesEcuador": "Arcillas absorbentes y sedimentos lacustres calcáreos."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo (n = 1.53)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden bajo",
      "extinction": "Recta",
      "twinning": "Estructura en cintas fibrosas",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "saponita",
    "name": "Saponita (Piedra de jabón)",
    "englishName": "Saponite",
    "aliases": [
      "saponite",
      "piedra jabonosa"
    ],
    "formula": "Ca₀.₂₅Mg₃(Si,Al)₄O₁₀(OH)₂ · nH₂O",
    "group": "Filosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.0",
      "streak": "Blanca",
      "luster": "Graso a mate",
      "cleavage": "Perfecto {001}",
      "fracture": "Terrosa",
      "density": "2.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Esmectita trioctaédrica magnésica de tacto muy jabonoso en vesículas de basaltos.",
      "occurrencesEcuador": "Cavidades amigdaloides en basaltos de la Costa ecuatoriana."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde pálido",
      "pleochroism": "Débil",
      "relief": "Bajo (n = 1.51 - 1.54)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er orden alto",
      "extinction": "Paralela",
      "twinning": "Microcristalino",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "fenaquita",
    "name": "Fenaquita",
    "englishName": "Phenakite",
    "aliases": [
      "phenacite",
      "phenakite"
    ],
    "formula": "Be₂SiO₄",
    "group": "Nesosilicatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 7.5,
      "mohsRange": "7.5 - 8.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Imperfecto",
      "fracture": "Concoidea",
      "density": "2.96",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 7.5-8, brillo vítreo diamantino, confundida históricamente con cuarzo.",
      "occurrencesEcuador": "Pegmatitas graníticas ricas en berilio y greisens."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio a alto positivo (n = 1.65 - 1.67)",
      "birefringence": 0.016,
      "birefringenceOrder": "1.er orden amarillo a rojo",
      "extinction": "Recta",
      "twinning": "Raras",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "prehnita",
    "name": "Prehnita",
    "englishName": "Prehnite",
    "aliases": [
      "prehnite"
    ],
    "formula": "Ca₂Al(AlSi₃O₁₀)(OH)₂",
    "group": "Filosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Bueno en {001}",
      "fracture": "Irregular",
      "density": "2.90",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Hábito botroidal globular verde pálido, dureza 6-6.5.",
      "occurrencesEcuador": "Facies prehnita-pumpellyita en rocas basálticas de la Cordillera Chongón-Colonche."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio a alto positivo (n = 1.61 - 1.64)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° orden brillante (Colores vivos de interferencia en abanico)",
      "extinction": "Recta",
      "twinning": "Agregados en abanico o reloj de arena característicos",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "crisocola",
    "name": "Crisocola",
    "englishName": "Chrysocolla",
    "aliases": [
      "chrysocolla"
    ],
    "formula": "Cu₂₋ₓAlₓ(H₂₋ₓSi₂O₅)(OH)₄ · nH₂O",
    "group": "Filosilicatos",
    "crystalSystem": "Ortorrómbico / Amorfo",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "2.5 - 3.5",
      "streak": "Azul verdosa",
      "luster": "Vítreo, céreo a mate",
      "cleavage": "Ausente",
      "fracture": "Concoidea",
      "density": "2.20",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color verde azulado a turquesa brillante, se adhiere a la lengua por porosidad.",
      "occurrencesEcuador": "Zona de oxidación supérgena de pórfidos de cobre (Chaucha, Fierro Urco)."
    },
    "opticalProps": {
      "pplColor": "Azul verdoso a turquesa límpido",
      "pleochroism": "Nulo",
      "relief": "Bajo a medio positivo (n = 1.57 - 1.63)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden bajo a isótropo (criptocristalino)",
      "extinction": "Ondulante",
      "twinning": "Agregados coliformes o botroidales",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "enstatita",
    "name": "Enstatita (Ortopiroxeno)",
    "englishName": "Enstatite",
    "aliases": [
      "enstatite",
      "bronzite",
      "orthopyroxene",
      "ortopiroxeno",
      "bronzita"
    ],
    "formula": "Mg₂Si₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5",
      "streak": "Gris",
      "luster": "Vítreo a perlado",
      "cleavage": "Bueno a 87° y 93°",
      "fracture": "Irregular",
      "density": "3.20",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Ortopiroxeno magnesiano, extinción recta paralela al clivaje.",
      "occurrencesEcuador": "Peridotitas del Manto, acumulados ultramáficos y noritas."
    },
    "opticalProps": {
      "pplColor": "Incoloro a gris claro (casi sin pleocroísmo)",
      "pleochroism": "Nulo a muy débil",
      "relief": "Medio a alto positivo (n = 1.65 - 1.66)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Gris a blanco)",
      "extinction": "Recta / paralela a las trazas de clivaje {110} (100% diagnóstica)",
      "twinning": "Rara",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "hiperstena",
    "name": "Hiperstena (Ortopiroxeno)",
    "englishName": "Hypersthene",
    "aliases": [
      "ferroenstatita",
      "hypersthene",
      "orthopyroxene"
    ],
    "formula": "(Mg,Fe)₂Si₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Gris",
      "luster": "Vítreo a nacarado",
      "cleavage": "Bueno a 87° y 93°",
      "fracture": "Irregular",
      "density": "3.45",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Pleocroísmo diagnóstico llamativo: rosado salmón a verde manzana.",
      "occurrencesEcuador": "Fenocristales en andesitas y dacitas hipersténicas del Pichincha y Cotopaxi."
    },
    "opticalProps": {
      "pplColor": "Rosado salmón pálido a verde pálido",
      "pleochroism": "Muy característico (Rosado - Amarillo - Verde)",
      "relief": "Alto positivo (n = 1.67 - 1.73)",
      "birefringence": 0.013,
      "birefringenceOrder": "1.er orden brillante (Blanco a amarillo pajizo)",
      "extinction": "Recta paralela a las trazas de clivaje",
      "twinning": "Lamelas de exsolución de clinopiroxeno",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "diopsido",
    "name": "Diópsido (Clinopiroxeno)",
    "englishName": "Diopside",
    "aliases": [
      "cpx",
      "diopside",
      "clinopyroxene",
      "clinopiroxeno",
      "diallage",
      "dialaga"
    ],
    "formula": "CaMgSi₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca a verde grisácea",
      "luster": "Vítreo",
      "cleavage": "Bueno a 87° y 93°",
      "fracture": "Irregular",
      "density": "3.25",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color verde claro a verde botella, clinopiroxeno cálcico-magnesiano en skarns.",
      "occurrencesEcuador": "Skarns de contacto en Nambija y mármoles cálcicos."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde muy pálido",
      "pleochroism": "Nulo a débil",
      "relief": "Alto positivo (n = 1.66 - 1.70)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° orden brillante (Azul, amarillo, naranja)",
      "extinction": "Oblicua (38° - 48°)",
      "twinning": "Maclas simples y polisintéticas en {100}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "hedenbergita",
    "name": "Hedenbergita",
    "englishName": "Hedenbergite",
    "aliases": [
      "cpx",
      "hedenbergite"
    ],
    "formula": "CaFeSi₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Verdosa",
      "luster": "Vítreo a resinoso",
      "cleavage": "Bueno a 87° y 93°",
      "fracture": "Irregular",
      "density": "3.55",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Color verde oscuro a negro, piroxeno rico en hierro en skarns de alta T.",
      "occurrencesEcuador": "Skarns de hierro y oro en la Cordillera del Cóndor."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a verde parduzco",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.73 - 1.75)",
      "birefringence": 0.028,
      "birefringenceOrder": "2.° orden brillante",
      "extinction": "Oblicua (42° - 48°)",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "augita",
    "name": "Augita (Clinopiroxeno)",
    "englishName": "Augite",
    "aliases": [
      "augite",
      "clinopyroxene",
      "fassaite",
      "clinopiroxeno"
    ],
    "formula": "(Ca,Na)(Mg,Fe,Al)(Si,Al)₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Gris verdosa",
      "luster": "Vítreo a resinoso",
      "cleavage": "Bueno en dos direcciones a 87° y 93°",
      "fracture": "Irregular",
      "density": "3.35",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Prismas cortos de 8 lados de color verde oscuro a negro en rocas volcánicas.",
      "occurrencesEcuador": "Fenocristales en basaltos y andesitas de la Cordillera Occidental y volcanes andinos."
    },
    "opticalProps": {
      "pplColor": "Verde pálido, pardo claro a pardo violáceo (augita titanífera)",
      "pleochroism": "Débil (moderado en augita titanífera)",
      "relief": "Alto positivo (n = 1.68 - 1.72)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden medio a alto (Colores vivos)",
      "extinction": "Oblicua alta (36° - 45°)",
      "twinning": "Maclas en reloj de arena y macla simple en {100}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "pigeonita",
    "name": "Pigeonita",
    "englishName": "Pigeonite",
    "aliases": [
      "pigeonite"
    ],
    "formula": "(Mg,Fe,Ca)₂Si₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno a 87°",
      "fracture": "Irregular",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Clinopiroxeno pobre en calcio en lavas volcánicas de enfriamiento rápido.",
      "occurrencesEcuador": "Basaltos toleíticos submarinos de la Formación Piñón."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo muy pálido",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.68 - 1.72)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden",
      "extinction": "Oblicua (32° - 44°)",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (+) con 2V muy pequeño (< 30°)"
    }
  },
  {
    "id": "aegirina",
    "name": "Aegirina (Acmitina)",
    "englishName": "Aegirine",
    "aliases": [
      "acmite",
      "acmitina",
      "aegirina-augita",
      "aegirine"
    ],
    "formula": "NaFe³⁺Si₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Gris amarillenta",
      "luster": "Vítreo a resinoso",
      "cleavage": "Bueno a 87°",
      "fracture": "Irregular",
      "density": "3.50",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Piroxeno sódico de color verde oscuro a negro en agujas en rocas alcalinas.",
      "occurrencesEcuador": "Sienitas alcalinas y traquitas de las estribaciones amazónicas."
    },
    "opticalProps": {
      "pplColor": "Verde intenso a verde parduzco",
      "pleochroism": "Muy fuerte (Verde esmeralda a amarillo parduzco)",
      "relief": "Muy alto positivo (n = 1.75 - 1.83)",
      "birefringence": 0.05,
      "birefringenceOrder": "3.er a 4.° orden (Enmascarado por el color del mineral)",
      "extinction": "Oblicua muy baja (0° - 10° con elongación negativa)",
      "twinning": "Maclas en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "jadeita",
    "name": "Jadeíta (Piroxeno sódico)",
    "englishName": "Jadeite",
    "aliases": [
      "jadeite",
      "jade verde",
      "jade"
    ],
    "formula": "NaAlSi₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Bueno a 87°",
      "fracture": "Astillosa muy tenaz",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Piroxeno sódico de alta presión, gema de jade verde manzana extremadamente tenaz.",
      "occurrencesEcuador": "Zonas de subducción y melanges ofiolíticas de alta P / baja T."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde muy pálido",
      "pleochroism": "Débil",
      "relief": "Medio a alto positivo (n = 1.65 - 1.67)",
      "birefringence": 0.012,
      "birefringenceOrder": "1.er orden brillante (Amarillo pajizo a blanco)",
      "extinction": "Oblicua (30° - 44°)",
      "twinning": "Maclas simples y polisintéticas",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "onfacita",
    "name": "Onfacita (Clinopiroxeno de eclogita)",
    "englishName": "Omphacite",
    "aliases": [
      "eclogite pyroxene",
      "omphacite"
    ],
    "formula": "(Ca,Na)(Mg,Fe²⁺,Al)Si₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno a 87°",
      "fracture": "Irregular",
      "density": "3.34",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Piroxeno verde esmeralda diagnóstico de la facies eclogita (alta presión).",
      "occurrencesEcuador": "Eclogitas de la Unidad Raspas (Complejo Metamórfico El Oro)."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a incoloro",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.67 - 1.71)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden vivo (Azul, amarillo)",
      "extinction": "Oblicua (36° - 42°)",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "espodumena",
    "name": "Espodumena",
    "englishName": "Spodumene",
    "aliases": [
      "hiddenita",
      "hiddenite",
      "kunzita",
      "spodumene",
      "kunzite"
    ],
    "formula": "LiAlSi₂O₆",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto en {110}",
      "fracture": "Astillosa",
      "density": "3.18",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena mayor de litio, cristales prismáticos aplanados blancos a lila/verde.",
      "occurrencesEcuador": "Pegmatitas graníticas ricas en litio."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio a alto positivo (n = 1.65 - 1.68)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er orden alto a 2.° orden bajo",
      "extinction": "Oblicua (24° - 26°)",
      "twinning": "Maclas laminares polisintéticas",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "rodonita",
    "name": "Rodonita",
    "englishName": "Rhodonite",
    "aliases": [
      "pajsbergita",
      "rhodonite"
    ],
    "formula": "MnSiO₃",
    "group": "Inosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "5.5 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto en {110} y {1-10} a 92°",
      "fracture": "Concoidea a irregular",
      "density": "3.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rosado carne a rosa intenso con vetillas negras de óxidos de manganeso.",
      "occurrencesEcuador": "Yacimientos hidrotermales de manganeso y skarns en Loja y Zamora."
    },
    "opticalProps": {
      "pplColor": "Rosa pálido a incoloro",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.71 - 1.73)",
      "birefringence": 0.013,
      "birefringenceOrder": "1.er orden amarillo a rojo",
      "extinction": "Oblicua (grande)",
      "twinning": "Maclas polisintéticas",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "piroxmangita",
    "name": "Piroxmangita",
    "englishName": "Pyroxmangite",
    "aliases": [
      "pyroxmangite"
    ],
    "formula": "MnSiO₃",
    "group": "Inosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 92°",
      "fracture": "Irregular",
      "density": "3.70",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo triclínico de 7 capas de MnSiO3, color rosa rojizo en skarns.",
      "occurrencesEcuador": "Depósitos metamórficos de manganeso y skarns."
    },
    "opticalProps": {
      "pplColor": "Rosa pálido",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.73 - 1.75)",
      "birefringence": 0.017,
      "birefringenceOrder": "2.° orden bajo",
      "extinction": "Oblicua",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "wollastonita",
    "name": "Wollastonita",
    "englishName": "Wollastonite",
    "aliases": [
      "wollastonite"
    ],
    "formula": "CaSiO₃",
    "group": "Inosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto en {100} y {001}",
      "fracture": "Irregular",
      "density": "2.88",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Hábito fibroso o tabular blanco radiado en skarns y mármoles térmicos.",
      "occurrencesEcuador": "Skarns de metamorfismo de contacto en Nambija y El Oro."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.62 - 1.63)",
      "birefringence": 0.014,
      "birefringenceOrder": "1.er orden brillante (Amarillo pajizo)",
      "extinction": "Recta a oblicua baja (elongación paralela)",
      "twinning": "Maclas simples y laminares",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "babingtonita",
    "name": "Babingtonita",
    "englishName": "Babingtonite",
    "aliases": [
      "babingtonite"
    ],
    "formula": "Ca₂Fe²⁺Fe³⁺Si₅O₁₄(OH)",
    "group": "Inosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Gris verdosa",
      "luster": "Vítreo",
      "cleavage": "Bueno {001}",
      "fracture": "Subconcoidea",
      "density": "3.36",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Inosilicato cálcico-férrico negro verdoso lustroso en cavidades de basaltos y skarns.",
      "occurrencesEcuador": "Vesículas hidrotermales en basaltos y skarns."
    },
    "opticalProps": {
      "pplColor": "Verde oscuro a pardo oscuro",
      "pleochroism": "Fuerte (Verde esmeralda a pardo)",
      "relief": "Alto positivo (n = 1.71 - 1.75)",
      "birefringence": 0.035,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Oblicua",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "tremolita",
    "name": "Tremolita",
    "englishName": "Tremolite",
    "aliases": [
      "tremolite",
      "amphibole"
    ],
    "formula": "Ca₂Mg₅Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto en dos direcciones a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agregados aciculares y columnares blancos a grisáceos en mármoles.",
      "occurrencesEcuador": "Mármoles metamórficos y rocas calcosilicatadas de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.60 - 1.62)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden brillante (Amarillo, azul, rojo)",
      "extinction": "Oblicua (15° - 20° respecto al clivaje {110})",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "actinolita",
    "name": "Actinolita",
    "englishName": "Actinolite",
    "aliases": [
      "amphibole",
      "nefrita",
      "actinolite",
      "nephrite"
    ],
    "formula": "Ca₂(Mg,Fe)₅Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.05",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Agregados aciculares radiados verde claro a verde oscuro en esquistos verdes.",
      "occurrencesEcuador": "Facies esquistos verdes de la Cordillera Real y alteración hidrotermal cálcica."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a verde amarillento",
      "pleochroism": "Débil a moderado (Verde a amarillo verdoso)",
      "relief": "Medio a alto positivo (n = 1.61 - 1.64)",
      "birefringence": 0.024,
      "birefringenceOrder": "2.° orden medio (Colores vivos)",
      "extinction": "Oblicua (14° - 18°)",
      "twinning": "Maclas simples y laminares en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "hornblenda",
    "name": "Hornblenda",
    "englishName": "Hornblende",
    "aliases": [
      "hornblende",
      "black amphibole",
      "anfibol negro"
    ],
    "formula": "(Ca,Na)₂₋₃(Mg,Fe,Al)₅(Al,Si)₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Blanca grisácea",
      "luster": "Vítreo a resinoso",
      "cleavage": "Perfecto en dos direcciones a 56° y 124°",
      "fracture": "Irregular a astillosa",
      "density": "3.20",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Prismas de 6 lados verde oscuro a negro con clivaje de anfíbol a 56°/124°.",
      "occurrencesEcuador": "Dioritas, andesitas de la Sierra ecuatoriana y anfibolitas metamórficas."
    },
    "opticalProps": {
      "pplColor": "Verde oliva, verde parduzco a pardo",
      "pleochroism": "Fuerte (Verde oscuro a verde amarillento o pardo)",
      "relief": "Medio a alto positivo (n = 1.64 - 1.70)",
      "birefringence": 0.022,
      "birefringenceOrder": "2.° orden medio (Enmascarado por el color del mineral)",
      "extinction": "Oblicua (12° - 30°)",
      "twinning": "Maclas simples y laminares en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "glaucofana",
    "name": "Glaucofana",
    "englishName": "Glaucophane",
    "aliases": [
      "blue amphibole",
      "esquisto azul",
      "glaucophane"
    ],
    "formula": "Na₂Mg₃Al₂Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Gris azulada",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.10",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul lavanda a azul oscuro en esquistos azules (metamorfismo alta P / baja T).",
      "occurrencesEcuador": "Facies esquistos azules en zonas de sutura oceánica (Complejo Raspas, El Oro)."
    },
    "opticalProps": {
      "pplColor": "Azul lavanda a azul violeta intenso",
      "pleochroism": "Muy fuerte diagnóstico (Azul - Violeta - Amarillo pálido)",
      "relief": "Medio positivo (n = 1.62 - 1.65)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er orden alto a 2.° orden bajo (Amarillo a rojo)",
      "extinction": "Oblicua baja (4° - 9° con elongación positiva)",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "riebeckita",
    "name": "Riebeckita",
    "englishName": "Riebeckite",
    "aliases": [
      "asbesto azul",
      "blue asbestos",
      "crocidolita",
      "crocidolite",
      "riebeckite"
    ],
    "formula": "Na₂Fe²⁺₃Fe³⁺₂Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Gris azulada",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.35",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Anfíbol sódico negro azulado en granitos alcalinos y sienitas.",
      "occurrencesEcuador": "Granitos alcalinos y rocas metasomáticas sódicas."
    },
    "opticalProps": {
      "pplColor": "Azul índigo oscuro a amarillo verdoso",
      "pleochroism": "Extremadamente fuerte (Azul índigo - Amarillo verdoso)",
      "relief": "Alto positivo (n = 1.69 - 1.71)",
      "birefringence": 0.006,
      "birefringenceOrder": "1.er orden bajo (Enmascarado por la absorción del azul)",
      "extinction": "Oblicua baja (3° - 6° con elongación negativa)",
      "twinning": "Maclas en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "antofilita",
    "name": "Antofilita",
    "englishName": "Anthophyllite",
    "aliases": [
      "orthoamphibole",
      "ortoanfibol",
      "anthophyllite"
    ],
    "formula": "(Mg,Fe)₇Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Gris",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto a 54° y 126°",
      "fracture": "Astillosa",
      "density": "3.00",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Ortoanfíbol prismático a fibroso pardo en rocas metamórficas de magnesio.",
      "occurrencesEcuador": "Esquistos metamórficos magnesianos y rocas ultramáficas alteradas."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo verdoso pálido",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.61 - 1.67)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden (Amarillo a azul)",
      "extinction": "Recta / paralela al clivaje (100% diagnóstica)",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "cummingtonita",
    "name": "Cummingtonita-Grunerita",
    "englishName": "Cummingtonite",
    "aliases": [
      "clinoanfibol",
      "cummingtonite",
      "grunerita",
      "grunerite"
    ],
    "formula": "(Mg,Fe)₇Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Gris",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Clinoanfíbol magnesio-hierro con maclas polisintéticas muy finas.",
      "occurrencesEcuador": "Rocas metamórficas de grado medio y formaciones bandeadas de hierro."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde pálido",
      "pleochroism": "Débil a moderado",
      "relief": "Medio a alto positivo (n = 1.64 - 1.70)",
      "birefringence": 0.028,
      "birefringenceOrder": "2.° orden brillante",
      "extinction": "Oblicua (15° - 20°)",
      "twinning": "Maclas polisintéticas laminares múltiples muy frecuentes",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "grunerita",
    "name": "Grunerita",
    "englishName": "Grunerite",
    "aliases": [
      "amosite",
      "grunerite",
      "amosita"
    ],
    "formula": "Fe²⁺₇Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Gris",
      "luster": "Sedoso a vítreo",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.45",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Término extremo de hierro de la serie cummingtonita-grunerita en BIFs.",
      "occurrencesEcuador": "Formaciones ferríferas bandeadas y esquistos de hierro metamórficos."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo amarillento",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.67 - 1.72)",
      "birefringence": 0.035,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Oblicua (10° - 15°)",
      "twinning": "Maclas polisintéticas muy finas",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "holmquistita",
    "name": "Holmquistita",
    "englishName": "Holmquistite",
    "aliases": [
      "holmquistite"
    ],
    "formula": "Li₂Mg₃Al₂Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 54° y 126°",
      "fracture": "Astillosa",
      "density": "3.12",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Ortoanfíbol rico en litio de color azul violáceo en las aureolas de pegmatitas de litio.",
      "occurrencesEcuador": "Aureolas de contacto de pegmatitas graníticas ricas en Li."
    },
    "opticalProps": {
      "pplColor": "Violeta a azul cielo",
      "pleochroism": "Fuerte (Violeta - Azul cielo - Amarillo pálido)",
      "relief": "Medio positivo (n = 1.62 - 1.65)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "richterita",
    "name": "Richterita",
    "englishName": "Richterite",
    "aliases": [
      "richterite"
    ],
    "formula": "Na₂(Ca,Mg)₆Si₈O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.05",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Anfíbol sódico-cálcico pardo a amarillo parduzco en rocas alcalinas y skarns.",
      "occurrencesEcuador": "Carbonatitas y rocas ígneas alcalinas."
    },
    "opticalProps": {
      "pplColor": "Incoloro a amarillo verdoso",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.61 - 1.63)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er a 2.° orden",
      "extinction": "Oblicua (15° - 40°)",
      "twinning": "Maclas simples",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "pargasita",
    "name": "Pargasita",
    "englishName": "Pargasite",
    "aliases": [
      "pargasite"
    ],
    "formula": "NaCa₂(Mg,Fe)₄Al(Al₂Si₆)O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca verdosa",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.15",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Anfíbol cálcico verde azulado brillante rico en aluminio en skarns y peridotitas.",
      "occurrencesEcuador": "Skarns cálcicos y xenolitos del manto."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a incoloro",
      "pleochroism": "Moderado",
      "relief": "Medio a alto positivo (n = 1.64 - 1.66)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden vivo",
      "extinction": "Oblicua (18° - 27°)",
      "twinning": "Maclas simples",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "edenita",
    "name": "Edenita",
    "englishName": "Edenite",
    "aliases": [
      "edenite"
    ],
    "formula": "NaCa₂Mg₅(AlSi₇)O₂₂(OH)₂",
    "group": "Inosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto a 56° y 124°",
      "fracture": "Astillosa",
      "density": "3.08",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Anfíbol cálcico blanco a verde manzana pálido en mármoles térmicos y skarns.",
      "occurrencesEcuador": "Mármoles metamórficos cálcicos."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde pálido",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.62 - 1.64)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er a 2.° orden",
      "extinction": "Oblicua (20° - 30°)",
      "twinning": "Maclas simples",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "olivino",
    "name": "Olivino (Forsterita-Fayalita)",
    "englishName": "Olivine",
    "aliases": [
      "crisolita",
      "peridoto",
      "fayalite",
      "olivine",
      "forsterita",
      "forsterite",
      "fayalita",
      "peridot"
    ],
    "formula": "(Mg,Fe)₂SiO₄",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Imperfecto en {010} y {100}",
      "fracture": "Concoidea",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Color verde oliva, granos sacaroides y alteración a serpentina en mallas. La iddingsita puede aparecer como un producto pardo rojizo en bordes o fracturas del olivino alterado.",
      "occurrencesEcuador": "Basaltos oceánicos de Galápagos, Formación Piñón y peridotitas del Manto."
    },
    "opticalProps": {
      "pplColor": "Incoloro y límpido en PPL (frecuente red de fracturas con serpentina/magnetita)",
      "pleochroism": "Nulo",
      "relief": "Alto positivo (n = 1.654 - 1.706)",
      "birefringence": 0.036,
      "birefringenceOrder": "3.er orden vivo (Azul, amarillo, fucsia brillante)",
      "extinction": "Recta paralela a las fracturas y trazas de clivaje",
      "twinning": "Raras",
      "opticalSign": "Biaxial (+/-)"
    }
  },
  {
    "id": "almandino",
    "name": "Granate (Almandino)",
    "englishName": "Almandine",
    "aliases": [
      "almandita",
      "almandine",
      "garnet",
      "granate rojo"
    ],
    "formula": "Fe₃Al₂(SiO₄)₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 7.5,
      "mohsRange": "7.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Sin exfoliación (parting {110})",
      "fracture": "Subconcoidea",
      "density": "4.30",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Cristales dodecaédricos o trapezoédricos de color rojo vino a granate oscuro.",
      "occurrencesEcuador": "Micaesquistos y gneises de la Cordillera Real (Unidad Monte Olivo, Agoyán)."
    },
    "opticalProps": {
      "pplColor": "Rosa pálido a incoloro con inclusiones de cuarzo en porfiroblastos",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 1.830, relieve extremo)",
      "birefringence": 0.0,
      "birefringenceOrder": "Completamente isótropo (Extinción total en XPL)",
      "extinction": "Isótropo permanente 360°",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "piropo",
    "name": "Granate (Piropo)",
    "englishName": "Pyrope",
    "aliases": [
      "pyrope",
      "garnet",
      "granate de bohemia"
    ],
    "formula": "Mg₃Al₂(SiO₄)₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 7.5,
      "mohsRange": "7.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.58",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Granate magnesiano rojo sangre transparente en peridotitas y eclogitas.",
      "occurrencesEcuador": "Eclogitas de alta presión y peridotitas granatíferas del Complejo Raspas."
    },
    "opticalProps": {
      "pplColor": "Rojo sangre a rosa pálido",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 1.714 - 1.740)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo (Negro en XPL)",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "grosularia",
    "name": "Granate (Grosularia)",
    "englishName": "Grossular",
    "aliases": [
      "grossular",
      "tsavorite",
      "garnet",
      "tsavorita",
      "hessonita",
      "hessonite"
    ],
    "formula": "Ca₃Al₂(SiO₄)₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "6.5 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.59",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Granate cálcico verde grosella, canela (hessonita) o amarillo en skarns.",
      "occurrencesEcuador": "Skarns cálcicos auríferos de Nambija y mármoles térmicos de Zamora."
    },
    "opticalProps": {
      "pplColor": "Incoloro a amarillo verdoso pálido",
      "pleochroism": "Nulo",
      "relief": "Alto positivo (n = 1.734)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo o con birrefringencia anómala en sectores",
      "extinction": "Isótropo / anómalo",
      "twinning": "Sectores anómalos",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "andradita",
    "name": "Granate (Andradita)",
    "englishName": "Andradite",
    "aliases": [
      "demantoide",
      "garnet",
      "melanita",
      "demantoid",
      "andradite",
      "topazolita"
    ],
    "formula": "Ca₃Fe₂³⁺(SiO₄)₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "6.5 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo a diamantino",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.85",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Granate cálcico-férrico amarillo, marrón o verde esmeralda (demantoide).",
      "occurrencesEcuador": "Skarns de hierro y cobre en la Cordillera del Cóndor."
    },
    "opticalProps": {
      "pplColor": "Amarillo pardo a verdoso",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 1.887)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo con marcada anisotropía anómala sectorial",
      "extinction": "Sectorial",
      "twinning": "Maclas sectoriales",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "espesartina",
    "name": "Granate (Espesartina)",
    "englishName": "Spessartine",
    "aliases": [
      "spessartine",
      "garnet",
      "spessartite"
    ],
    "formula": "Mn₃Al₂(SiO₄)₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "4.19",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Granate de manganeso de color naranja mandarina brillante a rojo anaranjado.",
      "occurrencesEcuador": "Pegmatitas graníticas y skarns de manganeso."
    },
    "opticalProps": {
      "pplColor": "Naranja pálido a incoloro",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 1.800)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "uvarovita",
    "name": "Granate (Uvarovita)",
    "englishName": "Uvarovite",
    "aliases": [
      "uvarovite",
      "garnet"
    ],
    "formula": "Ca₃Cr₂(SiO₄)₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.80",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Granate de cromo de color verde esmeralda brillante intenso en cromitas.",
      "occurrencesEcuador": "Asociada a cuerpos de cromita en serpentinitas."
    },
    "opticalProps": {
      "pplColor": "Verde esmeralda brillante",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 1.86)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "circon",
    "name": "Circón (Zircón)",
    "englishName": "Zircon",
    "aliases": [
      "zircon",
      "jacinto",
      "jargoon"
    ],
    "formula": "ZrSiO₄",
    "group": "Nesosilicatos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 7.5,
      "mohsRange": "7.5",
      "streak": "Blanca",
      "luster": "Diamantino a graso",
      "cleavage": "Imperfecto en {110}",
      "fracture": "Concoidea",
      "density": "4.68",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 7.5, brillo diamantino, halos pleocroicos oscuros en micas circundantes.",
      "occurrencesEcuador": "Accesorio en granitos de la Cordillera Real y arenas de playas de Esmeraldas."
    },
    "opticalProps": {
      "pplColor": "Incoloro a amarillo parduzco muy pálido",
      "pleochroism": "Débil",
      "relief": "Extremadamente alto positivo (n = 1.92 - 1.98)",
      "birefringence": 0.055,
      "birefringenceOrder": "3.er a 4.° orden (Colores vivos de alto orden)",
      "extinction": "Recta paralela al prisma tetragonal",
      "twinning": "Rara",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "andalucita",
    "name": "Andalucita (Quiastolita)",
    "englishName": "Andalusite",
    "aliases": [
      "quiastolita",
      "viridina",
      "chiastolite",
      "andalusite"
    ],
    "formula": "Al₂SiO₅",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 7.5,
      "mohsRange": "7.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo a mate",
      "cleavage": "Bueno en {110}",
      "fracture": "Subconcoidea",
      "density": "3.15",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo de Al2SiO5 de baja P y media T, variedad quiastolita con cruz negra.",
      "occurrencesEcuador": "Metamorfismo de contacto (aureolas) alrededor de batolitos de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro a rosa carne pálido",
      "pleochroism": "Débil a moderado (Rosa pálido a incoloro)",
      "relief": "Medio a alto positivo (n = 1.63 - 1.64)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden (Amarillo pajizo a blanco)",
      "extinction": "Recta paralela al clivaje prismático",
      "twinning": "Inclusiones carbonosas en cruz (quiastolita)",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "silimanita",
    "name": "Silimanita (Fibrolita)",
    "englishName": "Sillimanite",
    "aliases": [
      "fibrolite",
      "sillimanite",
      "fibrolita"
    ],
    "formula": "Al₂SiO₅",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "6.5 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto en {010}",
      "fracture": "Astillosa",
      "density": "3.24",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo de alta T de Al2SiO5, hábito acicular fibroso en mechones blancos.",
      "occurrencesEcuador": "Gneises y granulitas de alto grado en la Cordillera Real (Unidad Agoyán)."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido en sección transversal, agujas finas",
      "pleochroism": "Débil",
      "relief": "Medio a alto positivo (n = 1.65 - 1.68)",
      "birefringence": 0.021,
      "birefringenceOrder": "2.° orden (Azul, amarillo, violeta)",
      "extinction": "Recta a lo largo de las fibras",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "cianita",
    "name": "Cianita (Distena)",
    "englishName": "Kyanite",
    "aliases": [
      "disthène",
      "distena",
      "kyanite",
      "cyanite"
    ],
    "formula": "Al₂SiO₅",
    "group": "Nesosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 (long.) / 7.0 (transv.)",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto en {100} y {010}",
      "fracture": "Astillosa",
      "density": "3.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo de alta P, color azul cielo en hojas o láminas, dureza anisotrópica.",
      "occurrencesEcuador": "Esquistos pelíticos de alta presión en el Complejo El Oro y Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro a azul cielo pálido",
      "pleochroism": "Débil (Azul pálido a incoloro)",
      "relief": "Alto positivo (n = 1.71 - 1.73)",
      "birefringence": 0.016,
      "birefringenceOrder": "1.er orden brillante (Amarillo pajizo a rojo)",
      "extinction": "Oblicua (27° - 32° respecto al clivaje {100})",
      "twinning": "Maclas polisintéticas en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "estaurolita",
    "name": "Estaurolita",
    "englishName": "Staurolite",
    "aliases": [
      "fairy cross",
      "cruz de san andres",
      "staurolite"
    ],
    "formula": "Fe₂Al₉O₆(SiO₄)₄(O,OH)₂",
    "group": "Nesosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0 - 7.5",
      "streak": "Gris",
      "luster": "Vítreo a resinoso",
      "cleavage": "Moderado en {010}",
      "fracture": "Concoidea",
      "density": "3.75",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Cristales prismáticos marrones con maclas en cruz a 90° (Cruz de San Andrés).",
      "occurrencesEcuador": "Micaesquistos pelíticos de grado medio en la Cordillera Real (Unidad Chigüinda)."
    },
    "opticalProps": {
      "pplColor": "Amarillo dorado brillante a incoloro",
      "pleochroism": "Fuerte y diagnóstico (Amarillo oro a amarillo pálido)",
      "relief": "Alto positivo (n = 1.74 - 1.75)",
      "birefringence": 0.014,
      "birefringenceOrder": "1.er orden amarillo a rojo",
      "extinction": "Recta / casi recta",
      "twinning": "Macla cruciforme en cruz a 90° o 60° y textura poiquiloblástica en cuarzo",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "cloritoide",
    "name": "Cloritoide",
    "englishName": "Chloritoid",
    "aliases": [
      "chloritoid",
      "sismondina",
      "ottrelita"
    ],
    "formula": "(Fe²⁺,Mg,Mn)₂Al₄O₂(SiO₄)₂(OH)₄",
    "group": "Nesosilicatos",
    "crystalSystem": "Monoclínico / Triclínico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5",
      "streak": "Gris verdosa",
      "luster": "Nacarado a semimetálico",
      "cleavage": "Perfecto basal {001} (quebradizo)",
      "fracture": "Astillosa",
      "density": "3.55",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Mineral índice de metamorfismo regional pelítico de media presión, porfiroblastos verdes oscuros.",
      "occurrencesEcuador": "Esquistos pelíticos y filitas de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Verde grisáceo a azul verdoso oscuro",
      "pleochroism": "Muy fuerte (Verde oliva - Azul pizarra - Amarillo verdoso)",
      "relief": "Alto positivo (n = 1.71 - 1.73)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er orden bajo a colores de interferencia anómalos",
      "extinction": "Oblicua baja (0° - 20°)",
      "twinning": "Maclas polisintéticas laminares en reloj de arena",
      "opticalSign": "Biaxial (+/-)"
    }
  },
  {
    "id": "topacio",
    "name": "Topacio",
    "englishName": "Topaz",
    "aliases": [
      "topaz"
    ],
    "formula": "Al₂SiO₄(F,OH)₂",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 8.0,
      "mohsRange": "8.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto basal en {001}",
      "fracture": "Subconcoidea",
      "density": "3.55",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 8 (estándar escala Mohs), clivaje basal perfecto {001}, cristales prismáticos.",
      "occurrencesEcuador": "Pegmatitas graníticas, riolitas topacíferas y greisens."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.61 - 1.63)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden (Gris a blanco pajizo)",
      "extinction": "Recta paralela al prisma",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "titanita",
    "name": "Titanita (Esfena)",
    "englishName": "Titanite",
    "aliases": [
      "esfena",
      "titanite",
      "sphene"
    ],
    "formula": "CaTiSiO₅",
    "group": "Nesosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca",
      "luster": "Diamantino a resinoso",
      "cleavage": "Bueno a 113°",
      "fracture": "Subconcoidea",
      "density": "3.50",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales en forma de cuña o sobre ('envelope-shaped'), relieve extremo.",
      "occurrencesEcuador": "Accesorio común en granodioritas, dioritas andinas y mármoles."
    },
    "opticalProps": {
      "pplColor": "Pardo amarillento a pardo rojizo",
      "pleochroism": "Marcado (Pardo claro a pardo verdoso)",
      "relief": "Extremadamente alto (n = 1.90 - 2.03)",
      "birefringence": 0.12,
      "birefringenceOrder": "Órdenes superiores extremos (Blanco de orden superior / tornasol)",
      "extinction": "Oblicua",
      "twinning": "Maclas simples en {100} y forma en cuña",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "dumortierita",
    "name": "Dumortierita",
    "englishName": "Dumortierite",
    "aliases": [
      "dumortierite"
    ],
    "formula": "Al₇BO₃(SiO₄)₃O₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0 - 8.5",
      "streak": "Blanca",
      "luster": "Vítreo a mate",
      "cleavage": "Bueno {100}",
      "fracture": "Astillosa",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul cobalto a violeta intenso en agregados fibrosos en rocas alumínicas.",
      "occurrencesEcuador": "Pegmatitas y zonas de alteración hidrotermal de alta temperatura."
    },
    "opticalProps": {
      "pplColor": "Azul cobalto a violeta profundo",
      "pleochroism": "Extremadamente intenso (Azul brillante - Violeta - Incoloro)",
      "relief": "Alto positivo (n = 1.68 - 1.69)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er orden alto",
      "extinction": "Recta",
      "twinning": "Raras",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "datolita",
    "name": "Datolita",
    "englishName": "Datolite",
    "aliases": [
      "datolite"
    ],
    "formula": "CaBSiO₄(OH)",
    "group": "Nesosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Ausente",
      "fracture": "Concoidea",
      "density": "3.00",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Nesosilicato de boro, cristales límpidos verde pálido en cavidades de basaltos.",
      "occurrencesEcuador": "Cavidades hidrotermales y skarns con boro."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio a alto positivo (n = 1.62 - 1.67)",
      "birefringence": 0.046,
      "birefringenceOrder": "3.er orden brillante",
      "extinction": "Oblicua",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "mullita",
    "name": "Mullita",
    "englishName": "Mullite",
    "aliases": [
      "mullite"
    ],
    "formula": "Al₆Si₂O₁₃",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 7.5,
      "mohsRange": "6.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno {010}",
      "fracture": "Astillosa",
      "density": "3.16",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Fase de muy alta temperatura en pirometamorfismo (xenolitos pelíticos en lavas).",
      "occurrencesEcuador": "Cornubianitas pirometamórficas en contactos de lavas basálticas."
    },
    "opticalProps": {
      "pplColor": "Incoloro a rosado pálido",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.64 - 1.65)",
      "birefringence": 0.012,
      "birefringenceOrder": "1.er orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "kornerupina",
    "name": "Kornerupina",
    "englishName": "Kornerupine",
    "aliases": [
      "kornerupine",
      "prismatina"
    ],
    "formula": "Mg₄(Al,Fe)₆(SiO₄,BO₄)₅(O,OH)₂",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno {110}",
      "fracture": "Concoidea",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Prismas verdes a pardos ricos en boro en granulitas y gneises de alto grado.",
      "occurrencesEcuador": "Rocas metamórficas de alto grado ricas en boro."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a pardo amarillento",
      "pleochroism": "Marcado (Verde - Amarillo - Pardo)",
      "relief": "Alto positivo (n = 1.66 - 1.68)",
      "birefringence": 0.014,
      "birefringenceOrder": "1.er orden brillante",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "uranofana",
    "name": "Uranofana",
    "englishName": "Uranophane",
    "aliases": [
      "uranotil",
      "uranophane"
    ],
    "formula": "Ca(UO₂)₂[HSiO₄]₂ · 5H₂O",
    "group": "Nesosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Amarilla clara",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto {100}",
      "fracture": "Astillosa",
      "density": "3.85",
      "hclReaction": true,
      "magnetism": "Fuertemente radiactivo",
      "diagnosticFeatures": "Mineral secundario de uranio de color amarillo canario en agujas radiadas.",
      "occurrencesEcuador": "Zona de oxidación de yacimientos de uraninita."
    },
    "opticalProps": {
      "pplColor": "Amarillo brillante límpido",
      "pleochroism": "Moderado",
      "relief": "Alto positivo (n = 1.64 - 1.66)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden",
      "extinction": "Oblicua",
      "twinning": "Agregados fibroso-radiales",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "condrodita",
    "name": "Condrodita",
    "englishName": "Chondrodite",
    "aliases": [
      "chondrodite"
    ],
    "formula": "(Mg,Fe)₅(SiO₄)₂(F,OH)₂",
    "group": "Nesosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Pobre {001}",
      "fracture": "Subconcoidea",
      "density": "3.20",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mineral del grupo de la humita, granos amarillos a pardo rojizos en mármoles.",
      "occurrencesEcuador": "Mármoles metamórficos térmicos de contacto con flúor."
    },
    "opticalProps": {
      "pplColor": "Amarillo pálido a incoloro",
      "pleochroism": "Débil",
      "relief": "Medio a alto positivo (n = 1.60 - 1.64)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Oblicua (25° - 30°)",
      "twinning": "Maclas polisintéticas laminares múltiples",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "humita",
    "name": "Humita",
    "englishName": "Humite",
    "aliases": [
      "humite"
    ],
    "formula": "(Mg,Fe)₇(SiO₄)₃(F,OH)₂",
    "group": "Nesosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Pobre",
      "fracture": "Subconcoidea",
      "density": "3.20",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Granos marrones o anaranjados en skarns y calizas dolomíticas metamorfizadas.",
      "occurrencesEcuador": "Skarns de magnesio y mármoles."
    },
    "opticalProps": {
      "pplColor": "Incoloro a amarillo pálido",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.61 - 1.64)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° orden vivo",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "epidota",
    "name": "Epidota",
    "englishName": "Epidote",
    "aliases": [
      "epidote",
      "pistacita",
      "pistacite"
    ],
    "formula": "Ca₂(Al,Fe)₃(SiO₄)(Si₂O₇)O(OH)",
    "group": "Sorosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Perfecto en {001}",
      "fracture": "Irregular",
      "density": "3.40",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Color verde pistacho característico, mineral clave de alteración propilítica.",
      "occurrencesEcuador": "Guía clave de alteración hidrotermal propilítica en pórfidos de cobre (Mirador, Cascabel)."
    },
    "opticalProps": {
      "pplColor": "Verde amarillento a incoloro ('verde pistacho')",
      "pleochroism": "Fuerte (Verde amarillento a amarillo verdoso)",
      "relief": "Alto positivo (n = 1.72 - 1.78)",
      "birefringence": 0.04,
      "birefringenceOrder": "3.er orden brillante ('ojo de pavo real' abigarrado)",
      "extinction": "Oblicua (0° - 5°)",
      "twinning": "Maclas laminares simples",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "clinozoisita",
    "name": "Clinozoisita",
    "englishName": "Clinozoisite",
    "aliases": [
      "clinozoisite"
    ],
    "formula": "Ca₂Al₃(SiO₄)(Si₂O₇)O(OH)",
    "group": "Sorosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.0 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto en {001}",
      "fracture": "Irregular",
      "density": "3.35",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Término sin hierro de la epidota, color gris verdoso claro.",
      "occurrencesEcuador": "Esquistos metamórficos cálcicos y skarns."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde muy pálido",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.70 - 1.73)",
      "birefringence": 0.008,
      "birefringenceOrder": "1.er orden bajo a colores anómalos azul Berlín",
      "extinction": "Oblicua baja",
      "twinning": "Maclas simples",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "zoisita",
    "name": "Zoisita",
    "englishName": "Zoisite",
    "aliases": [
      "thulite",
      "thulita",
      "tanzanite",
      "zoisite",
      "tanzanita"
    ],
    "formula": "Ca₂Al₃(SiO₄)(Si₂O₇)O(OH)",
    "group": "Sorosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.0 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto en {010}",
      "fracture": "Astillosa",
      "density": "3.35",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo ortorrómbico de clinozoisita, variedad azul tanzanita o verde thulita.",
      "occurrencesEcuador": "Eclogitas y anfibolitas metamórficas de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Alto positivo (n = 1.69 - 1.70)",
      "birefringence": 0.006,
      "birefringenceOrder": "Colores de interferencia anómalos azul medianoche o marrón",
      "extinction": "Recta paralela al clivaje",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "allanita",
    "name": "Allanita (Ortita)",
    "englishName": "Allanite",
    "aliases": [
      "ortita",
      "allanite",
      "orthite"
    ],
    "formula": "(Ce,Ca,Y)₂(Al,Fe)₃(SiO₄)(Si₂O₇)O(OH)",
    "group": "Sorosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5",
      "streak": "Parda",
      "luster": "Submetálico a resinoso",
      "cleavage": "Poco claro",
      "fracture": "Subconcoidea",
      "density": "4.00",
      "hclReaction": false,
      "magnetism": "Radiactivo débil",
      "diagnosticFeatures": "Epidota rica en tierras raras (Ce, La, Y), halos radiactivos en biotita.",
      "occurrencesEcuador": "Accesorio en granitos y pegmatitas de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Pardo oscuro a pardo rojizo (frecuente metamictización)",
      "pleochroism": "Fuerte (Pardo rojizo a pardo amarillento)",
      "relief": "Alto positivo (n = 1.73 - 1.80)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er a 2.° orden (o isótropo por radiación)",
      "extinction": "Oblicua",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "pumpellyita",
    "name": "Pumpellyita",
    "englishName": "Pumpellyite",
    "aliases": [
      "pumpellyite-mg",
      "pumpellyite-fe",
      "pumpellyite"
    ],
    "formula": "Ca₂Al₂Fe³⁺(SiO₄)(Si₂O₇)(OH)₂ · H₂O",
    "group": "Sorosilicatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5",
      "streak": "Blanca verdosa",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto {001}",
      "fracture": "Astillosa",
      "density": "3.20",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mineral diagnóstico de la facies prehnita-pumpellyita en metamorfismo de fondo oceánico.",
      "occurrencesEcuador": "Basaltos y lavas almohadilladas de la Formación Piñón y Macuchi."
    },
    "opticalProps": {
      "pplColor": "Verde azulado a verde pálido en abanicos radiados",
      "pleochroism": "Muy fuerte y diagnóstico (Verde azulado - Amarillo canario - Incoloro)",
      "relief": "Alto positivo (n = 1.68 - 1.71)",
      "birefringence": 0.014,
      "birefringenceOrder": "Colores de interferencia anómalos pardo tabaco o violeta",
      "extinction": "Oblicua (10° - 20°)",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "lawsonita",
    "name": "Lawsonita",
    "englishName": "Lawsonite",
    "aliases": [
      "lawsonite"
    ],
    "formula": "CaAl₂Si₂O₇(OH)₂ · H₂O",
    "group": "Sorosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Blanca",
      "luster": "Vítreo a graso",
      "cleavage": "Perfecto {010} y {110}",
      "fracture": "Irregular",
      "density": "3.09",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mineral índice clave de la facies esquistos azules (muy alta presión / baja temperatura).",
      "occurrencesEcuador": "Esquistos azules y metabasitas de alta presión en el Complejo Raspas."
    },
    "opticalProps": {
      "pplColor": "Incoloro y límpido en secciones tabulares",
      "pleochroism": "Débil (Incoloro a amarillento)",
      "relief": "Alto positivo (n = 1.66 - 1.68)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden vivo (Azul, amarillo brillante)",
      "extinction": "Recta paralela al clivaje prismático",
      "twinning": "Maclas polisintéticas en {110}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "hemimorfita",
    "name": "Hemimorfita (Calamina)",
    "englishName": "Hemimorphite",
    "aliases": [
      "calamina",
      "calamine",
      "hemimorphite"
    ],
    "formula": "Zn₄Si₂O₇(OH)₂ · H₂O",
    "group": "Sorosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "4.5 - 5.0",
      "streak": "Blanca",
      "luster": "Vítreo a diamantino",
      "cleavage": "Perfecto {110}",
      "fracture": "Subconcoidea",
      "density": "3.45",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena secundaria de zinc, cristales tabulares hemimórficos en crestas blancas.",
      "occurrencesEcuador": "Zona de oxidación supérgena de esfalerita."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.61 - 1.63)",
      "birefringence": 0.022,
      "birefringenceOrder": "2.° orden brillante",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "vesuvianita",
    "name": "Vesuvianita (Idocrasa)",
    "englishName": "Vesuvianite",
    "aliases": [
      "idocrase",
      "vesuvianite",
      "idocrasa"
    ],
    "formula": "Ca₁₉(Al,Mg,Fe)₁₃Si₁₈O₆₈(O,OH,F)₁₀",
    "group": "Sorosilicatos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Pobre en {110}",
      "fracture": "Subconcoidea",
      "density": "3.40",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales prismáticos tetragonales verde oliva o pardos en skarns de contacto.",
      "occurrencesEcuador": "Skarns cálcicos de metamorfismo térmico en Zamora y Nambija."
    },
    "opticalProps": {
      "pplColor": "Incoloro a amarillo verdoso pálido",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.70 - 1.72)",
      "birefringence": 0.005,
      "birefringenceOrder": "Colores anómalos azul Berlín o marrón tabaco",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "turmalina_chorlo",
    "name": "Turmalina (Chorlo)",
    "englishName": "Schorl",
    "aliases": [
      "black tourmaline",
      "tourmaline",
      "chorlo",
      "schorl",
      "turmalina negra"
    ],
    "formula": "NaFe²⁺₃Al₆(BO₃)₃Si₆O₁₈(OH)₄",
    "group": "Ciclosilicatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0 - 7.5",
      "streak": "Gris",
      "luster": "Vítreo a resinoso",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.20",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Prismas triangulares estriados longitudinalmente, color negro azabache.",
      "occurrencesEcuador": "Pegmatitas graníticas, greisens y vetas de cuarzo-turmalina en la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Pardo amarillento a verde azulado oscuro",
      "pleochroism": "Fuerte y diagnóstico (Máxima absorción a 90° respecto a la elongación)",
      "relief": "Medio a alto positivo (n = 1.63 - 1.66)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden brillante (Enmascarado por el color del mineral)",
      "extinction": "Recta paralela al prisma con elongación negativa",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "turmalina_elbaita",
    "name": "Turmalina (Elbaíta)",
    "englishName": "Elbaite",
    "aliases": [
      "elbaite",
      "rubelita",
      "tourmaline",
      "indicolite",
      "indicolita",
      "verdelite",
      "rubellite",
      "verdelita"
    ],
    "formula": "Na(Li,Al)₃Al₆(BO₃)₃Si₆O₁₈(OH)₄",
    "group": "Ciclosilicatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.05",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Variedades gemológicas: rubelita (rosa), verdelita (verde) y sandía (bicolor).",
      "occurrencesEcuador": "Pegmatitas zonadas de grano grueso."
    },
    "opticalProps": {
      "pplColor": "Rosa, verde o incoloro",
      "pleochroism": "Moderado a fuerte",
      "relief": "Medio positivo (n = 1.62 - 1.64)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden vivo",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "turmalina_dravita",
    "name": "Turmalina (Dravita)",
    "englishName": "Dravite",
    "aliases": [
      "tourmaline",
      "brown tourmaline",
      "dravite",
      "turmalina parda"
    ],
    "formula": "NaMg₃Al₆(BO₃)₃Si₆O₁₈(OH)₄",
    "group": "Ciclosilicatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.10",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Turmalina magnesiana parda a amarilla en mármoles y rocas metamórficas.",
      "occurrencesEcuador": "Mármoles dolomíticos y esquistos de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Pardo claro a incoloro",
      "pleochroism": "Fuerte",
      "relief": "Medio a alto positivo (n = 1.63 - 1.65)",
      "birefringence": 0.022,
      "birefringenceOrder": "2.° orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "berilo",
    "name": "Berilo (Esmeralda / Aguamarina)",
    "englishName": "Beryl",
    "aliases": [
      "aguamarina",
      "beryl",
      "esmeralda",
      "heliodoro",
      "aquamarine",
      "morganita",
      "emerald",
      "morganite"
    ],
    "formula": "Be₃Al₂Si₆O₁₈",
    "group": "Ciclosilicatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 7.5,
      "mohsRange": "7.5 - 8.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Imperfecto basal {0001}",
      "fracture": "Concoidea a irregular",
      "density": "2.75",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Prismas hexagonales verdes (esmeralda con Cr/V) o azul marino (aguamarina).",
      "occurrencesEcuador": "Pegmatitas berilíferas y vetas hidrotermales en esquistos."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde esmeralda o azul muy pálido",
      "pleochroism": "Débil (Verde azulado a verde amarillento)",
      "relief": "Bajo positivo (n = 1.57 - 1.60)",
      "birefringence": 0.006,
      "birefringenceOrder": "1.er orden bajo (Gris a blanco pajizo)",
      "extinction": "Recta paralela a la elongación con elongación negativa",
      "twinning": "Raras",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "cordierita",
    "name": "Cordierita (Iolita)",
    "englishName": "Cordierite",
    "aliases": [
      "dicroita",
      "cordierite",
      "iolite",
      "iolita"
    ],
    "formula": "(Mg,Fe)₂Al₄Si₅O₁₈",
    "group": "Ciclosilicatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "7.0 - 7.5",
      "streak": "Blanca",
      "luster": "Vítreo a graso",
      "cleavage": "Pobre {010}",
      "fracture": "Subconcoidea",
      "density": "2.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul violeta a grisáceo, pleocroísmo azul/amarillo, alteración a pinita.",
      "occurrencesEcuador": "Cornubianitas y gneises de alta T en la Cordillera Real (Unidad Agoyán)."
    },
    "opticalProps": {
      "pplColor": "Incoloro con halos pleocroicos amarillos alrededor de circones",
      "pleochroism": "Débil en lámina (Azul pálido a amarillo)",
      "relief": "Bajo (n = 1.53 - 1.55, n ≈ bálsamo)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Gris a blanco)",
      "extinction": "Recta",
      "twinning": "Maclas cíclicas en sectores radiales a 120° (pseudo-hexagonales) y pinita",
      "opticalSign": "Biaxial (-/+)"
    }
  },
  {
    "id": "axinita",
    "name": "Axinita",
    "englishName": "Axinite",
    "aliases": [
      "axinite",
      "axinite-(fe)"
    ],
    "formula": "(Ca,Fe,Mn)₃Al₂BO₃Si₄O₁₂(OH)",
    "group": "Ciclosilicatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno {100}",
      "fracture": "Concoidea",
      "density": "3.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales afilados en forma de hacha de color pardo clavo a violeta en skarns.",
      "occurrencesEcuador": "Zonas de contacto metasomático con aporte de boro."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo violeta pálido",
      "pleochroism": "Moderado (Violeta - Pardo - Amarillo)",
      "relief": "Alto positivo (n = 1.67 - 1.69)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden brillante",
      "extinction": "Oblicua",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "benitoita",
    "name": "Benitoíta",
    "englishName": "Benitoite",
    "aliases": [
      "benitoite"
    ],
    "formula": "BaTiSi₃O₉",
    "group": "Ciclosilicatos",
    "crystalSystem": "Hexagonal / Trigonal",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Pobre",
      "fracture": "Concoidea",
      "density": "3.65",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Ciclosilicato azul zafiro brillante con fuerte fluorescencia azul bajo UV de onda corta.",
      "occurrencesEcuador": "Vetas de serpentinita con natrolita de alta presión."
    },
    "opticalProps": {
      "pplColor": "Azul profundo a incoloro",
      "pleochroism": "Extremadamente fuerte (Azul zafiro a incoloro)",
      "relief": "Alto positivo (n = 1.75 - 1.80)",
      "birefringence": 0.046,
      "birefringenceOrder": "3.er orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "sugilita",
    "name": "Sugilita",
    "englishName": "Sugilite",
    "aliases": [
      "sugilite",
      "luvulita"
    ],
    "formula": "KNa₂Li₃(Fe,Mn,Al)₂Si₁₂O₃₀",
    "group": "Ciclosilicatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "5.5 - 6.5",
      "streak": "Blanca",
      "luster": "Céreo a vítreo",
      "cleavage": "Pobre",
      "fracture": "Irregular",
      "density": "2.74",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color púrpura a magenta intenso muy llamativo en yacimientos de manganeso.",
      "occurrencesEcuador": "Metamorfismo de depósitos sedimentarios de manganeso."
    },
    "opticalProps": {
      "pplColor": "Violeta a incoloro",
      "pleochroism": "Marcado",
      "relief": "Medio positivo (n = 1.60)",
      "birefringence": 0.005,
      "birefringenceOrder": "1.er orden bajo",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "eudialita",
    "name": "Eudialita",
    "englishName": "Eudialyte",
    "aliases": [
      "eudialyte"
    ],
    "formula": "Na₁₅Ca₆Fe₃Zr₃Si(Si₂₅O₇₃)(O,OH,H₂O)₃(Cl,OH)₂",
    "group": "Ciclosilicatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Imperfecto",
      "fracture": "Irregular",
      "density": "2.90",
      "hclReaction": true,
      "magnetism": "Radiactivo débil",
      "diagnosticFeatures": "Color rojo carmín a rosa frambuesa en complejos ígneos alcalinos peralcalinos.",
      "occurrencesEcuador": "Sienitas nefelínicas y pegmatitas alcalinas."
    },
    "opticalProps": {
      "pplColor": "Rosa carmín a incoloro",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.59 - 1.61)",
      "birefringence": 0.003,
      "birefringenceOrder": "1.er orden muy bajo (Gris plomo)",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "pirita",
    "name": "Pirita",
    "englishName": "Pyrite",
    "aliases": [
      "oro de los tontos",
      "iron pyrites",
      "fools gold",
      "pyrite"
    ],
    "formula": "FeS₂",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Negra verdosa",
      "luster": "Metálico brillante",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea a irregular",
      "density": "5.02",
      "hclReaction": false,
      "magnetism": "Paramagnético débil",
      "diagnosticFeatures": "Color amarillo latón brillante, dureza 6.5 (raya el vidrio), cristales cúbicos estriados.",
      "occurrencesEcuador": "Diseminada en pórfidos de Cu (Mirador, Cascabel), VMS Macuchi y vetas auríferas."
    },
    "opticalProps": {
      "pplColor": "Opaco (Oro amarillento brillante en luz reflejada pulida)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida (Completamente negro)",
      "extinction": "Opaco",
      "twinning": "Macla de la Cruz de Hierro",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "marcasita",
    "name": "Marcasita",
    "englishName": "Marcasite",
    "aliases": [
      "white iron pyrites",
      "marcasite"
    ],
    "formula": "FeS₂",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Gris oscura a negra",
      "luster": "Metálico brillante",
      "cleavage": "Bueno en {101}",
      "fracture": "Irregular",
      "density": "4.89",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color amarillo bronce pálido, cristales tabulares en cresta de gallo, se oxida rápido.",
      "occurrencesEcuador": "Depósitos epitermales de baja T y sedimentos carbonosos."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco amarillento en luz reflejada con fuerte anisotropía)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas en cresta de gallo o punta de lanza",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "pirrotina",
    "name": "Pirrotina",
    "englishName": "Pyrrhotite",
    "aliases": [
      "pirrotita",
      "magnetic pyrites",
      "pyrrhotite"
    ],
    "formula": "Fe₁₋ₓS (x=0-0.2)",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico / Hexagonal",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "3.5 - 4.5",
      "streak": "Negra grisácea",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Irregular",
      "density": "4.60",
      "hclReaction": false,
      "magnetism": "Fuertemente magnético",
      "diagnosticFeatures": "Color bronce marrón magnético (se atrae directamente al imán de campo).",
      "occurrencesEcuador": "Yacimientos magmáticos de sulfuros de Ni-Cu y skarns de alta T."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo bronce cremoso en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas laminares",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "calcopirita",
    "name": "Calcopirita",
    "englishName": "Chalcopyrite",
    "aliases": [
      "copper pyrites",
      "mena de cobre",
      "chalcopyrite"
    ],
    "formula": "CuFeS₂",
    "group": "Sulfuros",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Negra verdosa",
      "luster": "Metálico",
      "cleavage": "Pobre",
      "fracture": "Concoidea",
      "density": "4.20",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Mena mayor de cobre, color amarillo latón dorado más oscuro que pirita, dureza 3.5.",
      "occurrencesEcuador": "Mena primaria en pórfidos cupríferos: Mirador, Cascabel, Warintza, Chaucha."
    },
    "opticalProps": {
      "pplColor": "Opaco (Amarillo latón vivo en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas polisintéticas en red",
      "opticalSign": "Anisótropo metálico débil"
    }
  },
  {
    "id": "covelina",
    "name": "Covelina (Covelita)",
    "englishName": "Covellite",
    "aliases": [
      "covellita",
      "covellina",
      "covellite"
    ],
    "formula": "CuS",
    "group": "Sulfuros",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.0",
      "streak": "Gris oscura a negra",
      "luster": "Metálico a submetálico",
      "cleavage": "Perfecto basal {0001}",
      "fracture": "Micácea",
      "density": "4.65",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul añil a azul medianoche iridiscente púrpura brillante, dureza 1.5-2.",
      "occurrencesEcuador": "Zona de enriquecimiento supérgeno de pórfidos de cobre."
    },
    "opticalProps": {
      "pplColor": "Opaco (Azul profundo con bireflectancia extrema en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Anisótropo metálico extremo"
    }
  },
  {
    "id": "calcosina",
    "name": "Calcosina (Calcosita)",
    "englishName": "Chalcocite",
    "aliases": [
      "chalcocite",
      "calcosita",
      "copper glance"
    ],
    "formula": "Cu₂S",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico / Hexagonal",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Gris plomo oscura",
      "luster": "Metálico",
      "cleavage": "Poco claro",
      "fracture": "Concoidea",
      "density": "5.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena rica de cobre (80% Cu), color gris plomo brillante, sectil (se corta con cuchillo).",
      "occurrencesEcuador": "Mantos de enriquecimiento supérgeno secundario en depósitos de cobre."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco azulado en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas laminares",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "bornita",
    "name": "Bornita ('Pecho de paloma')",
    "englishName": "Bornite",
    "aliases": [
      "peacock ore",
      "bornite",
      "erubescita",
      "pecho de paloma"
    ],
    "formula": "Cu₅FeS₄",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0",
      "streak": "Negra grisácea",
      "luster": "Metálico vívido",
      "cleavage": "Pobre",
      "fracture": "Concoidea",
      "density": "5.07",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Color pardo bronce en fractura fresca que se cubre de pátina iridiscente púrpura/azul.",
      "occurrencesEcuador": "Zona potásica de pórfidos de cobre (Mirador, Cascabel) y skarns de cobre."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo rosado / canela en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Intercrecimientos mirmekíticos con calcopirita",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "esfalerita",
    "name": "Esfalerita (Blenda)",
    "englishName": "Sphalerite",
    "aliases": [
      "zinc blende",
      "blackjack",
      "marmatita",
      "sphalerite",
      "blenda"
    ],
    "formula": "(Zn,Fe)S",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Parda a amarilla clara",
      "luster": "Resinoso a adamantino",
      "cleavage": "Perfecto en seis direcciones {110}",
      "fracture": "Concoidea",
      "density": "4.05",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena mayor de zinc, brillo resinoso / diamantino, raya marrón clara, 6 clivajes.",
      "occurrencesEcuador": "VMS Macuchi, vetas polimetálicas de San Bartolomé, Portovelo y Chordelég."
    },
    "opticalProps": {
      "pplColor": "Pardo amarillento, rojizo a incoloro (translúcido en bordes finos)",
      "pleochroism": "Nulo",
      "relief": "Extremadamente alto positivo (n = 2.37 - 2.47)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo (Negro absoluto en XPL, salvo reflexiones internas)",
      "extinction": "Isótropo",
      "twinning": "Maclas polisintéticas en {111}",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "wurtzita",
    "name": "Wurtzita",
    "englishName": "Wurtzite",
    "aliases": [
      "wurtzite"
    ],
    "formula": "(Zn,Fe)S",
    "group": "Sulfuros",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Parda",
      "luster": "Resinoso a adamantino",
      "cleavage": "Bueno {1010}",
      "fracture": "Irregular",
      "density": "4.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo hexagonal de alta T de ZnS, hábito en pirámides o columnas.",
      "occurrencesEcuador": "Vetas hidrotermales polimetálicas de media a baja T."
    },
    "opticalProps": {
      "pplColor": "Pardo claro a rojizo",
      "pleochroism": "Débil",
      "relief": "Muy alto positivo (n = 2.35)",
      "birefringence": 0.022,
      "birefringenceOrder": "2.° orden (Enmascarado por reflexiones internas)",
      "extinction": "Recta",
      "twinning": "Maclas laminares",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "galena",
    "name": "Galena",
    "englishName": "Galena",
    "aliases": [
      "mena de plomo",
      "lead glance",
      "galena"
    ],
    "formula": "PbS",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Gris plomo",
      "luster": "Metálico muy brillante",
      "cleavage": "Perfecto cúbico en tres direcciones a 90°",
      "fracture": "Escalonada",
      "density": "7.58",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena principal de plomo, color gris plomo, alta densidad (7.6), clivaje cúbico perfecto.",
      "occurrencesEcuador": "Vetas hidrotermales polimetálicas Pb-Zn-Ag de San Bartolomé, Portovelo, Pilzhum."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco puro brillante con hoyos triangulares de clivaje en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas de penetración",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "molibdenita",
    "name": "Molibdenita",
    "englishName": "Molybdenite",
    "aliases": [
      "moly",
      "molybdenite"
    ],
    "formula": "MoS₂",
    "group": "Sulfuros",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 1.0,
      "mohsRange": "1.0 - 1.5",
      "streak": "Gris azulada a verdosa",
      "luster": "Metálico",
      "cleavage": "Perfecto basal {0001} (hojuelas flexibles)",
      "fracture": "Micácea",
      "density": "4.70",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 1-1.5, raya gris verdosa en porcelana (la distingue del grafito), tacto untuoso.",
      "occurrencesEcuador": "Vetas de cuarzo en stockwork de pórfidos de Cu-Mo: Chaucha, Cascabel, Fierro Urco."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco grisáceo con bireflectancia extrema en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Anisótropo metálico extremo"
    }
  },
  {
    "id": "cinabrio",
    "name": "Cinabrio",
    "englishName": "Cinnabar",
    "aliases": [
      "bermellon",
      "cinnabar",
      "vermilion"
    ],
    "formula": "HgS",
    "group": "Sulfuros",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Rojo escarlata",
      "luster": "Diamantino a mate",
      "cleavage": "Perfecto {1010}",
      "fracture": "Astillosa",
      "density": "8.10",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rojo escarlata bermellón, raya roja viva brillante, densidad muy alta (8.1).",
      "occurrencesEcuador": "Vetas epitermales de baja T en Cuenca de Azogues y campos geotérmicos."
    },
    "opticalProps": {
      "pplColor": "Rojo escarlata profundo a rubí",
      "pleochroism": "Débil",
      "relief": "Extremadamente alto positivo (n = 2.90 - 3.25)",
      "birefringence": 0.35,
      "birefringenceOrder": "Extremo (Enmascarado por el color rojo del mineral)",
      "extinction": "Recta",
      "twinning": "Maclas laminares",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "estibina",
    "name": "Estibina (Antimonita)",
    "englishName": "Stibnite",
    "aliases": [
      "antimony glance",
      "antimonita",
      "stibnite"
    ],
    "formula": "Sb₂S₃",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0",
      "streak": "Gris plomo",
      "luster": "Metálico brillante",
      "cleavage": "Perfecto en {010} con estriaciones",
      "fracture": "Subconcoidea",
      "density": "4.63",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales prismáticos aciculares radiados estriados, se dobla con los dedos.",
      "occurrencesEcuador": "Vetas epitermales de baja temperatura en Loja y Azuay."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco en luz reflejada con fuerte anisotropía)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas de deformación",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "arsenopirita",
    "name": "Arsenopirita (Mispickel)",
    "englishName": "Arsenopyrite",
    "aliases": [
      "mispickel",
      "arsenopyrite"
    ],
    "formula": "FeAsS",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Negra grisácea",
      "luster": "Metálico brillante",
      "cleavage": "Bueno en {101}",
      "fracture": "Irregular",
      "density": "6.07",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Color blanco plateado a gris acero, olor a ajo (arsénico) al ser golpeada con martillo.",
      "occurrencesEcuador": "Vetas auríferas hidrotermales de Portovelo, Nambija y Ponce Enríquez."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco puro con tono azulado en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas en punta de lanza o cruz",
      "opticalSign": "Anisótropo metálico fuerte"
    }
  },
  {
    "id": "rejalgar",
    "name": "Rejalgar",
    "englishName": "Realgar",
    "aliases": [
      "realgar"
    ],
    "formula": "As₄S₄",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.0",
      "streak": "Rojo anaranjada",
      "luster": "Resinoso a graso",
      "cleavage": "Bueno en {010}",
      "fracture": "Concoidea",
      "density": "3.56",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rojo rubí a anaranjado, se degrada a polvo amarillo (pararejalgar) bajo la luz.",
      "occurrencesEcuador": "Vetas epitermales y emanaciones de fumarolas volcánicas."
    },
    "opticalProps": {
      "pplColor": "Rojo anaranjado transparente",
      "pleochroism": "Moderado",
      "relief": "Muy alto positivo (n = 2.53 - 2.68)",
      "birefringence": 0.15,
      "birefringenceOrder": "Extremo",
      "extinction": "Oblicua (11°)",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "oropimente",
    "name": "Oropimente",
    "englishName": "Orpiment",
    "aliases": [
      "orpiment"
    ],
    "formula": "As₂S₃",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.0",
      "streak": "Amarillo limón",
      "luster": "Perlado a resinoso",
      "cleavage": "Perfecto en {010} (hojuelas flexibles)",
      "fracture": "Micácea",
      "density": "3.49",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color amarillo limón a dorado brillante, láminas flexibles, olor a azufre al calentar.",
      "occurrencesEcuador": "Depósitos epitermales de baja T y fumarolas volcánicas andinas."
    },
    "opticalProps": {
      "pplColor": "Amarillo limón a oro",
      "pleochroism": "Fuerte (Amarillo claro a amarillo verdoso)",
      "relief": "Muy alto positivo (n = 2.40 - 3.02)",
      "birefringence": 0.6,
      "birefringenceOrder": "Extremo",
      "extinction": "Paralela al clivaje",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "bismutina",
    "name": "Bismutina",
    "englishName": "Bismuthinite",
    "aliases": [
      "bismuthinite",
      "bismuth glance"
    ],
    "formula": "Bi₂S₃",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0",
      "streak": "Gris plomo",
      "luster": "Metálico brillante",
      "cleavage": "Perfecto en {010}",
      "fracture": "Astillosa",
      "density": "6.78",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena mayor de bismuto, cristales aciculares radiados gris plomo brillante.",
      "occurrencesEcuador": "Vetas hidrotermales de alta temperatura en Nambija y Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco cremoso en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas de deformación",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "cobaltita",
    "name": "Cobaltita",
    "englishName": "Cobaltite",
    "aliases": [
      "cobalt glance",
      "cobaltite"
    ],
    "formula": "CoAsS",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5",
      "streak": "Negra grisácea",
      "luster": "Metálico brillante",
      "cleavage": "Perfecto cúbico {001}",
      "fracture": "Irregular",
      "density": "6.33",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Color blanco plateado con tinte rosado rojizo, cristales cúbicos o piritoédricos.",
      "occurrencesEcuador": "Vetas hidrotermales de cobalto-níquel."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco con tinte rosado en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas complejas",
      "opticalSign": "Anisótropo metálico débil"
    }
  },
  {
    "id": "tetraedrita",
    "name": "Tetraedrita",
    "englishName": "Tetrahedrite",
    "aliases": [
      "gray copper",
      "cobre gris",
      "freibergita",
      "tetrahedrite",
      "freibergite"
    ],
    "formula": "(Cu,Fe)₁₂Sb₄S₁₃",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Negra a pardo rojiza",
      "luster": "Metálico a submetálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Subconcoidea",
      "density": "4.95",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de cobre y plata ('cobre gris'), cristales tetraédricos distintivos.",
      "occurrencesEcuador": "Vetas polimetálicas epitermales de San Bartolomé y Pilzhum."
    },
    "opticalProps": {
      "pplColor": "Opaco (Gris oliva con reflexiones internas rojo rubí)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas de penetración tetraédrica",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "tennantita",
    "name": "Tennantita",
    "englishName": "Tennantite",
    "aliases": [
      "tennantite",
      "cobre gris arsenical"
    ],
    "formula": "(Cu,Fe)₁₂As₄S₁₃",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Negra a pardo rojiza",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Subconcoidea",
      "density": "4.62",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Término con arsénico de la serie tetraedrita-tennantita, color gris acero.",
      "occurrencesEcuador": "Epitermales de alta y media sulfuración en la Cordillera Occidental."
    },
    "opticalProps": {
      "pplColor": "Opaco (Gris verdoso en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas tetraédricas",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "enargita",
    "name": "Enargita",
    "englishName": "Enargite",
    "aliases": [
      "guayacanita",
      "enargite"
    ],
    "formula": "Cu₃AsS₄",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0",
      "streak": "Negra grisácea",
      "luster": "Metálico brillante",
      "cleavage": "Perfecto en {110}",
      "fracture": "Irregular",
      "density": "4.45",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color gris acero a negro con tinte violeta, mineral clave de alta sulfuración.",
      "occurrencesEcuador": "Mineral diagnóstico en yacimientos epitermales de Au-Cu de alta sulfuración (Quimsacocha)."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo grisáceo con fuerte anisotropía)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas polisintéticas",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "proustita",
    "name": "Proustita ('Plata roja clara')",
    "englishName": "Proustite",
    "aliases": [
      "plata roja clara",
      "light ruby silver",
      "proustite"
    ],
    "formula": "Ag₃AsS₃",
    "group": "Sulfuros",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Rojo bermellón",
      "luster": "Diamantino a submetálico",
      "cleavage": "Bueno en {1011}",
      "fracture": "Concoidea",
      "density": "5.57",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena rica de plata, color rojo rubí translúcido ('plata roja clara'), raya roja viva.",
      "occurrencesEcuador": "Vetas de plata de San Bartolomé y Pilzhum en Azuay y Cañar."
    },
    "opticalProps": {
      "pplColor": "Rojo rubí intenso a bermellón",
      "pleochroism": "Fuerte",
      "relief": "Extremadamente alto positivo (n = 2.79 - 3.08)",
      "birefringence": 0.29,
      "birefringenceOrder": "Extremo",
      "extinction": "Recta",
      "twinning": "Maclas laminares",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "pirargirita",
    "name": "Pirargirita ('Plata roja oscura')",
    "englishName": "Pyrargyrite",
    "aliases": [
      "pyrargyrite",
      "dark ruby silver",
      "plata roja oscura"
    ],
    "formula": "Ag₃SbS₃",
    "group": "Sulfuros",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Rojo púrpura",
      "luster": "Diamantino a metálico",
      "cleavage": "Bueno en {1011}",
      "fracture": "Concoidea",
      "density": "5.85",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de plata, color rojo púrpura oscuro a gris plomo, raya rojo púrpura.",
      "occurrencesEcuador": "Zonas superiores de vetas polimetálicas de plata en Cañar y Azuay."
    },
    "opticalProps": {
      "pplColor": "Rojo rubí oscuro a rojo sangre",
      "pleochroism": "Fuerte",
      "relief": "Extremadamente alto positivo (n = 2.88 - 3.08)",
      "birefringence": 0.2,
      "birefringenceOrder": "Extremo",
      "extinction": "Recta",
      "twinning": "Maclas laminares",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "pentlandita",
    "name": "Pentlandita",
    "englishName": "Pentlandite",
    "aliases": [
      "pentlandite",
      "nickel ore",
      "mena de niquel"
    ],
    "formula": "(Fe,Ni)₉S₈",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Negra verdosa",
      "luster": "Metálico brillante",
      "cleavage": "Parting octaédrico {111}",
      "fracture": "Concoidea",
      "density": "4.80",
      "hclReaction": false,
      "magnetism": "No magnético (lo diferencia de pirrotina)",
      "diagnosticFeatures": "Mena principal de níquel en el mundo, color bronce amarillento, intercrecida en pirrotina.",
      "occurrencesEcuador": "Yacimientos magmáticos de sulfuros de Ni-Cu en rocas ultramáficas."
    },
    "opticalProps": {
      "pplColor": "Opaco (Amarillo cremoso brillante en luz reflejada pulida)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Lamelas de exsolución en 'llama' dentro de pirrotina",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "millerita",
    "name": "Millerita ('Piritas capilares')",
    "englishName": "Millerite",
    "aliases": [
      "millerite",
      "capillary pyrites"
    ],
    "formula": "NiS",
    "group": "Sulfuros",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.0 - 3.5",
      "streak": "Negra verdosa",
      "luster": "Metálico brillante",
      "cleavage": "Perfecto romboédrico {1011}",
      "fracture": "Irregular",
      "density": "5.50",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Agujas capilares finísimas doradas radiadas en cavidades de dolomías y serpentinitas.",
      "occurrencesEcuador": "Vetas de baja temperatura asociadas a rocas máficas."
    },
    "opticalProps": {
      "pplColor": "Opaco (Amarillo brillante con fuerte anisotropía en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Fibras delgadas",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "niquelina",
    "name": "Niquelina (Niccolita)",
    "englishName": "Nickeline",
    "aliases": [
      "nickeline",
      "niccolite",
      "copper nickel"
    ],
    "formula": "NiAs",
    "group": "Sulfuros",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Negra parduzca",
      "luster": "Metálico brillante",
      "cleavage": "Imperfecto",
      "fracture": "Concoidea",
      "density": "7.78",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rojo cobre pálido muy característico que se empaña a verde (annabergita).",
      "occurrencesEcuador": "Vetas hidrotermales de níquel-cobalto-plata."
    },
    "opticalProps": {
      "pplColor": "Opaco (Rosa amarillento brillante con fuerte pleocroísmo reflectivo)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas de contacto",
      "opticalSign": "Anisótropo metálico fuerte"
    }
  },
  {
    "id": "skutterudita",
    "name": "Skutterudita (Esmaltina)",
    "englishName": "Skutterudite",
    "aliases": [
      "skutterudite",
      "esmaltina",
      "smaltite"
    ],
    "formula": "(Co,Ni,Fe)As₃",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Negra grisácea",
      "luster": "Metálico brillante",
      "cleavage": "Bueno {100} y {111}",
      "fracture": "Concoidea",
      "density": "6.50",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de cobalto y níquel, color blanco estaño brillante, cristales cúbicos y octaédricos.",
      "occurrencesEcuador": "Vetas hidrotermales de alta temperatura de Co-Ni-As."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco puro brillante en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Zonación concéntrica",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "cubanita",
    "name": "Cubanita",
    "englishName": "Cubanite",
    "aliases": [
      "chalmersita",
      "cubanite"
    ],
    "formula": "CuFe₂S₃",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5",
      "streak": "Negra",
      "luster": "Metálico",
      "cleavage": "Pobre",
      "fracture": "Concoidea",
      "density": "4.10",
      "hclReaction": false,
      "magnetism": "Fuertemente ferromagnético",
      "diagnosticFeatures": "Color amarillo bronce magnético, lamelas de exsolución en calcopirita.",
      "occurrencesEcuador": "Yacimientos magmáticos y skarns de alta temperatura."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo amarillento en luz reflejada con anisotropía fuerte)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Lamelas tabulares en calcopirita",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "boulangerita",
    "name": "Boulangerita",
    "englishName": "Boulangerite",
    "aliases": [
      "boulangerite",
      "plumocita"
    ],
    "formula": "Pb₅Sb₄S₁₁",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Gris plomo",
      "luster": "Metálico",
      "cleavage": "Bueno {100}",
      "fracture": "Astillosa",
      "density": "6.23",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Sulfosal de plomo en agregados plumosos o aciculares afelpados ('plumocita').",
      "occurrencesEcuador": "Vetas hidrotermales polimetálicas de plomo-antimonio."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco azulado en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Agregados fibrosos",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "jamesonita",
    "name": "Jamesonita ('Mineral de pluma')",
    "englishName": "Jamesonite",
    "aliases": [
      "jamesonite",
      "feather ore"
    ],
    "formula": "Pb₄FeSb₆S₁₄",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Gris plomo",
      "luster": "Metálico",
      "cleavage": "Bueno {010}",
      "fracture": "Astillosa",
      "density": "5.63",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agujas finísimas quebradizas gris plomo en masa plumosa ('mineral de pluma').",
      "occurrencesEcuador": "Vetas polimetálicas epitermales de baja a media temperatura."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas laminares",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "bournonita",
    "name": "Bournonita ('Rueda de carro')",
    "englishName": "Bournonite",
    "aliases": [
      "bournonite",
      "mineral en rueda de carro",
      "endellionita",
      "cogwheel ore"
    ],
    "formula": "PbCuSbS₃",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Gris acero",
      "luster": "Metálico",
      "cleavage": "Imperfecto",
      "fracture": "Concoidea",
      "density": "5.83",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Sulfosal de Pb-Cu-Sb con maclas cruciformes repetidas en forma de 'rueda dentada' (cogwheel).",
      "occurrencesEcuador": "Vetas hidrotermales de media temperatura en San Bartolomé y Azuay."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco grisáceo con maclas en cruz características en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas polisintéticas en cruz a 90° ('rueda de engranaje')",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "estannita",
    "name": "Estannita ('Pirita de estaño')",
    "englishName": "Stannite",
    "aliases": [
      "tin pyrites",
      "pirita de estano",
      "stannite"
    ],
    "formula": "Cu₂FeSnS₄",
    "group": "Sulfuros",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0",
      "streak": "Negra",
      "luster": "Metálico",
      "cleavage": "Pobre",
      "fracture": "Irregular",
      "density": "4.40",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de estaño y cobre, color gris acero con tinte oliva pardo, asociada a casiterita.",
      "occurrencesEcuador": "Vetas hidrotermales de estaño-plata."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo oliváceo en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas polisintéticas",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "germanita",
    "name": "Germanita",
    "englishName": "Germanite",
    "aliases": [
      "germanite"
    ],
    "formula": "Cu₁₃Fe₂Ge₂S₁₆",
    "group": "Sulfuros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0",
      "streak": "Negra",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "4.50",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Principal mineral portador de germanio, color pardo rojizo violáceo metálico.",
      "occurrencesEcuador": "Depósitos polimetálicos hidrotermales complejos de Cu-Pb-Zn."
    },
    "opticalProps": {
      "pplColor": "Opaco (Rosa pardo en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "polibasita",
    "name": "Polibasita",
    "englishName": "Polybasite",
    "aliases": [
      "polybasite"
    ],
    "formula": "(Ag,Cu)₆(Sb,As)₂S₇(Ag,Cu)₉S₄",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico / Trigonal",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Negra rojiza",
      "luster": "Metálico a diamantino",
      "cleavage": "Imperfecto basal",
      "fracture": "Concoidea",
      "density": "6.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Sulfosal rica en plata (~70% Ag), tablas hexagonales pseudo-trigonales negras.",
      "occurrencesEcuador": "Vetas epitermales de plata de alta ley en San Bartolomé y Pilzhum."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco cremoso con reflexiones internas rojo sangre)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas polisintéticas",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "stephanita",
    "name": "Stephanita ('Plata negra')",
    "englishName": "Stephanite",
    "aliases": [
      "stephanite",
      "black silver",
      "plata agria"
    ],
    "formula": "Ag₅SbS₄",
    "group": "Sulfuros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.0 - 2.5",
      "streak": "Negra hierro",
      "luster": "Metálico",
      "cleavage": "Poco claro",
      "fracture": "Subconcoidea",
      "density": "6.28",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Sulfosal rica en plata (68% Ag), cristales prismáticos cortos negros quebradizos ('plata agria').",
      "occurrencesEcuador": "Zonas enriquecidas en plata de yacimientos epitermales andinos."
    },
    "opticalProps": {
      "pplColor": "Opaco (Gris blanco en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas pseudohexagonales",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "calaverita",
    "name": "Calaverita (Telururo de oro)",
    "englishName": "Calaverite",
    "aliases": [
      "calaverite",
      "telururo de oro",
      "gold telluride"
    ],
    "formula": "AuTe₂",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Gris amarillenta",
      "luster": "Metálico brillante",
      "cleavage": "Sin exfoliación",
      "fracture": "Subconcoidea",
      "density": "9.24",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena mayor de telururo de oro (43% Au), color blanco latón plateado brillante.",
      "occurrencesEcuador": "Vetas epitermales de oro-telurio en la Cordillera Occidental."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco amarillento cremoso de altísima reflectancia en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas polisintéticas finas",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "hessita",
    "name": "Hessita (Telururo de plata)",
    "englishName": "Hessite",
    "aliases": [
      "telururo de plata",
      "hessite",
      "silver telluride"
    ],
    "formula": "Ag₂Te",
    "group": "Sulfuros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.0 - 2.5",
      "streak": "Gris plomo",
      "luster": "Metálico",
      "cleavage": "Poco claro",
      "fracture": "Séctil",
      "density": "8.40",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Telururo de plata (63% Ag), color gris plomo oscuro, muy blando y séctil.",
      "occurrencesEcuador": "Vetas epitermales de oro y plata de media a baja sulfuración."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo anaranjado pálido en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas laminares complejas",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "magnetita",
    "name": "Magnetita",
    "englishName": "Magnetite",
    "aliases": [
      "lodestone",
      "magnetite",
      "oxido de hierro",
      "piedra iman"
    ],
    "formula": "Fe³⁺₂Fe²⁺O₄",
    "group": "Óxidos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "5.5 - 6.5",
      "streak": "Negra",
      "luster": "Metálico brillante",
      "cleavage": "Sin exfoliación (parting octaédrico)",
      "fracture": "Subconcoidea",
      "density": "5.18",
      "hclReaction": false,
      "magnetism": "Fuertemente ferromagnético",
      "diagnosticFeatures": "Fuertemente atraída por el imán, cristales octaédricos negros, raya negra.",
      "occurrencesEcuador": "Formación ferrífera de skarns, arenas negras de Esmeraldas y rocas ígneas máficas."
    },
    "opticalProps": {
      "pplColor": "Opaco (Gris parduzco en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Macla de la Espinela en {111}",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "hematita",
    "name": "Hematita (Especularita)",
    "englishName": "Hematite",
    "aliases": [
      "specularite",
      "hematite",
      "especularita",
      "oligisto",
      "bloodstone"
    ],
    "formula": "Fe₂O₃",
    "group": "Óxidos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.5",
      "streak": "Rojo cereza a pardo rojiza",
      "luster": "Metálico a terroso",
      "cleavage": "Sin exfoliación",
      "fracture": "Irregular a concoidea",
      "density": "5.26",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Raya rojo cereza característica (100% diagnóstica), hábito especular o terroso.",
      "occurrencesEcuador": "Vetas hidrotermales de Macuchi, formaciones bandeadas y skarns de Zamora."
    },
    "opticalProps": {
      "pplColor": "Opaco a rojo sangre en bordes extremadamente delgados",
      "pleochroism": "Débil",
      "relief": "Extremadamente alto positivo (n = 2.94 - 3.22)",
      "birefringence": 0.28,
      "birefringenceOrder": "Extremo",
      "extinction": "Recta",
      "twinning": "Maclas polisintéticas en {1011}",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "ilmenita",
    "name": "Ilmenita",
    "englishName": "Ilmenite",
    "aliases": [
      "ilmenite",
      "titaniferous iron ore"
    ],
    "formula": "Fe²⁺TiO₃",
    "group": "Óxidos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Negra a pardo rojiza",
      "luster": "Metálico a submetálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "4.72",
      "hclReaction": false,
      "magnetism": "Débilmente magnético",
      "diagnosticFeatures": "Mena de titanio, color negro hierro, débilmente magnética, lamelas en magnetita.",
      "occurrencesEcuador": "Arenas negras costeras de Muisne y Esmeraldas, y gabros máficos."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo rosado en luz reflejada con marcada anisotropía)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas laminares y lamelas de exsolución de hematita",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "rutilo",
    "name": "Rutilo",
    "englishName": "Rutile",
    "aliases": [
      "venus hair",
      "cabellos de venus",
      "rutile"
    ],
    "formula": "TiO₂",
    "group": "Óxidos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0 - 6.5",
      "streak": "Pardo rojiza a amarilla",
      "luster": "Diamantino a submetálico",
      "cleavage": "Bueno en {110}",
      "fracture": "Concoidea",
      "density": "4.23",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agujas aciculares finas 'cabellos de Venus' en cuarzo, brillo diamantino.",
      "occurrencesEcuador": "Agujas dentro de cuarzo rutilado y accesorio en esquistos de alta presión."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo a amarillo dorado límpido",
      "pleochroism": "Débil a moderado",
      "relief": "Extremadamente alto positivo (n = 2.61 - 2.90)",
      "birefringence": 0.287,
      "birefringenceOrder": "Órdenes superiores extremos (Blanco de orden superior)",
      "extinction": "Recta paralela al prisma con elongación positiva",
      "twinning": "Maclas geniculadas en codo a 65° y maclas en corazón",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "anatasa",
    "name": "Anatasa",
    "englishName": "Anatase",
    "aliases": [
      "octahedrite",
      "anatase"
    ],
    "formula": "TiO₂",
    "group": "Óxidos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Diamantino",
      "cleavage": "Perfecto {001} y {101}",
      "fracture": "Subconcoidea",
      "density": "3.90",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo tetragonal de baja T de TiO2, cristales bipiramidales afilados azules o pardos.",
      "occurrencesEcuador": "Vetas de tipo alpino y alteración de titanita en rocas metamórficas."
    },
    "opticalProps": {
      "pplColor": "Pardo a azul índigo",
      "pleochroism": "Moderado",
      "relief": "Extremadamente alto (n = 2.49 - 2.56)",
      "birefringence": 0.07,
      "birefringenceOrder": "Órdenes muy altos",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "casiterita",
    "name": "Casiterita",
    "englishName": "Cassiterite",
    "aliases": [
      "tinstone",
      "cassiterite",
      "piedra de estano"
    ],
    "formula": "SnO₂",
    "group": "Óxidos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.0 - 7.0",
      "streak": "Blanca a pardo clara",
      "luster": "Diamantino a graso",
      "cleavage": "Imperfecto en {100}",
      "fracture": "Subconcoidea",
      "density": "6.98",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena mayor de estaño, alta densidad (7.0), cristales prismáticos con maclas en 'pico de estaño'.",
      "occurrencesEcuador": "Pegmatitas y greisens de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo a incoloro con fuerte zonación concéntrica",
      "pleochroism": "Débil a marcado",
      "relief": "Muy alto positivo (n = 1.99 - 2.09)",
      "birefringence": 0.098,
      "birefringenceOrder": "3.er orden a blanco de orden superior",
      "extinction": "Recta paralela a la elongación",
      "twinning": "Maclas en codo / 'pico de estaño' a 67°",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "cromita",
    "name": "Cromita",
    "englishName": "Chromite",
    "aliases": [
      "chromite",
      "mena de cromo"
    ],
    "formula": "Fe²⁺Cr₂O₄",
    "group": "Óxidos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5",
      "streak": "Parda oscura",
      "luster": "Metálico a resinoso",
      "cleavage": "Sin exfoliación",
      "fracture": "Irregular",
      "density": "4.80",
      "hclReaction": false,
      "magnetism": "Débilmente magnético",
      "diagnosticFeatures": "Mena principal de cromo, color negro azabache, granos redondeados en dunitas.",
      "occurrencesEcuador": "Cuerpos de serpentinitas y complejos ofiolíticos de la Cordillera Real y Peltetec."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo oscuro a negro (translúcido solo en bordes ultrafinos)",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 2.10)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo (Negro en XPL)",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "espinela",
    "name": "Espinela",
    "englishName": "Spinel",
    "aliases": [
      "pleonasto",
      "rubi espinela",
      "spinel",
      "spinel ruby"
    ],
    "formula": "MgAl₂O₄",
    "group": "Óxidos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 8.0,
      "mohsRange": "7.5 - 8.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "3.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 8, cristales octaédricos perfectos rojos (rubí espinela), verdes o negros.",
      "occurrencesEcuador": "Mármoles metamórficos térmicos y peridotitas del Manto."
    },
    "opticalProps": {
      "pplColor": "Incoloro, verde pálido a rosa",
      "pleochroism": "Nulo",
      "relief": "Alto positivo (n = 1.719)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo (Completamente extinto en XPL)",
      "extinction": "Isótropo",
      "twinning": "Macla de la Espinela en {111}",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "corindon",
    "name": "Corindón (Rubí / Zafiro)",
    "englishName": "Corundum",
    "aliases": [
      "corundum",
      "rubi",
      "esmeril",
      "ruby",
      "emery",
      "zafiro",
      "sapphire"
    ],
    "formula": "Al₂O₃",
    "group": "Óxidos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 9.0,
      "mohsRange": "9.0",
      "streak": "Blanca",
      "luster": "Diamantino a vítreo",
      "cleavage": "Sin exfoliación (parting {0001})",
      "fracture": "Concoidea",
      "density": "4.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 9 (segundo mineral más duro de la naturaleza, escala Mohs), variedades gemas.",
      "occurrencesEcuador": "Mármoles dolomíticos, pegmatitas subsaturadas y placeres aluviales."
    },
    "opticalProps": {
      "pplColor": "Incoloro, azul zafiro o rojo rubí",
      "pleochroism": "Marcado en variedades coloreadas",
      "relief": "Alto positivo (n = 1.760 - 1.768)",
      "birefringence": 0.008,
      "birefringenceOrder": "1.er orden bajo (Gris a blanco pajizo)",
      "extinction": "Recta paralela al eje c",
      "twinning": "Maclas laminares polisintéticas en {1011}",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "cuprita",
    "name": "Cuprita",
    "englishName": "Cuprite",
    "aliases": [
      "chalcotrichite",
      "calcotriquita",
      "cuprite",
      "red copper ore"
    ],
    "formula": "Cu₂O",
    "group": "Óxidos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Rojo parda brillante",
      "luster": "Diamantino a submetálico",
      "cleavage": "Interrumpido {111}",
      "fracture": "Concoidea",
      "density": "6.14",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena rica de cobre (88.8% Cu), color rojo rubí a rojo cochinilla, brillo diamantino vivo.",
      "occurrencesEcuador": "Zona de oxidación supérgena de depósitos de cobre."
    },
    "opticalProps": {
      "pplColor": "Rojo rubí profundo translúcido",
      "pleochroism": "Nulo",
      "relief": "Extremadamente alto positivo (n = 2.85)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo con reflexiones internas rojo sangre",
      "extinction": "Isótropo",
      "twinning": "Maclas de penetración",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "tenorita",
    "name": "Tenorita",
    "englishName": "Tenorite",
    "aliases": [
      "tenorite",
      "melaconita"
    ],
    "formula": "CuO",
    "group": "Óxidos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5",
      "streak": "Negra",
      "luster": "Metálico a mate",
      "cleavage": "Poco claro",
      "fracture": "Irregular",
      "density": "6.45",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Óxido cúprico negro brillante o terroso en costras en zonas oxidadas de cobre.",
      "occurrencesEcuador": "Zona de oxidación de pórfidos de cobre."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo grisáceo en luz reflejada con fuerte anisotropía)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "zincita",
    "name": "Zincita",
    "englishName": "Zincite",
    "aliases": [
      "zincite",
      "red zinc ore"
    ],
    "formula": "ZnO",
    "group": "Óxidos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0",
      "streak": "Naranja amarillenta",
      "luster": "Subadamantino a resinoso",
      "cleavage": "Perfecto {1010}",
      "fracture": "Concoidea",
      "density": "5.68",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rojo rubí intenso a naranja mandarina, raya amarillo anaranjada, gema de zinc.",
      "occurrencesEcuador": "Skarns metasomáticos de zinc."
    },
    "opticalProps": {
      "pplColor": "Rojo anaranjado transparente",
      "pleochroism": "Débil",
      "relief": "Muy alto positivo (n = 2.01 - 2.03)",
      "birefringence": 0.016,
      "birefringenceOrder": "1.er orden alto",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "franklinita",
    "name": "Franklinita",
    "englishName": "Franklinite",
    "aliases": [
      "franklinite"
    ],
    "formula": "ZnFe³⁺₂O₄",
    "group": "Óxidos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "5.5 - 6.5",
      "streak": "Pardo rojiza oscura",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Irregular",
      "density": "5.20",
      "hclReaction": false,
      "magnetism": "Débilmente magnético",
      "diagnosticFeatures": "Espinela de zinc y hierro, cristales octaédricos negros redondeados con raya marrón.",
      "occurrencesEcuador": "Skarns de zinc-hierro metamorfizados."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo oscuro en bordes",
      "pleochroism": "Nulo",
      "relief": "Muy alto (n = 2.36)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo",
      "extinction": "Isótropo",
      "twinning": "Macla de la espinela",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "perovskita",
    "name": "Perovskita",
    "englishName": "Perovskite",
    "aliases": [
      "perovskite"
    ],
    "formula": "CaTiO₃",
    "group": "Óxidos",
    "crystalSystem": "Ortorrómbico / Pseudo-isométrico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5",
      "streak": "Blanca grisácea",
      "luster": "Diamantino a metálico",
      "cleavage": "Imperfecto {001}",
      "fracture": "Irregular",
      "density": "4.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales pseudo-cúbicos pardos a negros en rocas ígneas alcalinas y skarns de titanio.",
      "occurrencesEcuador": "Carbonatitas, kimberlitas y skarns cálcicos."
    },
    "opticalProps": {
      "pplColor": "Pardo oscuro a amarillo pardo",
      "pleochroism": "Nulo a débil",
      "relief": "Extremadamente alto positivo (n = 2.30 - 2.38)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo con birrefringencia anómala en sectores",
      "extinction": "Sectorial",
      "twinning": "Maclas polisintéticas complejas",
      "opticalSign": "Isótropo / Pseudo-isótropo"
    }
  },
  {
    "id": "taaffeita",
    "name": "Taaffeíta",
    "englishName": "Taaffeite",
    "aliases": [
      "taaffeite",
      "magnesiotaaffeite"
    ],
    "formula": "BeMg₃Al₈O₁₆",
    "group": "Óxidos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 8.0,
      "mohsRange": "8.0 - 8.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Pobre",
      "fracture": "Concoidea",
      "density": "3.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Gema extremadamente rara lila a violeta, única entre espinelas por ser birrefringente.",
      "occurrencesEcuador": "Skarns y placeres aluviales con berilio."
    },
    "opticalProps": {
      "pplColor": "Incoloro a lila pálido",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.72)",
      "birefringence": 0.005,
      "birefringenceOrder": "1.er orden muy bajo (la distingue de espinela que es isótropa)",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "pirolusita",
    "name": "Pirolusita",
    "englishName": "Pyrolusite",
    "aliases": [
      "mena de manganeso",
      "pyrolusite",
      "polianita"
    ],
    "formula": "MnO₂",
    "group": "Óxidos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5 (en masa) / 6.0",
      "streak": "Negra azulada",
      "luster": "Metálico a mate",
      "cleavage": "Perfecto en {110}",
      "fracture": "Astillosa",
      "density": "5.06",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de manganeso, tizna los dedos de negro, agregados dendríticos arborescentes.",
      "occurrencesEcuador": "Depósitos sedimentarios y zonas de oxidación de manganeso en Loja y Zamora."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco cremoso amarillento en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Dendrítico arborescente",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "manganita",
    "name": "Manganita",
    "englishName": "Manganite",
    "aliases": [
      "manganite"
    ],
    "formula": "MnO(OH)",
    "group": "Óxidos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0",
      "streak": "Parda oscura",
      "luster": "Submetálico",
      "cleavage": "Perfecto {010}",
      "fracture": "Irregular",
      "density": "4.33",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Cristales prismáticos negros estriados verticalmente con brillo submetálico.",
      "occurrencesEcuador": "Vetas hidrotermales de manganeso de baja T."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo oscuro a opaco",
      "pleochroism": "Fuerte",
      "relief": "Muy alto (n > 2.2)",
      "birefringence": 0.0,
      "birefringenceOrder": "Órdenes superiores",
      "extinction": "Recta",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "uraninita",
    "name": "Uraninita (Pechblenda)",
    "englishName": "Uraninite",
    "aliases": [
      "pitchblende",
      "uraninite",
      "pechblenda"
    ],
    "formula": "UO₂",
    "group": "Óxidos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Negra parduzca",
      "luster": "Submetálico a breoso",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "10.00",
      "hclReaction": false,
      "magnetism": "Fuertemente radiactivo",
      "diagnosticFeatures": "Mena mayor de uranio, extremadamente pesada (10.0), radiactiva, altera a minerales amarillos.",
      "occurrencesEcuador": "Pegmatitas graníticas y depósitos hidrotermales discordantes."
    },
    "opticalProps": {
      "pplColor": "Opaco a pardo muy oscuro en bordes",
      "pleochroism": "Nulo",
      "relief": "Muy alto (n > 2.2)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "crisoberilo",
    "name": "Crisoberilo (Alejandrita)",
    "englishName": "Chrysoberyl",
    "aliases": [
      "chrysoberyl",
      "cymophane",
      "alejandrita",
      "alexandrite",
      "cat's eye",
      "ojo de gato"
    ],
    "formula": "BeAl₂O₄",
    "group": "Óxidos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 8.5,
      "mohsRange": "8.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno {011}",
      "fracture": "Concoidea",
      "density": "3.75",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 8.5 (tercer mineral más duro), maclas cíclicas pseudo-hexagonales en estrella.",
      "occurrencesEcuador": "Pegmatitas graníticas y micaesquistos."
    },
    "opticalProps": {
      "pplColor": "Incoloro a amarillo verdoso",
      "pleochroism": "Débil a fuerte (en alejandrita)",
      "relief": "Alto positivo (n = 1.74 - 1.75)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden (Blanco a amarillo)",
      "extinction": "Recta",
      "twinning": "Maclas cíclicas a 60° y en estrella de 6 puntas",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "columbita",
    "name": "Columbita-Tantalita (Coltán)",
    "englishName": "Columbite",
    "aliases": [
      "tantalite",
      "coltan",
      "niobita",
      "columbite"
    ],
    "formula": "(Fe,Mn)(Nb,Ta)₂O₆",
    "group": "Óxidos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "6.0",
      "streak": "Negra a pardo oscura",
      "luster": "Submetálico a resinoso",
      "cleavage": "Bueno {010}",
      "fracture": "Subconcoidea",
      "density": "5.30",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Mena estratégica de niobio y tántalo (coltán), cristales tabulares negros pesados.",
      "occurrencesEcuador": "Pegmatitas zonadas de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Opaco a pardo rojizo oscuro",
      "pleochroism": "Débil",
      "relief": "Extremadamente alto (n > 2.2)",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco / órdenes muy altos",
      "extinction": "Recta",
      "twinning": "Maclas en corazón",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "diasporo",
    "name": "Diásporo (Zultanita)",
    "englishName": "Diaspore",
    "aliases": [
      "csarite",
      "zultanite",
      "zultanita",
      "diaspore"
    ],
    "formula": "AlO(OH)",
    "group": "Óxidos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.5 - 7.0",
      "streak": "Blanca",
      "luster": "Vítreo a nacarado",
      "cleavage": "Perfecto {010}",
      "fracture": "Concoidea",
      "density": "3.40",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Componente de bauxita, variedad gema zultanita con cambio de color, dureza 6.5-7.",
      "occurrencesEcuador": "Bauxitas, lateritas y esquistos aluminosos."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.70 - 1.75)",
      "birefringence": 0.048,
      "birefringenceOrder": "3.er orden vivo",
      "extinction": "Recta",
      "twinning": "Maclas en corazón en {021}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "boehmita",
    "name": "Boehmita (Bauxita)",
    "englishName": "Boehmite",
    "aliases": [
      "bauxita",
      "boehmite"
    ],
    "formula": "AlO(OH)",
    "group": "Óxidos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5",
      "streak": "Blanca",
      "luster": "Perlado a mate",
      "cleavage": "Bueno {010}",
      "fracture": "Irregular",
      "density": "3.05",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo de AlO(OH) en agregados pisolíticos de bauxitas de intemperismo tropical.",
      "occurrencesEcuador": "Lateritas bauxíticas de la Amazonía ecuatoriana."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.65)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er orden brillante",
      "extinction": "Recta",
      "twinning": "Agregados pisolíticos",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "brucita",
    "name": "Brucita",
    "englishName": "Brucite",
    "aliases": [
      "nemalita",
      "brucite"
    ],
    "formula": "Mg(OH)₂",
    "group": "Óxidos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Blanca",
      "luster": "Nacarado a céreo",
      "cleavage": "Perfecto basal {0001}",
      "fracture": "Micácea a fibrosa",
      "density": "2.39",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Hidróxido de magnesio laminar blanco perlado derivado de alteración de peridotitas.",
      "occurrencesEcuador": "Mármoles dolomíticos descarbonatados y serpentinitas."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.56 - 1.58)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden vivo con colores anómalos",
      "extinction": "Recta a lo largo del clivaje",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "goethita",
    "name": "Goethita",
    "englishName": "Goethite",
    "aliases": [
      "ironstone",
      "oxido ferrico hidratado",
      "goethite"
    ],
    "formula": "FeO(OH)",
    "group": "Óxidos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Parda amarillenta",
      "luster": "Diamantino, sedoso a mate",
      "cleavage": "Perfecto en {010}",
      "fracture": "Astillosa",
      "density": "4.28",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color pardo amarillento a negro, hábito botroidal arriñonado, raya parda amarillenta.",
      "occurrencesEcuador": "Sombreros de hierro (gossan) sobre pórfidos de cobre y vetas sulfuradas."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo a amarillo ámbar",
      "pleochroism": "Fuerte (Amarillo a pardo rojizo)",
      "relief": "Extremadamente alto (n = 2.26 - 2.39)",
      "birefringence": 0.13,
      "birefringenceOrder": "Extremo (Enmascarado por el color ámbar)",
      "extinction": "Recta",
      "twinning": "Agregados fibroso-radiales",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "limonita",
    "name": "Limonita (Ocre)",
    "englishName": "Limonite",
    "aliases": [
      "brown iron ore",
      "ocre",
      "limonite",
      "ocre amarillo",
      "gossan"
    ],
    "formula": "FeO(OH) · nH₂O",
    "group": "Óxidos",
    "crystalSystem": "Amorfo",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0 - 5.5",
      "streak": "Pardo amarillenta",
      "luster": "Terroso a mate",
      "cleavage": "Ausente",
      "fracture": "Terrosa",
      "density": "3.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mezcla de hidróxidos de hierro, masa terrosa pardo-amarillenta en gossans.",
      "occurrencesEcuador": "Monitoreo geoquímico en gossans de oxidación supérgena en todo el callejón interandino."
    },
    "opticalProps": {
      "pplColor": "Pardo amarillento sucio a opaco",
      "pleochroism": "Nulo",
      "relief": "Alto positivo (n = 2.0 - 2.1)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo a criptocristalino",
      "extinction": "Ondulante",
      "twinning": "Agregados terrosos amorfos",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "gibbsita",
    "name": "Gibbsita (Bauxita)",
    "englishName": "Gibbsite",
    "aliases": [
      "hidrargilita",
      "gibbsite",
      "hydrargillite"
    ],
    "formula": "Al(OH)₃",
    "group": "Óxidos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "2.5 - 3.5",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto {001}",
      "fracture": "Astillosa",
      "density": "2.40",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Componente principal de la bauxita (mena de aluminio), agregados pisolíticos.",
      "occurrencesEcuador": "Lateritas bauxíticas derivadas de intemperismo tropical en la Amazonía."
    },
    "opticalProps": {
      "pplColor": "Incoloro y límpido",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.56 - 1.58)",
      "birefringence": 0.018,
      "birefringenceOrder": "2.° orden bajo (Amarillo a azul)",
      "extinction": "Oblicua (21°)",
      "twinning": "Maclas polisintéticas en {001}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "calcita",
    "name": "Calcita",
    "englishName": "Calcite",
    "aliases": [
      "caliza",
      "calcite",
      "marmol",
      "limestone",
      "espato de islandia",
      "marble",
      "iceland spar"
    ],
    "formula": "CaCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto romboédrico en tres direcciones a 74°55'",
      "fracture": "Concoidea",
      "density": "2.71",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 3, efervescencia violenta e instantánea con HCl al 10% en frío, birrefringencia extrema.",
      "occurrencesEcuador": "Calizas de la Formación Napo (Oriente), mármoles de San Juan Bosco y vetas."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido con trazas de clivaje romboédrico cruzadas a ~75°",
      "pleochroism": "Nulo",
      "relief": "Cambio de relieve extremo al rotar (nω = 1.658 alto, nε = 1.486 bajo, 'twinkling')",
      "birefringence": 0.172,
      "birefringenceOrder": "Orden superior extremo (Blanco de orden superior 'nácar')",
      "extinction": "Simétrica respecto a las trazas del clivaje romboédrico",
      "twinning": "Maclas laminares polisintéticas según {0112}",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "dolomita",
    "name": "Dolomita",
    "englishName": "Dolomite",
    "aliases": [
      "dolostone",
      "espato perla",
      "dolomia",
      "dolomite"
    ],
    "formula": "CaMg(CO₃)₂",
    "group": "Carbonatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto romboédrico a 73°45'",
      "fracture": "Subconcoidea",
      "density": "2.85",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 3.5-4, efervesce en HCl al 10% SOLO en polvo o ácido caliente (diferencia de calcita).",
      "occurrencesEcuador": "Dolomías sedimentarias y mármoles dolomíticos de la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro a ligeramente turbio",
      "pleochroism": "Nulo",
      "relief": "Relieve cambiante al rotar ('twinkling' pronunciado)",
      "birefringence": 0.178,
      "birefringenceOrder": "Blanco de orden superior iridiscente",
      "extinction": "Simétrica respecto al clivaje",
      "twinning": "Maclas laminares según {0221} (paralelas a la diagonal corta del rombo)",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "aragonito",
    "name": "Aragonito",
    "englishName": "Aragonite",
    "aliases": [
      "aragonite",
      "flos ferri"
    ],
    "formula": "CaCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Bueno en {010}",
      "fracture": "Subconcoidea",
      "density": "2.95",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Polimorfo ortorrómbico de CaCO3, maclas cíclicas pseudohexagonales, efervece en HCl frío.",
      "occurrencesEcuador": "Costras en fuentes termales, conchas de moluscos y rocas metamórficas de alta presión."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Relieve cambiante de moderado a alto (n = 1.530 - 1.685)",
      "birefringence": 0.155,
      "birefringenceOrder": "Blanco de orden superior",
      "extinction": "Recta paralela al prisma",
      "twinning": "Maclas cíclicas polisintéticas en sextetes pseudohexagonales",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "siderita",
    "name": "Siderita",
    "englishName": "Siderite",
    "aliases": [
      "chalybite",
      "hierro espatico",
      "siderite"
    ],
    "formula": "FeCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "3.5 - 4.5",
      "streak": "Blanca a gris",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto romboédrico a 73°",
      "fracture": "Concoidea",
      "density": "3.96",
      "hclReaction": false,
      "magnetism": "Paramagnético",
      "diagnosticFeatures": "Color pardo amarillento a marrón oscuro, densidad 3.96, efervece solo en HCl caliente.",
      "occurrencesEcuador": "Vetas hidrotermales de Pb-Zn-Ag y capas sedimentarias de hierro."
    },
    "opticalProps": {
      "pplColor": "Pardo amarillento a marrón claro",
      "pleochroism": "Nulo a débil",
      "relief": "Muy alto positivo con fuerte cambio de relieve (n = 1.63 - 1.87)",
      "birefringence": 0.24,
      "birefringenceOrder": "Blanco de orden superior iridiscente",
      "extinction": "Simétrica",
      "twinning": "Maclas laminares",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "ankerita",
    "name": "Ankerita",
    "englishName": "Ankerite",
    "aliases": [
      "ankerite",
      "carbonato de hierro y calcio"
    ],
    "formula": "Ca(Fe,Mg,Mn)(CO₃)₂",
    "group": "Carbonatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca a parda",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto romboédrico a 73°",
      "fracture": "Subconcoidea",
      "density": "3.05",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Carbonato ferro-cálcico característico de alteración carbonatada en vetas orogénicas de oro.",
      "occurrencesEcuador": "Alteración carbonatada hidrotermal en vetas de Portovelo y Ponce Enríquez."
    },
    "opticalProps": {
      "pplColor": "Incoloro a pardo claro límpido",
      "pleochroism": "Nulo",
      "relief": "Fuerte cambio de relieve al rotar ('twinkling')",
      "birefringence": 0.185,
      "birefringenceOrder": "Blanco de orden superior perlado",
      "extinction": "Simétrica",
      "twinning": "Maclas laminares en {0221}",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "magnesita",
    "name": "Magnesita",
    "englishName": "Magnesite",
    "aliases": [
      "magnesite"
    ],
    "formula": "MgCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "3.5 - 4.5",
      "streak": "Blanca",
      "luster": "Vítreo a mate",
      "cleavage": "Perfecto romboédrico",
      "fracture": "Concoidea",
      "density": "3.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color blanco porcelana compacto en nódulos, no efervece en frío con HCl.",
      "occurrencesEcuador": "Alteración de rocas ultramáficas serpentinizadas."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Relieve cambiante (n = 1.51 - 1.70)",
      "birefringence": 0.19,
      "birefringenceOrder": "Blanco de orden superior",
      "extinction": "Simétrica",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "rodocrosita",
    "name": "Rodocrosita",
    "englishName": "Rhodochrosite",
    "aliases": [
      "inca rose",
      "rosa del inca",
      "rhodochrosite"
    ],
    "formula": "MnCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto romboédrico",
      "fracture": "Irregular",
      "density": "3.70",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rosa frambuesa a rojo rosado bandeado ('rosa del inca'), efervece en HCl caliente.",
      "occurrencesEcuador": "Vetas hidrotermales de manganeso y plata en Azuay y Loja."
    },
    "opticalProps": {
      "pplColor": "Rosa pálido a incoloro",
      "pleochroism": "Nulo",
      "relief": "Relieve cambiante muy alto (n = 1.59 - 1.81)",
      "birefringence": 0.22,
      "birefringenceOrder": "Blanco de orden superior",
      "extinction": "Simétrica",
      "twinning": "Maclas laminares",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "malaquita",
    "name": "Malaquita",
    "englishName": "Malachite",
    "aliases": [
      "carbonato de cobre verde",
      "green copper",
      "malachite"
    ],
    "formula": "Cu₂CO₃(OH)₂",
    "group": "Carbonatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Verde pálida",
      "luster": "Sedoso, diamantino a mate",
      "cleavage": "Perfecto en {201}",
      "fracture": "Subconcoidea",
      "density": "4.00",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color verde esmeralda bandeado botroidal, efervece con HCl desprendiendo CO2.",
      "occurrencesEcuador": "Zona de oxidación supérgena de depósitos de cobre (Pangui, Mirador, Chaucha)."
    },
    "opticalProps": {
      "pplColor": "Verde esmeralda a verde amarillento en fibras radiadas",
      "pleochroism": "Fuerte (Verde esmeralda a verde amarillento)",
      "relief": "Alto positivo con cambio de relieve (n = 1.65 - 1.90)",
      "birefringence": 0.25,
      "birefringenceOrder": "Extremo (Enmascarado por el verde vivo)",
      "extinction": "Oblicua (23°)",
      "twinning": "Maclas laminares y agregados fibroso-radiales",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "azurita",
    "name": "Azurita",
    "englishName": "Azurite",
    "aliases": [
      "chesylita",
      "blue copper",
      "azurite",
      "carbonato de cobre azul"
    ],
    "formula": "Cu₃(CO₃)₂(OH)₂",
    "group": "Carbonatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Azul clara",
      "luster": "Vítreo a diamantino",
      "cleavage": "Perfecto en {021}",
      "fracture": "Concoidea",
      "density": "3.77",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul azur intenso característico, asociada con malaquita, efervece con HCl.",
      "occurrencesEcuador": "Zona de oxidación supérgena de yacimientos cupríferos andinos."
    },
    "opticalProps": {
      "pplColor": "Azul añil profundo a azul celeste",
      "pleochroism": "Fuerte (Azul oscuro a azul celeste)",
      "relief": "Alto positivo (n = 1.73 - 1.83)",
      "birefringence": 0.108,
      "birefringenceOrder": "Extremo",
      "extinction": "Oblicua",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "smithsonita",
    "name": "Smithsonita",
    "englishName": "Smithsonite",
    "aliases": [
      "smithsonite",
      "espato de zinc",
      "calamina de zinc"
    ],
    "formula": "ZnCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 4.5,
      "mohsRange": "4.0 - 4.5",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto romboédrico",
      "fracture": "Subconcoidea",
      "density": "4.43",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena secundaria de zinc, hábito botroidal azul verdoso, rosa o blanco, efervece en HCl caliente.",
      "occurrencesEcuador": "Zona de oxidación de yacimientos polimetálicos Pb-Zn."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Relieve cambiante extremo (n = 1.62 - 1.85)",
      "birefringence": 0.227,
      "birefringenceOrder": "Blanco de orden superior",
      "extinction": "Simétrica",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "cerusita",
    "name": "Cerusita",
    "englishName": "Cerussite",
    "aliases": [
      "cerussite",
      "white lead ore",
      "carbonato de plomo"
    ],
    "formula": "PbCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0 - 3.5",
      "streak": "Blanca",
      "luster": "Diamantino muy vivo",
      "cleavage": "Bueno en {110}",
      "fracture": "Concoidea",
      "density": "6.55",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena secundaria de plomo, brillo diamantino extremo, muy pesada (6.55), efervece en HCl.",
      "occurrencesEcuador": "Zona de oxidación supérgena sobre galena."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Extremadamente alto positivo (n = 1.80 - 2.07)",
      "birefringence": 0.274,
      "birefringenceOrder": "Blanco de orden superior",
      "extinction": "Recta",
      "twinning": "Maclas reticuladas en rejilla o estrella",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "witherita",
    "name": "Witherita",
    "englishName": "Witherite",
    "aliases": [
      "carbonato de bario",
      "witherite"
    ],
    "formula": "BaCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.0 - 3.5",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Imperfecto",
      "fracture": "Irregular",
      "density": "4.29",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Carbonato de bario, cristales pseudohexagonales pesados, efervece en HCl diluido.",
      "occurrencesEcuador": "Vetas hidrotermales de baja T con barita y galena."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Relieve cambiante (n = 1.53 - 1.68)",
      "birefringence": 0.147,
      "birefringenceOrder": "Blanco de orden superior",
      "extinction": "Recta",
      "twinning": "Maclas cíclicas pseudohexagonales",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "estroncianita",
    "name": "Estroncianita",
    "englishName": "Strontianite",
    "aliases": [
      "strontianite",
      "carbonato de estroncio"
    ],
    "formula": "SrCO₃",
    "group": "Carbonatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Bueno {110}",
      "fracture": "Subconcoidea",
      "density": "3.76",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de estroncio, color blanco a verde pálido en agujas radiadas, efervece en HCl.",
      "occurrencesEcuador": "Vetas hidrotermales de baja temperatura en calizas."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Relieve cambiante (n = 1.52 - 1.67)",
      "birefringence": 0.147,
      "birefringenceOrder": "Blanco de orden superior",
      "extinction": "Recta",
      "twinning": "Maclas polisintéticas",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "hidrocincita",
    "name": "Hidrocincita",
    "englishName": "Hydrozincite",
    "aliases": [
      "zinc bloom",
      "hydrozincite"
    ],
    "formula": "Zn₅(CO₃)₂(OH)₆",
    "group": "Carbonatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Perlado a mate",
      "cleavage": "Perfecto {100}",
      "fracture": "Irregular",
      "density": "4.00",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Costras blancas terrosas con fluorescencia azul cielo brillante bajo luz UV.",
      "occurrencesEcuador": "Zona de oxidación supérgena de esfalerita."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Alto positivo (n = 1.65 - 1.75)",
      "birefringence": 0.1,
      "birefringenceOrder": "Órdenes altos",
      "extinction": "Oblicua",
      "twinning": "Costras microcristalinas",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "auricalcita",
    "name": "Auricalcita",
    "englishName": "Aurichalcite",
    "aliases": [
      "aurichalcite"
    ],
    "formula": "(Zn,Cu)₅(CO₃)₂(OH)₆",
    "group": "Carbonatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "1.0 - 2.0",
      "streak": "Azul celeste clara",
      "luster": "Nacarado a sedoso",
      "cleavage": "Perfecto {100}",
      "fracture": "Astillosa",
      "density": "3.96",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Costras plumosas y aciculares azul cielo a turquesa pálido en zonas oxidadas de Cu-Zn.",
      "occurrencesEcuador": "Zona de oxidación supérgena sobre sulfuros de cobre y zinc."
    },
    "opticalProps": {
      "pplColor": "Azul celeste pálido a verde pálido",
      "pleochroism": "Marcado (Azul cielo a incoloro)",
      "relief": "Alto positivo (n = 1.65 - 1.74)",
      "birefringence": 0.09,
      "birefringenceOrder": "Órdenes altos",
      "extinction": "Recta paralela a las fibras",
      "twinning": "Agregados aciculares plumosos",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "yeso",
    "name": "Yeso (Selenita)",
    "englishName": "Gypsum",
    "aliases": [
      "rosa del desierto",
      "alabastro",
      "alabaster",
      "gypsum",
      "selenita",
      "selenite",
      "desert rose"
    ],
    "formula": "CaSO₄ · 2H₂O",
    "group": "Sulfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0",
      "streak": "Blanca",
      "luster": "Perlado a vítreo",
      "cleavage": "Perfecto en {010} (hojuelas flexibles NO elásticas)",
      "fracture": "Concoidea a fibrosa",
      "density": "2.32",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 2 (se raya fácilmente con la uña), exfoliación laminar perfecta, variedad rosa del desierto.",
      "occurrencesEcuador": "Evaporitas yesíferas de la Cuenca de Loja, Azuay y costras en campos geotérmicos."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.520 - 1.530, n < bálsamo)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Gris brillante a blanco pajizo)",
      "extinction": "Oblicua (14° - 37° respecto a la traza {001})",
      "twinning": "Macla en cola de golondrina o punta de flecha en {100}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "anhidrita",
    "name": "Anhidrita",
    "englishName": "Anhydrite",
    "aliases": [
      "muriacita",
      "anhydrite"
    ],
    "formula": "CaSO₄",
    "group": "Sulfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto en tres direcciones a 90° (pseudo-cúbico)",
      "fracture": "Irregular",
      "density": "2.98",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Sulfato anhidro, dureza 3.5 (más dura que el yeso), clivaje ortogonal en 3 direcciones.",
      "occurrencesEcuador": "Zonas profundas hidrotermales de pórfidos de cobre (Mirador, Cascabel) y evaporitas."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.57 - 1.61)",
      "birefringence": 0.044,
      "birefringenceOrder": "3.er orden brillante (Colores vivos de alto orden)",
      "extinction": "Recta paralela a las direcciones de clivaje",
      "twinning": "Maclas laminares polisintéticas en {011}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "baritina",
    "name": "Baritina (Barita)",
    "englishName": "Baryte",
    "aliases": [
      "espato pesado",
      "barite",
      "heavy spar",
      "barita",
      "baryte"
    ],
    "formula": "BaSO₄",
    "group": "Sulfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0 - 3.5",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto en {001} y {210}",
      "fracture": "Irregular",
      "density": "4.48",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Gran peso para ser no metálico (densidad 4.5, 'espato pesado'), cristales tabulares blancos.",
      "occurrencesEcuador": "Ganga común en vetas epitermales polimetálicas de San Bartolomé y VMS Macuchi."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido",
      "pleochroism": "Nulo",
      "relief": "Alto positivo (n = 1.636 - 1.648)",
      "birefringence": 0.012,
      "birefringenceOrder": "1.er orden brillante (Amarillo pajizo a blanco)",
      "extinction": "Recta paralela a las trazas de clivaje",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "celestina",
    "name": "Celestina",
    "englishName": "Celestine",
    "aliases": [
      "celestita",
      "celestine"
    ],
    "formula": "SrSO₄",
    "group": "Sulfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0 - 3.5",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto en {001}",
      "fracture": "Irregular",
      "density": "3.98",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de estroncio, color azul cielo tenue característico, cristales tabulares pesados.",
      "occurrencesEcuador": "Evaporitas y cavidades en calizas dolomíticas."
    },
    "opticalProps": {
      "pplColor": "Incoloro a azul cielo pálido",
      "pleochroism": "Débil",
      "relief": "Medio positivo (n = 1.62 - 1.63)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden (Gris a blanco pajizo)",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "anglesita",
    "name": "Anglesita",
    "englishName": "Anglesite",
    "aliases": [
      "sulfato de plomo",
      "anglesite"
    ],
    "formula": "PbSO₄",
    "group": "Sulfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "2.5 - 3.0",
      "streak": "Blanca",
      "luster": "Diamantino a resinoso",
      "cleavage": "Bueno {001} y {210}",
      "fracture": "Concoidea",
      "density": "6.38",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena secundaria pesada de plomo (densidad 6.4), brillo diamantino alrededor de galena.",
      "occurrencesEcuador": "Zona de oxidación de galena en vetas polimetálicas."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido",
      "pleochroism": "Nulo",
      "relief": "Extremadamente alto positivo (n = 1.88)",
      "birefringence": 0.017,
      "birefringenceOrder": "1.er a 2.° orden (Amarillo a rojo)",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "alunita",
    "name": "Alunita",
    "englishName": "Alunite",
    "aliases": [
      "alunite",
      "alumstone"
    ],
    "formula": "KAl₃(SO₄)₂(OH)₆",
    "group": "Sulfatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo a porcelanoso",
      "cleavage": "Perfecto {0001}",
      "fracture": "Concoidea",
      "density": "2.80",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mineral diagnóstico de alteración argílica avanzada en epitermales de alta sulfuración.",
      "occurrencesEcuador": "Yacimiento epitermal de oro-plata de Quimsacocha (Loma Larga)."
    },
    "opticalProps": {
      "pplColor": "Incoloro a rosado muy pálido",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.57 - 1.59)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden vivo",
      "extinction": "Recta",
      "twinning": "Agregados en mosaico microcristalino",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "jarosita",
    "name": "Jarosita",
    "englishName": "Jarosite",
    "aliases": [
      "jarosite"
    ],
    "formula": "KFe³⁺₃(SO₄)₂(OH)₆",
    "group": "Sulfatos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "2.5 - 3.5",
      "streak": "Amarilla clara",
      "luster": "Vítreo a terroso",
      "cleavage": "Bueno {0001}",
      "fracture": "Irregular",
      "density": "3.15",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Costras ocres amarillo canario en zonas de oxidación de pirita en drenaje ácido de mina.",
      "occurrencesEcuador": "Gossans supérgenos sobre vetas sulfuradas de Portovelo y Nambija."
    },
    "opticalProps": {
      "pplColor": "Amarillo oro brillante a pardo ámbar",
      "pleochroism": "Fuerte",
      "relief": "Alto positivo (n = 1.71 - 1.82)",
      "birefringence": 0.11,
      "birefringenceOrder": "Extremo",
      "extinction": "Recta",
      "twinning": "Agregados microcristalinos",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "calcantita",
    "name": "Calcantita ('Caparrosa azul')",
    "englishName": "Chalcanthite",
    "aliases": [
      "blue vitriol",
      "chalcanthite",
      "sulfato de cobre",
      "caparrosa azul"
    ],
    "formula": "CuSO₄ · 5H₂O",
    "group": "Sulfatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Imperfecto",
      "fracture": "Concoidea",
      "density": "2.28",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul zafiro brillante, soluble en agua con sabor metálico astringente.",
      "occurrencesEcuador": "Eflorescencias en paredes de galerías mineras antiguas de cobre."
    },
    "opticalProps": {
      "pplColor": "Azul celeste",
      "pleochroism": "Moderado",
      "relief": "Bajo positivo (n = 1.51 - 1.54)",
      "birefringence": 0.03,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Oblicua",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "brocantita",
    "name": "Brocantita",
    "englishName": "Brogantite",
    "aliases": [
      "brogantite",
      "brochantite",
      "brochantita"
    ],
    "formula": "Cu₄SO₄(OH)₆",
    "group": "Sulfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Verde pálida",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto {100}",
      "fracture": "Irregular",
      "density": "3.97",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Costras y agregados aciculares verde esmeralda oscuro en zonas oxidadas de cobre árido.",
      "occurrencesEcuador": "Zona de oxidación de pórfidos cupríferos."
    },
    "opticalProps": {
      "pplColor": "Verde esmeralda a verde amarillento",
      "pleochroism": "Fuerte (Verde esmeralda a amarillo verdoso)",
      "relief": "Alto positivo (n = 1.73 - 1.80)",
      "birefringence": 0.07,
      "birefringenceOrder": "Órdenes muy altos",
      "extinction": "Oblicua",
      "twinning": "Maclas de contacto",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "antlerita",
    "name": "Antlerita",
    "englishName": "Antlerite",
    "aliases": [
      "antlerite"
    ],
    "formula": "Cu₃SO₄(OH)₄",
    "group": "Sulfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5",
      "streak": "Verde pálida",
      "luster": "Vítreo",
      "cleavage": "Perfecto {010}",
      "fracture": "Concoidea",
      "density": "3.88",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de cobre de color verde esmeralda brillante común en zonas áridas de lixiviación.",
      "occurrencesEcuador": "Zona de oxidación supérgena de pórfidos de cobre."
    },
    "opticalProps": {
      "pplColor": "Verde esmeralda claro",
      "pleochroism": "Fuerte",
      "relief": "Alto positivo (n = 1.73 - 1.79)",
      "birefringence": 0.06,
      "birefringenceOrder": "3.er a 4.° orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "linarita",
    "name": "Linarita",
    "englishName": "Linarite",
    "aliases": [
      "linarite"
    ],
    "formula": "PbCuSO₄(OH)₂",
    "group": "Sulfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Azul clara",
      "luster": "Vítreo a diamantino",
      "cleavage": "Perfecto {100}",
      "fracture": "Concoidea",
      "density": "5.35",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul azur intenso profundo en cristales tabulares o aciculares, muy pesada.",
      "occurrencesEcuador": "Zona de oxidación de yacimientos polimetálicos Pb-Cu."
    },
    "opticalProps": {
      "pplColor": "Azul añil brillante",
      "pleochroism": "Fuerte (Azul oscuro a azul celeste)",
      "relief": "Muy alto positivo (n = 1.81 - 1.86)",
      "birefringence": 0.05,
      "birefringenceOrder": "3.er orden",
      "extinction": "Oblicua",
      "twinning": "Maclas en {100}",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "epsomita",
    "name": "Epsomita (Sal de Epsom)",
    "englishName": "Epsomite",
    "aliases": [
      "epsom salt",
      "sal de epsom",
      "epsomite"
    ],
    "formula": "MgSO₄ · 7H₂O",
    "group": "Sulfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Vítreo a sedoso",
      "cleavage": "Perfecto {010}",
      "fracture": "Concoidea",
      "density": "1.68",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Costras eflorescentes blancas de sabor salado amargo, muy soluble en agua.",
      "occurrencesEcuador": "Eflorescencias en rocas dolomíticas y paredes de túneles mineros."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.43 - 1.46)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden vivo",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "copiapita",
    "name": "Copiapita",
    "englishName": "Copiapite",
    "aliases": [
      "amarillo de copiapo",
      "copiapite"
    ],
    "formula": "Fe²⁺Fe³⁺₄(SO₄)₆(OH)₂ · 20H₂O",
    "group": "Sulfatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Amarilla clara",
      "luster": "Perlado a ceroso",
      "cleavage": "Perfecto {010}",
      "fracture": "Concoidea",
      "density": "2.10",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Costras escamosas amarillo azufre brillantes con sabor astringente en pirita oxidada.",
      "occurrencesEcuador": "Drenaje ácido de roca y oxidación de sulfuros masivos."
    },
    "opticalProps": {
      "pplColor": "Amarillo oro a incoloro",
      "pleochroism": "Fuerte (Amarillo canario a incoloro)",
      "relief": "Bajo a medio positivo (n = 1.53 - 1.59)",
      "birefringence": 0.06,
      "birefringenceOrder": "Órdenes altos",
      "extinction": "Oblicua",
      "twinning": "Placas tabulares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "scheelita",
    "name": "Scheelita",
    "englishName": "Scheelite",
    "aliases": [
      "scheelite",
      "tungstato de calcio"
    ],
    "formula": "CaWO₄",
    "group": "Sulfatos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 4.5,
      "mohsRange": "4.5 - 5.0",
      "streak": "Blanca",
      "luster": "Vítreo a diamantino",
      "cleavage": "Bueno en {101}",
      "fracture": "Subconcoidea",
      "density": "6.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena mayor de tungsteno, densidad 6.0, fluorescencia azul cielo viva bajo UV de onda corta.",
      "occurrencesEcuador": "Skarns de contacto cálcico de alta T en la Cordillera Real."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 1.92 - 1.93)",
      "birefringence": 0.016,
      "birefringenceOrder": "1.er orden brillante (Amarillo pajizo)",
      "extinction": "Recta",
      "twinning": "Maclas de penetración",
      "opticalSign": "Uniaxial (+)"
    }
  },
  {
    "id": "wolframita",
    "name": "Wolframita",
    "englishName": "Wolframite",
    "aliases": [
      "volframita",
      "hubnerita",
      "ferberita",
      "wolframite"
    ],
    "formula": "(Fe,Mn)WO₄",
    "group": "Sulfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 4.5,
      "mohsRange": "4.0 - 4.5",
      "streak": "Pardo rojiza a negra",
      "luster": "Metálico a resinoso",
      "cleavage": "Perfecto en {010}",
      "fracture": "Irregular",
      "density": "7.30",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Mena de tungsteno, color negro hierro a pardo oscuro, alta densidad (7.3).",
      "occurrencesEcuador": "Vetas de cuarzo y greisens de alta temperatura."
    },
    "opticalProps": {
      "pplColor": "Opaco a pardo rojizo profundo en bordes",
      "pleochroism": "Fuerte",
      "relief": "Extremadamente alto (n > 2.2)",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco / órdenes muy altos",
      "extinction": "Oblicua",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "ferberita",
    "name": "Ferberita",
    "englishName": "Ferberite",
    "aliases": [
      "tungstato de hierro",
      "ferberite"
    ],
    "formula": "FeWO₄",
    "group": "Sulfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 4.5,
      "mohsRange": "4.5",
      "streak": "Negra parduzca",
      "luster": "Metálico a submetálico",
      "cleavage": "Perfecto {010}",
      "fracture": "Irregular",
      "density": "7.50",
      "hclReaction": false,
      "magnetism": "Débil paramagnético",
      "diagnosticFeatures": "Término rico en hierro de la serie de la wolframita, cristales tabulares negros pesados.",
      "occurrencesEcuador": "Vetas hidrotermales de estaño-tungsteno y pegmatitas."
    },
    "opticalProps": {
      "pplColor": "Opaco a pardo oscuro en bordes",
      "pleochroism": "Fuerte",
      "relief": "Extremadamente alto (n > 2.3)",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco",
      "extinction": "Oblicua",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "hubnerita",
    "name": "Hübnerita",
    "englishName": "Hübnerite",
    "aliases": [
      "hubnerite",
      "huebnerita",
      "tungstato de manganeso",
      "hübnerite"
    ],
    "formula": "MnWO₄",
    "group": "Sulfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 4.5,
      "mohsRange": "4.5",
      "streak": "Pardo rojiza clara",
      "luster": "Subadamantino a resinoso",
      "cleavage": "Perfecto {010}",
      "fracture": "Irregular",
      "density": "7.15",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Término rico en manganeso de la serie de la wolframita, color marrón rojizo translúcido.",
      "occurrencesEcuador": "Vetas de cuarzo hidrotermal de alta T."
    },
    "opticalProps": {
      "pplColor": "Pardo rojizo a amarillo ámbar",
      "pleochroism": "Fuerte",
      "relief": "Muy alto (n = 2.17 - 2.32)",
      "birefringence": 0.15,
      "birefringenceOrder": "Extremo",
      "extinction": "Oblicua",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "wulfenita",
    "name": "Wulfenita",
    "englishName": "Wulfenite",
    "aliases": [
      "molibdato de plomo",
      "yellow lead ore",
      "wulfenite"
    ],
    "formula": "PbMoO₄",
    "group": "Sulfatos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "2.5 - 3.0",
      "streak": "Blanca",
      "luster": "Diamantino a resinoso",
      "cleavage": "Bueno {011}",
      "fracture": "Subconcoidea",
      "density": "6.80",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Tablas cuadradas delgadas anaranjadas o amarillas brillantes con brillo diamantino.",
      "occurrencesEcuador": "Zona de oxidación supérgena de depósitos de plomo y molibdeno."
    },
    "opticalProps": {
      "pplColor": "Amarillo anaranjado brillante",
      "pleochroism": "Débil",
      "relief": "Muy alto positivo (n = 2.28 - 2.40)",
      "birefringence": 0.12,
      "birefringenceOrder": "Extremo",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "crocoita",
    "name": "Crocoíta",
    "englishName": "Crocoite",
    "aliases": [
      "cromato de plomo",
      "crocoite",
      "red lead ore"
    ],
    "formula": "PbCrO₄",
    "group": "Sulfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Naranja amarillenta",
      "luster": "Diamantino a vítreo",
      "cleavage": "Bueno {110}",
      "fracture": "Concoidea",
      "density": "6.00",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Prismas aciculares color rojo azafrán a naranja brillante de gran belleza, mena de cromo.",
      "occurrencesEcuador": "Zona de oxidación de depósitos de plomo en contacto con rocas ultramáficas."
    },
    "opticalProps": {
      "pplColor": "Rojo anaranjado transparente",
      "pleochroism": "Fuerte (Naranja a rojo sangre)",
      "relief": "Extremadamente alto positivo (n = 2.31 - 2.66)",
      "birefringence": 0.25,
      "birefringenceOrder": "Extremo",
      "extinction": "Oblicua",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "halita",
    "name": "Halita (Sal gema)",
    "englishName": "Halite",
    "aliases": [
      "halite",
      "sal gema",
      "sal comun",
      "rock salt",
      "table salt",
      "cloruro de sodio"
    ],
    "formula": "NaCl",
    "group": "Haluros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.0 - 2.5",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto cúbico en tres direcciones a 90°",
      "fracture": "Concoidea",
      "density": "2.16",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 2.5, sabor salado diagnóstico, clivaje cúbico perfecto en 3 direcciones a 90°.",
      "occurrencesEcuador": "Domo salino de Salinas de Tomabela (Bolívar) y salinas marinas de Santa Elena."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido con trazas de clivaje cúbico cruzadas a 90°",
      "pleochroism": "Nulo",
      "relief": "Bajo positivo (n = 1.544, n ≈ cuarzo)",
      "birefringence": 0.0,
      "birefringenceOrder": "Completamente isótropo (Negro total en XPL)",
      "extinction": "Isótropo permanente 360°",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "fluorita",
    "name": "Fluorita",
    "englishName": "Fluorite",
    "aliases": [
      "fluorspar",
      "espato fluor",
      "fluorite"
    ],
    "formula": "CaF₂",
    "group": "Haluros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0",
      "streak": "Blanca",
      "luster": "Vítreo brillante",
      "cleavage": "Perfecto octaédrico en cuatro direcciones {111}",
      "fracture": "Subconcoidea",
      "density": "3.18",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 4 (estándar escala Mohs), clivaje octaédrico perfecto en 4 direcciones, fluorescencia.",
      "occurrencesEcuador": "Vetas hidrotermales de baja a media temperatura y cavidades en calizas."
    },
    "opticalProps": {
      "pplColor": "Incoloro, violeta, verde esmeralda o amarillo límpido",
      "pleochroism": "Nulo",
      "relief": "Medio negativo (n = 1.434, n << bálsamo)",
      "birefringence": 0.0,
      "birefringenceOrder": "Completamente isótropo (Extinción absoluta en XPL)",
      "extinction": "Isótropo 360°",
      "twinning": "Maclas de interpenetración cúbica",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "silvina",
    "name": "Silvina",
    "englishName": "Sylvite",
    "aliases": [
      "cloruro de potasio",
      "sylvite"
    ],
    "formula": "KCl",
    "group": "Haluros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Perfecto cúbico a 90°",
      "fracture": "Irregular",
      "density": "1.99",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Sabor salado amargo picante diagnóstico, más soluble que la halita.",
      "occurrencesEcuador": "Evaporitas marinas potásicas."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio negativo (n = 1.490)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo (Negro en XPL)",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "atacamita",
    "name": "Atacamita",
    "englishName": "Atacamite",
    "aliases": [
      "atacamite",
      "arena de atacama"
    ],
    "formula": "Cu₂Cl(OH)₃",
    "group": "Haluros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0 - 3.5",
      "streak": "Verde manzana",
      "luster": "Diamantino a vítreo",
      "cleavage": "Perfecto {010}",
      "fracture": "Concoidea",
      "density": "3.75",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color verde esmeralda brillante a verde oscuro en zonas desérticas de oxidación de cobre.",
      "occurrencesEcuador": "Zona de oxidación de depósitos de cobre en climas áridos."
    },
    "opticalProps": {
      "pplColor": "Verde esmeralda brillante a amarillo verdoso",
      "pleochroism": "Fuerte",
      "relief": "Muy alto positivo (n = 1.83 - 1.88)",
      "birefringence": 0.05,
      "birefringenceOrder": "3.er orden",
      "extinction": "Recta",
      "twinning": "Maclas laminares",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "carnalita",
    "name": "Carnalita",
    "englishName": "Carnallite",
    "aliases": [
      "carnallite"
    ],
    "formula": "KMgCl₃ · 6H₂O",
    "group": "Haluros",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Blanca",
      "luster": "Graso a vítreo",
      "cleavage": "Ausente",
      "fracture": "Concoidea",
      "density": "1.60",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Haluro muy delicuescente de sabor fuertemente amargo y fosforescencia al frotar.",
      "occurrencesEcuador": "Depósitos evaporíticos marinos potásicos."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Bajo negativo (n = 1.46)",
      "birefringence": 0.009,
      "birefringenceOrder": "1.er orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "criolita",
    "name": "Criolita",
    "englishName": "Cryolite",
    "aliases": [
      "piedra de hielo",
      "ice stone",
      "cryolite"
    ],
    "formula": "Na₃AlF₆",
    "group": "Haluros",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Blanca",
      "luster": "Vítreo a graso",
      "cleavage": "Parting pseudo-cúbico a 90°",
      "fracture": "Irregular",
      "density": "2.97",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Índice de refracción casi idéntico al agua (1.338), 'desaparece' al sumergirse en agua.",
      "occurrencesEcuador": "Pegmatitas alcalinas graníticas ricas en flúor."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido",
      "pleochroism": "Nulo",
      "relief": "Muy bajo negativo (n = 1.338, n << bálsamo)",
      "birefringence": 0.001,
      "birefringenceOrder": "Casi isótropo (Gris muy oscuro)",
      "extinction": "Oblicua baja",
      "twinning": "Maclas polisintéticas múltiples complejas",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "clorargirita",
    "name": "Clorargirita ('Plata córnea')",
    "englishName": "Chlorargyrite",
    "aliases": [
      "horn silver",
      "cerargirita",
      "chlorargyrite",
      "plata cornea"
    ],
    "formula": "AgCl",
    "group": "Haluros",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5",
      "streak": "Blanca que oscurece",
      "luster": "Resinoso a adamantino (córneo)",
      "cleavage": "Sin exfoliación",
      "fracture": "Séctil (se corta como cera)",
      "density": "5.56",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena de plata, aspecto de cera o cuerno (plata córnea), altamente séctil, oscurece a la luz.",
      "occurrencesEcuador": "Zona de oxidación supérgena de depósitos de plata en climas áridos."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido a grisáceo",
      "pleochroism": "Nulo",
      "relief": "Extremadamente alto positivo (n = 2.07)",
      "birefringence": 0.0,
      "birefringenceOrder": "Isótropo",
      "extinction": "Isótropo",
      "twinning": "Ausente",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "apatito",
    "name": "Apatito (Fluorapatito)",
    "englishName": "Apatite",
    "aliases": [
      "fluorapatite",
      "hidroxiapatito",
      "fosforita",
      "fluorapatito",
      "apatite",
      "phosphate rock"
    ],
    "formula": "Ca₅(PO₄)₃(F,Cl,OH)",
    "group": "Fosfatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Imperfecto basal {0001}",
      "fracture": "Concoidea",
      "density": "3.20",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 5 (estándar escala Mohs, se raya con navaja de acero), prismas hexagonales.",
      "occurrencesEcuador": "Accesorio en rocas ígneas andinas, pegmatitas y depósitos sedimentarios de fosforita."
    },
    "opticalProps": {
      "pplColor": "Incoloro y límpido en prismas o secciones basales hexagonales",
      "pleochroism": "Nulo a muy débil",
      "relief": "Medio positivo (n = 1.633 - 1.638)",
      "birefringence": 0.003,
      "birefringenceOrder": "1.er orden muy bajo (Gris plomo de primer orden)",
      "extinction": "Recta paralela al prisma con elongación negativa",
      "twinning": "Rara",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "monacita",
    "name": "Monacita",
    "englishName": "Monazite",
    "aliases": [
      "monazite-(ce)",
      "monazite"
    ],
    "formula": "(Ce,La,Nd,Th)PO₄",
    "group": "Fosfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.0,
      "mohsRange": "5.0 - 5.5",
      "streak": "Blanca a gris",
      "luster": "Diamantino a resinoso",
      "cleavage": "Bueno {100}",
      "fracture": "Concoidea",
      "density": "5.15",
      "hclReaction": false,
      "magnetism": "Radiactivo / paramagnético",
      "diagnosticFeatures": "Mena mayor de torio y tierras raras ligeras, arenas pesadas de color amarillo marrón.",
      "occurrencesEcuador": "Accesorio en granitos de la Cordillera Real y arenas aluviales."
    },
    "opticalProps": {
      "pplColor": "Amarillo claro a pardo amarillento",
      "pleochroism": "Débil",
      "relief": "Muy alto positivo (n = 1.78 - 1.84)",
      "birefringence": 0.05,
      "birefringenceOrder": "3.er a 4.° orden muy vivo",
      "extinction": "Oblicua baja (2° - 10°)",
      "twinning": "Maclas en {100}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "turquesa",
    "name": "Turquesa",
    "englishName": "Turquoise",
    "aliases": [
      "turquoise",
      "calaite"
    ],
    "formula": "CuAl₆(PO₄)₄(OH)₈ · 4H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.0 - 6.0",
      "streak": "Azul celeste a blanca",
      "luster": "Céreo a mate",
      "cleavage": "Perfecto {001} (microscópico)",
      "fracture": "Concoidea",
      "density": "2.70",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul cielo a azul turquesa en nódulos y venillas en zonas de alteración de cobre.",
      "occurrencesEcuador": "Zona de oxidación superficial supérgena de pórfidos de cobre."
    },
    "opticalProps": {
      "pplColor": "Azul turquesa claro a incoloro",
      "pleochroism": "Débil",
      "relief": "Alto positivo (n = 1.61 - 1.65)",
      "birefringence": 0.04,
      "birefringenceOrder": "2.° a 3.er orden (criptocristalino)",
      "extinction": "Ondulante",
      "twinning": "Agregados criptocristalinos",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "autunita",
    "name": "Autunita",
    "englishName": "Autunite",
    "aliases": [
      "autunite"
    ],
    "formula": "Ca(UO₂)₂(PO₄)₂ · 10-12H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Amarilla",
      "luster": "Perlado a vítreo",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Micácea",
      "density": "3.10",
      "hclReaction": false,
      "magnetism": "Fuertemente radiactivo",
      "diagnosticFeatures": "Color amarillo verdoso fluorescente intenso bajo luz UV, hojuelas tabulares.",
      "occurrencesEcuador": "Zona de oxidación de minerales primarios de uranio."
    },
    "opticalProps": {
      "pplColor": "Amarillo canario a amarillo verdoso",
      "pleochroism": "Fuerte",
      "relief": "Medio positivo (n = 1.57)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden",
      "extinction": "Recta",
      "twinning": "Agregados laminares",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "torbernita",
    "name": "Torbernita ('Mica de uranio')",
    "englishName": "Torbernite",
    "aliases": [
      "copper uranite",
      "torbernite",
      "uranita verde"
    ],
    "formula": "Cu(UO₂)₂(PO₄)₂ · 12H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Tetragonal",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.0 - 2.5",
      "streak": "Verde pálida",
      "luster": "Perlado a vítreo",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Micácea",
      "density": "3.22",
      "hclReaction": false,
      "magnetism": "Fuertemente radiactivo",
      "diagnosticFeatures": "Tablas cuadradas de color verde esmeralda vivo radiactivas en zonas oxidadas de U-Cu.",
      "occurrencesEcuador": "Zona de oxidación de yacimientos de uranio con cobre."
    },
    "opticalProps": {
      "pplColor": "Verde esmeralda a verde manzana",
      "pleochroism": "Marcado (Verde esmeralda a verde azulado)",
      "relief": "Medio positivo (n = 1.59)",
      "birefringence": 0.005,
      "birefringenceOrder": "Colores anómalos rojo violáceo",
      "extinction": "Recta",
      "twinning": "Agregados laminares",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "piromorfita",
    "name": "Piromorfita",
    "englishName": "Pyromorphite",
    "aliases": [
      "green lead ore",
      "pyromorphite"
    ],
    "formula": "Pb₅(PO₄)₃Cl",
    "group": "Fosfatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Resinoso a diamantino",
      "cleavage": "Imperfecto",
      "fracture": "Subconcoidea",
      "density": "7.04",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Prismas hexagonales verdes en forma de barril, muy pesada (7.0), mena de plomo.",
      "occurrencesEcuador": "Zona de oxidación de vetas de galena."
    },
    "opticalProps": {
      "pplColor": "Verde amarillento a incoloro",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 2.05)",
      "birefringence": 0.01,
      "birefringenceOrder": "1.er orden brillante",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "mimetita",
    "name": "Mimetita",
    "englishName": "Mimetite",
    "aliases": [
      "campilita",
      "mimetite"
    ],
    "formula": "Pb₅(AsO₄)₃Cl",
    "group": "Fosfatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Resinoso a diamantino",
      "cleavage": "Imperfecto",
      "fracture": "Subconcoidea",
      "density": "7.24",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Prismas hexagonales amarillo anaranjados en forma de barril, mimetiza a piromorfita.",
      "occurrencesEcuador": "Zona de oxidación de depósitos de plomo-arsénico."
    },
    "opticalProps": {
      "pplColor": "Amarillo a incoloro",
      "pleochroism": "Nulo",
      "relief": "Muy alto positivo (n = 2.13)",
      "birefringence": 0.015,
      "birefringenceOrder": "1.er a 2.° orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "vanadinita",
    "name": "Vanadinita",
    "englishName": "Vanadinite",
    "aliases": [
      "vanadinite"
    ],
    "formula": "Pb₅(VO₄)₃Cl",
    "group": "Fosfatos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 3.0,
      "mohsRange": "3.0",
      "streak": "Blanca a amarilla",
      "luster": "Diamantino a resinoso",
      "cleavage": "Sin exfoliación",
      "fracture": "Concoidea",
      "density": "6.88",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Prismas hexagonales perfectos de color rojo rubí anaranjado brillante, muy pesada.",
      "occurrencesEcuador": "Zona de oxidación de depósitos de plomo en zonas áridas."
    },
    "opticalProps": {
      "pplColor": "Amarillo dorado a rojo anaranjado",
      "pleochroism": "Débil",
      "relief": "Extremadamente alto (n = 2.35 - 2.41)",
      "birefringence": 0.06,
      "birefringenceOrder": "Órdenes superiores",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Uniaxial (-)"
    }
  },
  {
    "id": "wavellita",
    "name": "Wavellita",
    "englishName": "Wavellite",
    "aliases": [
      "wavellite"
    ],
    "formula": "Al₃(PO₄)₂(OH,F)₃ · 5H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto en {110}",
      "fracture": "Astillosa",
      "density": "2.36",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Agregados esféricos radiados en rosetas verdes en fracturas de rocas fosfatadas.",
      "occurrencesEcuador": "Fisuras en rocas pelíticas y fosfatos hidrotermales."
    },
    "opticalProps": {
      "pplColor": "Incoloro a verde pálido",
      "pleochroism": "Débil",
      "relief": "Bajo positivo (n = 1.52 - 1.55)",
      "birefringence": 0.025,
      "birefringenceOrder": "2.° orden",
      "extinction": "Recta",
      "twinning": "Estructura fibroso-radial perfecta en abanico",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "vivianita",
    "name": "Vivianita",
    "englishName": "Vivianite",
    "aliases": [
      "blue iron earth",
      "vivianite"
    ],
    "formula": "Fe₃(PO₄)₂ · 8H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.0",
      "streak": "Blanca que azulea al oxidarse",
      "luster": "Perlado a vítreo",
      "cleavage": "Perfecto {010} (láminas flexibles)",
      "fracture": "Micácea",
      "density": "2.68",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Incolora en origen, se torna azul índigo profundo intenso al contacto con la luz/aire.",
      "occurrencesEcuador": "Sedimentos lacustres ricos en materia orgánica y vetas hidrotermales de baja T."
    },
    "opticalProps": {
      "pplColor": "Azul intenso a verde azulado profundo",
      "pleochroism": "Extremadamente fuerte (Azul índigo - Verde esmeralda - Amarillo)",
      "relief": "Bajo a medio positivo (n = 1.58 - 1.63)",
      "birefringence": 0.05,
      "birefringenceOrder": "3.er orden",
      "extinction": "Oblicua (28°)",
      "twinning": "Maclas simples en {100}",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "escorodita",
    "name": "Escorodita",
    "englishName": "Scorodite",
    "aliases": [
      "scorodite",
      "arsenato de hierro"
    ],
    "formula": "Fe³⁺AsO₄ · 2H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 3.5,
      "mohsRange": "3.5 - 4.0",
      "streak": "Blanca",
      "luster": "Vítreo a resinoso",
      "cleavage": "Imperfecto",
      "fracture": "Subconcoidea",
      "density": "3.28",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color verde puerro a azul verdoso, producto común de oxidación de arsenopirita.",
      "occurrencesEcuador": "Sombreros de alteración de vetas arsenicales y auríferas en Portovelo."
    },
    "opticalProps": {
      "pplColor": "Verde pálido a azul verdoso límpido",
      "pleochroism": "Moderado",
      "relief": "Alto positivo (n = 1.78 - 1.82)",
      "birefringence": 0.036,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Recta",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "eritrina",
    "name": "Eritrina ('Flores de cobalto')",
    "englishName": "Erythrite",
    "aliases": [
      "flores de cobalto",
      "erythrite",
      "cobalt bloom"
    ],
    "formula": "Co₃(AsO₄)₂ · 8H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "1.5 - 2.5",
      "streak": "Rosa violácea",
      "luster": "Nacarado a diamantino",
      "cleavage": "Perfecto {010}",
      "fracture": "Micácea",
      "density": "3.06",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rosa carmesí brillante a magenta ('flores de cobalto'), guía de arseniuros de cobalto.",
      "occurrencesEcuador": "Zona de oxidación sobre cobaltita y skutterudita."
    },
    "opticalProps": {
      "pplColor": "Rosa fucsia intenso a rojo pálido",
      "pleochroism": "Muy fuerte (Rosa fucsia - Rojo violeta - Incoloro)",
      "relief": "Medio a alto positivo (n = 1.62 - 1.69)",
      "birefringence": 0.07,
      "birefringenceOrder": "3.er orden brillante",
      "extinction": "Oblicua (31°)",
      "twinning": "Agregados en abanico",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "annabergita",
    "name": "Annabergita ('Flores de níquel')",
    "englishName": "Annabergite",
    "aliases": [
      "annabergite",
      "flores de niquel",
      "nickel bloom"
    ],
    "formula": "Ni₃(AsO₄)₂ · 8H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "1.5 - 2.5",
      "streak": "Verde manzana",
      "luster": "Perlado a mate",
      "cleavage": "Perfecto {010}",
      "fracture": "Micácea",
      "density": "3.07",
      "hclReaction": true,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color verde manzana brillante ('flores de níquel'), guía de alteración de niquelina.",
      "occurrencesEcuador": "Costras de oxidación sobre sulfuros y arseniuros de níquel."
    },
    "opticalProps": {
      "pplColor": "Verde manzana a incoloro",
      "pleochroism": "Moderado",
      "relief": "Medio positivo (n = 1.62 - 1.68)",
      "birefringence": 0.06,
      "birefringenceOrder": "3.er orden",
      "extinction": "Oblicua",
      "twinning": "Agregados terrosos a laminares",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "ambligonita",
    "name": "Ambligonita",
    "englishName": "Amblygonite",
    "aliases": [
      "montebrasita",
      "amblygonite"
    ],
    "formula": "(Li,Na)AlPO₄(F,OH)",
    "group": "Fosfatos",
    "crystalSystem": "Triclínico",
    "fieldProps": {
      "mohs": 6.0,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo a perlado",
      "cleavage": "Perfecto {001} y bueno {100}",
      "fracture": "Irregular",
      "density": "3.05",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Mena mayor de litio en pegmatitas, aspecto similar al feldespato con clivaje brillante.",
      "occurrencesEcuador": "Pegmatitas graníticas ricas en litio y fósforo."
    },
    "opticalProps": {
      "pplColor": "Incoloro",
      "pleochroism": "Nulo",
      "relief": "Medio positivo (n = 1.58 - 1.60)",
      "birefringence": 0.02,
      "birefringenceOrder": "2.° orden vivo",
      "extinction": "Oblicua",
      "twinning": "Maclas polisintéticas en dos direcciones cruzadas",
      "opticalSign": "Biaxial (-/+)"
    }
  },
  {
    "id": "lazulita",
    "name": "Lazulita",
    "englishName": "Lazulite",
    "aliases": [
      "lazulite"
    ],
    "formula": "MgAl₂(PO₄)₂(OH)₂",
    "group": "Fosfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 5.5,
      "mohsRange": "5.5 - 6.0",
      "streak": "Blanca",
      "luster": "Vítreo",
      "cleavage": "Pobre",
      "fracture": "Irregular",
      "density": "3.14",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color azul cielo a azul índigo profundo en cristales bipiramidales en cuarcitas.",
      "occurrencesEcuador": "Rocas metamórficas de alta presión y cuarcitas hidrotermales."
    },
    "opticalProps": {
      "pplColor": "Azul cielo a incoloro",
      "pleochroism": "Extremadamente fuerte (Azul brillante a incoloro)",
      "relief": "Medio a alto positivo (n = 1.61 - 1.64)",
      "birefringence": 0.031,
      "birefringenceOrder": "2.° a 3.er orden",
      "extinction": "Oblicua",
      "twinning": "Maclas laminares simples",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "carnotita",
    "name": "Carnotita",
    "englishName": "Carnotite",
    "aliases": [
      "carnotite"
    ],
    "formula": "K₂(UO₂)₂(VO₄)₂ · 3H₂O",
    "group": "Fosfatos",
    "crystalSystem": "Monoclínico",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0",
      "streak": "Amarilla",
      "luster": "Mate a perlado",
      "cleavage": "Perfecto basal {001}",
      "fracture": "Terrosa",
      "density": "4.70",
      "hclReaction": true,
      "magnetism": "Fuertemente radiactivo",
      "diagnosticFeatures": "Masa terrosa o costras amarillo canario brillante, mena de uranio y vanadio.",
      "occurrencesEcuador": "Areniscas continentales y sedimentos con materia orgánica."
    },
    "opticalProps": {
      "pplColor": "Amarillo brillante a amarillo verdoso",
      "pleochroism": "Fuerte",
      "relief": "Muy alto positivo (n = 1.75 - 1.92)",
      "birefringence": 0.17,
      "birefringenceOrder": "Extremo",
      "extinction": "Recta",
      "twinning": "Agregados terrosos",
      "opticalSign": "Biaxial (-)"
    }
  },
  {
    "id": "oro",
    "name": "Oro Nativo",
    "englishName": "Gold",
    "aliases": [
      "oro nativo",
      "gold",
      "oro aluvial",
      "native gold",
      "oro"
    ],
    "formula": "Au (con trazas de Ag)",
    "group": "Elementos Nativos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Amarillo oro brillante",
      "luster": "Metálico muy vivo",
      "cleavage": "Sin exfoliación",
      "fracture": "Astillosa (altamente maleable y dúctil)",
      "density": "19.30",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color amarillo oro inalterable, altísima densidad (19.3), maleable (se aplasta sin romperse). Si la raya amarilla se distingue poco en la placa blanca, prueba con porcelana negra sin esmaltar.",
      "occurrencesEcuador": "Placeres aluviales de Nambija, Zamora, Ponce Enríquez, Portovelo y Río Santiago."
    },
    "opticalProps": {
      "pplColor": "Opaco (Amarillo oro brillante cegador en luz reflejada pulida)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida (Completamente negro)",
      "extinction": "Opaco",
      "twinning": "Maclas de la Espinela en {111} y pepitas dendríticas",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "electrum",
    "name": "Electrum (Oro argentífero)",
    "englishName": "Electrum",
    "aliases": [
      "oro argentifero",
      "oro verde",
      "electrum",
      "green gold"
    ],
    "formula": "Au₀.₆Ag₀.₄ (aleación natural Au-Ag)",
    "group": "Elementos Nativos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Amarillo pálido metálico",
      "luster": "Metálico muy vivo",
      "cleavage": "Sin exfoliación",
      "fracture": "Maleable",
      "density": "15.50",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Aleación natural de oro con >20% de plata, color amarillo limón pálido a plateado.",
      "occurrencesEcuador": "Yacimientos epitermales de baja a intermedia sulfuración en Fruta del Norte y Portovelo."
    },
    "opticalProps": {
      "pplColor": "Opaco (Amarillo blanquecino brillante en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Dendrítico arborescente",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "plata",
    "name": "Plata Nativa",
    "englishName": "Silver",
    "aliases": [
      "plata",
      "plata nativa",
      "silver",
      "native silver"
    ],
    "formula": "Ag",
    "group": "Elementos Nativos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Blanco plateada brillante",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Dentellada (maleable)",
      "density": "10.50",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color blanco plata que se empaña a negro (pátina de acantita), hábito en hilos y ramas.",
      "occurrencesEcuador": "Zona de cementación supérgena de vetas polimetálicas de San Bartolomé y Pilzhum."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco puro brillante con la mayor reflectancia de los minerales)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Alambres y agregados dendríticos ramificados",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "cobre",
    "name": "Cobre Nativo",
    "englishName": "Copper",
    "aliases": [
      "copper",
      "cobre nativo",
      "native copper",
      "cobre"
    ],
    "formula": "Cu",
    "group": "Elementos Nativos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 2.5,
      "mohsRange": "2.5 - 3.0",
      "streak": "Rojo cobre metálica",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Dentellada (maleable)",
      "density": "8.94",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color rojo cobre característico, se empaña a verde (malaquita), maleable y dúctil.",
      "occurrencesEcuador": "Vesículas en lavas basálticas y zonas de enriquecimiento en pórfidos de cobre."
    },
    "opticalProps": {
      "pplColor": "Opaco (Rojo cobre rosado brillante en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas en {111} y masas arborescentes",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "platino",
    "name": "Platino Nativo",
    "englishName": "Platinum",
    "aliases": [
      "platino",
      "platinum",
      "native platinum",
      "platino nativo"
    ],
    "formula": "Pt (con Fe, Ir, Os)",
    "group": "Elementos Nativos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 4.0,
      "mohsRange": "4.0 - 4.5",
      "streak": "Gris acero brillante",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Dentellada (maleable)",
      "density": "21.45",
      "hclReaction": false,
      "magnetism": "Paramagnético / ferromagnético",
      "diagnosticFeatures": "Color gris acero brillante, densidad extrema (21.4), maleable, infusible e insoluble.",
      "occurrencesEcuador": "Placeres aluviales derivados de complejos ultramáficos en Esmeraldas y Amazonía."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco plateado brillante en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "osmio",
    "name": "Osmio Nativo (Osmiridio)",
    "englishName": "Osmium",
    "aliases": [
      "osmiridio",
      "osmium",
      "osmiridium",
      "iridiosmio"
    ],
    "formula": "(Os,Ir)",
    "group": "Elementos Nativos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 7.0,
      "mohsRange": "6.0 - 7.0",
      "streak": "Gris azulada brillante",
      "luster": "Metálico",
      "cleavage": "Perfecto {0001}",
      "fracture": "Dúctil limitado",
      "density": "22.59",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "El elemento natural más denso de la Tierra (22.6 g/cm³), granos planos hexagonales.",
      "occurrencesEcuador": "Placeres aluviales ultramáficos asociados a platino."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco azulado brillante en luz reflejada con marcada anisotropía)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Anisótropo metálico"
    }
  },
  {
    "id": "iridio",
    "name": "Iridio Nativo",
    "englishName": "Iridium",
    "aliases": [
      "iridio",
      "iridium"
    ],
    "formula": "(Ir,Os,Pt)",
    "group": "Elementos Nativos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 6.5,
      "mohsRange": "6.0 - 6.5",
      "streak": "Blanco plateada",
      "luster": "Metálico",
      "cleavage": "Sin exfoliación",
      "fracture": "Maleable",
      "density": "22.56",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Elemento nativo ultradenso, infusible, resistente a todos los ácidos incluido agua regia.",
      "occurrencesEcuador": "Placeres platiníferos de complejos ultramáficos."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco brillante en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "mercurio",
    "name": "Mercurio Nativo",
    "englishName": "Mercury",
    "aliases": [
      "azogue",
      "quicksilver",
      "mercurio liquido",
      "mercury"
    ],
    "formula": "Hg",
    "group": "Elementos Nativos",
    "crystalSystem": "Líquido a T ambiente",
    "fieldProps": {
      "mohs": 0.0,
      "mohsRange": "0.0 (Líquido)",
      "streak": "Líquida brillante",
      "luster": "Metálico líquido",
      "cleavage": "Sin exfoliación",
      "fracture": "Líquido",
      "density": "13.54",
      "hclReaction": false,
      "magnetism": "Diamagnético",
      "diagnosticFeatures": "Único mineral metálico líquido a temperatura ambiente, gotitas plateadas esféricas móviles.",
      "occurrencesEcuador": "Asociado a cinabrio en depósitos epitermales y zonas geotérmicas activas."
    },
    "opticalProps": {
      "pplColor": "Opaco (Esferas reflectantes líquidas)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Isótropo metálico"
    }
  },
  {
    "id": "azufre",
    "name": "Azufre Nativo",
    "englishName": "Sulfur",
    "aliases": [
      "azufre nativo",
      "azufre",
      "sulphur",
      "native sulfur",
      "sulfur"
    ],
    "formula": "S₈",
    "group": "Elementos Nativos",
    "crystalSystem": "Ortorrómbico",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.5 - 2.5",
      "streak": "Blanca a amarilla",
      "luster": "Resinoso a graso",
      "cleavage": "Imperfecto en {001}",
      "fracture": "Concoidea",
      "density": "2.07",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Color amarillo canario vivo, arde con llama azul y olor asfixiante a SO2, muy frágil.",
      "occurrencesEcuador": "Sublimados en fumarolas de volcanes activos (Cotopaxi, Tungurahua, Guagua Pichincha)."
    },
    "opticalProps": {
      "pplColor": "Amarillo limón pálido a incoloro límpido",
      "pleochroism": "Débil",
      "relief": "Extremadamente alto positivo (n = 1.957 - 2.245)",
      "birefringence": 0.288,
      "birefringenceOrder": "Extremo (Blanco de orden superior iridiscente)",
      "extinction": "Recta paralela a la elongación",
      "twinning": "Ausente",
      "opticalSign": "Biaxial (+)"
    }
  },
  {
    "id": "diamante",
    "name": "Diamante",
    "englishName": "Diamond",
    "aliases": [
      "diamante",
      "bort",
      "carbonado",
      "diamond",
      "carbono diamante"
    ],
    "formula": "C",
    "group": "Elementos Nativos",
    "crystalSystem": "Isométrico",
    "fieldProps": {
      "mohs": 10.0,
      "mohsRange": "10.0",
      "streak": "Incolora",
      "luster": "Adamantino supremo",
      "cleavage": "Perfecto octaédrico en cuatro direcciones {111}",
      "fracture": "Concoidea",
      "density": "3.52",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 10 (la sustancia natural más dura conocida), brillo diamantino y alta dispersión.",
      "occurrencesEcuador": "Kimberlitas, lamproítas y placeres aluviales cratónicos."
    },
    "opticalProps": {
      "pplColor": "Incoloro límpido con relieve supremo",
      "pleochroism": "Nulo",
      "relief": "Extremadamente alto positivo (n = 2.417)",
      "birefringence": 0.0,
      "birefringenceOrder": "Completamente isótropo (Extinción absoluta en XPL)",
      "extinction": "Isótropo permanente 360°",
      "twinning": "Macla de la Espinela en {111}",
      "opticalSign": "Isótropo"
    }
  },
  {
    "id": "grafito",
    "name": "Grafito",
    "englishName": "Graphite",
    "aliases": [
      "grafito",
      "plombagina",
      "graphite",
      "black lead"
    ],
    "formula": "C",
    "group": "Elementos Nativos",
    "crystalSystem": "Hexagonal",
    "fieldProps": {
      "mohs": 1.5,
      "mohsRange": "1.0 - 2.0",
      "streak": "Negra a gris plomo",
      "luster": "Metálico a terroso",
      "cleavage": "Perfecto basal {0001} (hojuelas flexibles untuosas)",
      "fracture": "Micácea",
      "density": "2.23",
      "hclReaction": false,
      "magnetism": "Ninguno",
      "diagnosticFeatures": "Dureza 1.5, mancha el papel y los dedos de gris negro, tacto untuoso grasoso.",
      "occurrencesEcuador": "Esquistos grafitosos de la Cordillera Real (Unidad Agoyán) y carbones metamorfizados."
    },
    "opticalProps": {
      "pplColor": "Opaco (Pardo grisáceo con birreflectancia extrema en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Ausente",
      "opticalSign": "Anisótropo metálico extremo"
    }
  },
  {
    "id": "bismuto",
    "name": "Bismuto Nativo",
    "englishName": "Bismuth",
    "aliases": [
      "native bismuth",
      "bismuto",
      "bismuth",
      "bismuto nativo"
    ],
    "formula": "Bi",
    "group": "Elementos Nativos",
    "crystalSystem": "Trigonal",
    "fieldProps": {
      "mohs": 2.0,
      "mohsRange": "2.0 - 2.5",
      "streak": "Gris plateada",
      "luster": "Metálico con tinte rosado",
      "cleavage": "Perfecto {0001}",
      "fracture": "Séctil",
      "density": "9.78",
      "hclReaction": false,
      "magnetism": "Fuertemente diamagnético",
      "diagnosticFeatures": "Color blanco plateado con brillo metálico irisado y tinte rosado rojizo.",
      "occurrencesEcuador": "Vetas hidrotermales de alta temperatura en Nambija."
    },
    "opticalProps": {
      "pplColor": "Opaco (Blanco cremoso con tono rosado en luz reflejada)",
      "pleochroism": "Opaco",
      "relief": "Opaco",
      "birefringence": 0.0,
      "birefringenceOrder": "Opaco en luz transmitida",
      "extinction": "Opaco",
      "twinning": "Maclas laminares múltiples",
      "opticalSign": "Anisótropo metálico"
    }
  }
];

window.MINERALS_DATA = MINERALS_DATA;
