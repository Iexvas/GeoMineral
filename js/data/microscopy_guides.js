// Detalles didácticos asociados al archivo de cada recurso del catálogo.
// panel: [ancho original, alto original, x, y, ancho, alto].
// detailSrc contiene el panel independiente con la máxima nitidez disponible.
const MICROSCOPY_GUIDES = {
  "aegirina": [{
    src: "assets/microscopy/collections/aegirina.jpg",
    note: "Busca los microlitos dispuestos en abanicos entre los cristales largos de ortosa. Fíjate en cómo los cristales finos de aegirina divergen desde un punto común."
  }],
  "allanita": [{
    src: "assets/microscopy/collections/allanita.png",
    panel: [1533, 2100, 768, 1079, 759, 521],
    detailSrc: "assets/microscopy/panels/allanita.webp",
    note: "El rótulo «Allanite» señala el grano oscuro alargado junto a la biotita. Las flechas amarillas indican granos de circón zonado en el mismo campo."
  }],
  "almandino": [{
    src: "assets/microscopy/collections/almandino.png",
    panel: [1967, 1049, 8, 4, 604, 484],
    detailSrc: "assets/microscopy/panels/almandino.webp",
    mode: "Microscopía binocular",
    note: "Observa los granos rosados separados de la muestra. La imagen muestra su aspecto y el estudio confirma por análisis la composición de almandino."
  }],
  "alunita": [{
    src: "assets/microscopy/collections/alunita.jpg",
    panel: [709, 312, 579, 175, 129, 112],
    detailSrc: "assets/microscopy/panels/alunita.webp",
    mode: "Mapa químico (EDS)",
    title: "Alunita en ceniza del Tungurahua",
    note: "Busca «S» en la zona rosada inferior. Allí se concentra el sulfato de potasio y aluminio identificado como alunita. El color representa la composición en el mapa."
  }],
  "andradita": [{
    src: "assets/microscopy/publications/minerals-13-01537-g010-550.jpg",
    panel: [550, 639, 261, 460, 287, 176],
    detailSrc: "assets/microscopy/panels/andradita.webp",
    mode: "XPL",
    note: "El granate oscuro marcado «Grt (I)» es andradita. Los bordes localmente claros corresponden a grosularia y la calcita ocupa las fracturas del cristal."
  }],
  "antofilita": [{
    src: "assets/microscopy/collections/antofilita.jpg",
    note: "Los haces contienen fibras de antofilita asbestiforme. Busca los extremos de los haces, donde se distinguen fibras individuales y su forma alargada."
  }],
  "atacamita": [{
    src: "assets/microscopy/publications/minerals-09-00730-g014-550.jpg",
    panel: [446, 550, 224, 2, 220, 181],
    detailSrc: "assets/microscopy/panels/atacamita.webp",
    note: "Busca «Atc» en el borde de las cavidades. En esta muestra la atacamita forma un recubrimiento alrededor del hueco relleno de elpasolita."
  }],
  "auricalcita": [{
    src: "assets/microscopy/publications/minerals-13-00296-g010-550.jpg",
    panel: [550, 439, 276, 220, 272, 217],
    detailSrc: "assets/microscopy/panels/auricalcita.webp",
    note: "Busca «Aur» en el relleno que contiene multitud de cristales finos. Ese conjunto acicular aparece entre la smithsonita («Sm») y la hemimorfita («Cal»)."
  }],
  "autunita": [{
    src: "assets/microscopy/publications/minerals-12-00307-g008-550.jpg",
    note: "Los cristales de autunita son láminas planas. Mira los escalones que forman los bordes cuando se apilan varias láminas."
  }],
  "azufre": [{
    src: "assets/microscopy/publications/minerals-09-00245-g003-550.jpg",
    panel: [550, 396, 2, 2, 271, 193],
    detailSrc: "assets/microscopy/panels/azufre.webp",
    mode: "Luz transmitida",
    note: "El azufre es el material claro que contiene las inclusiones oscuras. Fíjate en los pequeños puntos y en cómo algunos se distribuyen en trazos dentro del cristal."
  }],
  "berilo": [{
    src: "assets/microscopy/publications/minerals-12-00497-g007-550.jpg",
    panel: [550, 321, 2, 2, 135, 104],
    detailSrc: "assets/microscopy/panels/berilo.webp",
    title: "Zonas de crecimiento en berilo",
    note: "Sigue las bandas poligonales que se repiten dentro del mismo grano. Los cambios de gris delimitan las zonas de crecimiento del berilo en esta imagen electrónica."
  }],
  "calaverita": [{
    src: "assets/microscopy/publications/minerals-13-00568-g010-550.jpg",
    panel: [550, 295, 2, 1, 134, 126],
    detailSrc: "assets/microscopy/panels/calaverita.webp",
    note: "Localiza «Clv» en el pequeño relleno claro dentro de la pirita («Py»). El contraste electrónico permite seguir los límites de esa cavidad."
  }],
  "caolinita": [{
    src: "assets/microscopy/publications/minerals-11-01339-g007-550.jpg",
    panel: [474, 550, 238, 312, 235, 235],
    detailSrc: "assets/microscopy/panels/caolinita.webp",
    note: "Busca las láminas superpuestas de caolinita. En los bordes del agregado se distinguen las terminaciones de las capas."
  }],
  "carnalita": [{
    src: "assets/microscopy/publications/applsci-12-07183-g012-550.jpg",
    panel: [489, 550, 3, 3, 239, 178],
    detailSrc: "assets/microscopy/panels/carnalita.webp",
    note: "Fíjate en las franjas rectas que alternan entre claro y oscuro. Son dominios de macla dentro de un mismo cristal de carnalita."
  }],
  "carnotita": [{
    src: "assets/microscopy/publications/minerals-12-00353-g003-550.jpg",
    panel: [550, 321, 266, 163, 138, 64],
    detailSrc: "assets/microscopy/panels/carnotita.webp",
    mode: "Electrones retrodispersados",
    note: "Fíjate en los cristales alargados que se cruzan dentro del agregado. Algunos tienen forma de varilla y otros son tan finos que parecen agujas."
  }],
  "chabazita": [{
    src: "assets/microscopy/publications/materproc-05-00007-g001-550.jpg",
    panel: [550, 450, 2, 2, 272, 222],
    detailSrc: "assets/microscopy/panels/chabazita.webp",
    note: "Busca los cristales de caras planas y aristas rectas sobre el fragmento irregular. Su forma casi cúbica corresponde al hábito romboédrico de la chabazita."
  }],
  "clinoptilolita": [{
    src: "assets/microscopy/publications/minerals-10-00268-g006-550.jpg",
    panel: [486, 550, 2, 184, 240, 182],
    detailSrc: "assets/microscopy/panels/clinoptilolita.webp",
    note: "Busca la flecha «cl» en el borde del hueco. Los cristales de clinoptilolita se agrupan en el espacio entre fragmentos de vidrio volcánico."
  }],
  "clinozoisita": [{
    src: "assets/microscopy/collections/clinozoisita.jpg",
    panel: [708, 825, 3, 602, 350, 220],
    detailSrc: "assets/microscopy/panels/clinozoisita.webp",
    mode: "Electrones retrodispersados",
    note: "Ubica «Czo» en el grano de clinozoisita. El borde de textura fina corresponde a una intercrecencia de plagioclasa y anfíbol."
  }],
  "cloritoide": [{
    src: "assets/microscopy/collections/cloritoide.jpg",
    panel: [783, 955, 3, 302, 367, 287],
    detailSrc: "assets/microscopy/panels/cloritoide.webp",
    mode: "XPL",
    note: "Busca el gran cristal de cloritoide y sigue las fisuras que lo cruzan. En esta muestra la clorita crece en el interior de esas fracturas."
  }],
  "corindon": [{
    src: "assets/microscopy/publications/minerals-13-01557-g003-550.jpg",
    panel: [550, 219, 276, 1, 272, 217],
    detailSrc: "assets/microscopy/panels/corindon.webp",
    title: "Inclusión en un zafiro",
    note: "El zafiro es el cristal de corindón que ocupa el campo de fondo. La flecha destaca una aguja de diásporo dentro de una inclusión."
  }],
  "crisoberilo": [{
    src: "assets/microscopy/collections/crisoberilo.jpg",
    panel: [500, 192, 250, 1, 248, 190],
    detailSrc: "assets/microscopy/panels/crisoberilo.webp",
    mode: "XPL",
    note: "Busca «Cbrl» en el campo de luz polarizada cruzada. El rótulo ubica el crisoberilo entre los minerales vecinos que comparten la sección."
  }],
  "crisocola": [{
    src: "assets/microscopy/collections/crisocola.webp",
    panel: [1600, 940, 6, 89, 508, 428],
    detailSrc: "assets/microscopy/panels/crisocola.webp",
    title: "Crisocola antes del tratamiento",
    note: "Busca el punto marcado «Chrysocolla» en la superficie irregular del grano. El panel muestra la textura de la muestra antes del tratamiento de laboratorio."
  }],
  "crisotilo": [{
    src: "assets/microscopy/publications/fibers-07-00042-g003-550.jpg",
    panel: [550, 428, 275, 214, 272, 212],
    detailSrc: "assets/microscopy/panels/crisotilo.webp",
    note: "Sigue el haz oscuro que se curva a lo largo del campo. En los bordes se distinguen los filamentos de crisotilo que se separan del haz."
  }],
  "diamante": [{
    src: "assets/microscopy/collections/diamante.jpg",
    note: "El campo claro corresponde al cristal de diamante. Los pequeños cuerpos que se distinguen dentro son inclusiones de entre 5 y 10 µm."
  }],
  "diasporo": [{
    src: "assets/microscopy/publications/minerals-13-01557-g001-550.jpg",
    panel: [550, 208, 2, 1, 251, 206],
    detailSrc: "assets/microscopy/panels/diasporo.webp",
    title: "Diásporo dentro de un rubí",
    note: "Busca el agregado fibroso de diásporo dentro del rubí. La imagen muestra sus fibras antes del calentamiento, agrupadas alrededor del borde de la inclusión."
  }],
  "diopsido": [{
    src: "assets/microscopy/publications/minerals-14-00432-g005-550.jpg",
    panel: [550, 627, 2, 209, 272, 210],
    detailSrc: "assets/microscopy/panels/diopsido.webp",
    mode: "Luz polarizada",
    note: "Busca «Di» en el centro del campo y sigue su borde. Los cristales marcados «Tr», de tremolita, rodean al diópsido en esta muestra."
  }],
  "edenita": [{
    src: "assets/microscopy/collections/pargasita.jpg",
    panel: [709, 861, 281, 353, 206, 183],
    detailSrc: "assets/microscopy/panels/edenita.webp",
    mode: "Luz transmitida",
    note: "Busca «ed + ep» en la banda superior. El rótulo ubica la edenita asociada con epidota entre las capas que marcan la foliación de la roca."
  }],
  "epsomita": [{
    src: "assets/microscopy/publications/applsci-12-07183-g012-550.jpg",
    panel: [489, 550, 246, 185, 240, 179],
    detailSrc: "assets/microscopy/panels/epsomita.webp",
    note: "Busca la zona señalada «he + ep». La epsomita aparece junto a hexahidrita en el borde de un grano de kieserita («k»). El rótulo indica dónde se observa el reemplazo."
  }],
  "eritrina": [{
    src: "assets/microscopy/publications/minerals-15-00669-g006-550.jpg",
    panel: [550, 811, 2, 3, 272, 205],
    detailSrc: "assets/microscopy/panels/eritrina.webp",
    note: "Busca la flecha «Ery» en la fractura. La eritrina ocupa una parte del relleno que corta el grano de skutterudita."
  }],
  "esmectita": [{
    src: "assets/microscopy/publications/materials-17-02231-g001-550.jpg",
    panel: [550, 890, 276, 711, 272, 175],
    detailSrc: "assets/microscopy/panels/esmectita.webp",
    note: "Esta muestra es una esmectita natural rica en sodio. El relieve rugoso se debe al apilamiento y plegamiento de láminas finas, con bordes curvos visibles en la imagen."
  }],
  "espodumena": [{
    src: "assets/microscopy/publications/minerals-12-00589-g003-550.jpg",
    panel: [550, 416, 6, 5, 268, 200],
    detailSrc: "assets/microscopy/panels/espodumena.webp",
    note: "Busca «Spd» en el centro superior. Dentro del grano se distinguen trazas paralelas de exfoliación. El cuarzo («Qtz») y los feldespatos ocupan el espacio alrededor del cristal."
  }],
  "flogopita": [{
    src: "assets/microscopy/publications/fibers-07-00042-g008-550.jpg",
    panel: [550, 478, 302, 2, 246, 234],
    detailSrc: "assets/microscopy/panels/flogopita.webp",
    mode: "Microscopía electrónica de barrido",
    note: "Busca «Phl» en el sector superior izquierdo de la micrografía. El rótulo señala la flogopita entre los minerales de la roca."
  }],
  "gibbsita": [{
    src: "assets/microscopy/publications/minerals-10-00034-g013-550.jpg",
    panel: [550, 479, 276, 2, 272, 236],
    detailSrc: "assets/microscopy/panels/gibbsita.webp",
    note: "La flecha «Gbs» señala los pequeños granos de gibbsita próximos al borde de la vena. La uranofana es la otra fase identificada en el mismo campo."
  }],
  "glauconita": [{
    src: "assets/microscopy/publications/minerals-09-00625-g003-550.jpg",
    panel: [550, 429, 2, 23, 272, 195],
    detailSrc: "assets/microscopy/panels/glauconita.webp",
    note: "La micrografía amplía un grano de glauconita natural. Busca las láminas apiladas en la superficie y los bordes en los que se separan unas de otras."
  }],
  "grosularia": [{
    src: "assets/microscopy/publications/minerals-13-01537-g011-550.jpg",
    panel: [550, 621, 262, 209, 286, 206],
    detailSrc: "assets/microscopy/panels/grosularia.webp",
    note: "Busca el granate marcado «Grt». El estudio identifica este grano como grosularia. Los huecos y fisuras que lo atraviesan alojan cuarzo, calcita y feldespato."
  }],
  "grunerita": [{
    src: "assets/microscopy/publications/minerals-16-00308-g007-550.jpg",
    panel: [550, 399, 194, 267, 172, 125],
    detailSrc: "assets/microscopy/panels/grunerita.webp",
    mode: "Electrones retrodispersados",
    note: "«Gru» marca pequeños granos de grunerita dentro del apatito, identificado como «Ap» en el campo gris más claro."
  }],
  "halita": [{
    src: "assets/microscopy/publications/applsci-12-07183-g012-550.jpg",
    panel: [489, 550, 246, 3, 240, 178],
    detailSrc: "assets/microscopy/panels/halita.webp",
    note: "Busca «h» en las zonas negras que rodean los granos marcados «ca» (carnalita) y «k» (kieserita). La halita permanece oscura entre polarizadores cruzados por su carácter isotrópico."
  }],
  "hemimorfita": [{
    src: "assets/microscopy/publications/minerals-13-00296-g010-550.jpg",
    panel: [550, 439, 276, 2, 272, 217],
    detailSrc: "assets/microscopy/panels/hemimorfita.webp",
    note: "Busca «Cal» en la banda clara que acompaña a la auricalcita («Aur»). La banda se intercala con capas de smithsonita («Sm»)."
  }],
  "hiperstena": [{
    src: "assets/microscopy/collections/alunita.jpg",
    panel: [709, 312, 579, 43, 129, 98],
    detailSrc: "assets/microscopy/panels/hiperstena.webp",
    mode: "Mapa químico (EDS)",
    note: "La flecha «Opx» apunta al ortopiroxeno identificado como hiperstena en la ceniza. «Cpx» señala un clinopiroxeno vecino. Los colores representan la composición."
  }],
  "illita": [{
    src: "assets/microscopy/publications/minerals-11-01339-g007-550.jpg",
    panel: [474, 550, 238, 3, 235, 133],
    detailSrc: "assets/microscopy/panels/illita.webp",
    note: "Las capas de illita se ven de canto como trazos finos, próximos entre sí. Mira cómo esos trazos se agrupan en paquetes."
  }],
  "jadeita": [{
    src: "assets/microscopy/collections/jadeita.png",
    panel: [2000, 1663, 6, 7, 992, 758],
    detailSrc: "assets/microscopy/panels/jadeita.webp",
    note: "Busca las pequeñas inclusiones de fluido dentro de la jadeíta. Fíjate en el contraste del contorno para reconocerlas en el interior del cristal."
  }],
  "lawsonita": [{
    src: "assets/microscopy/publications/minerals-11-00399-g003-550.jpg",
    panel: [476, 550, 2, 365, 236, 183],
    detailSrc: "assets/microscopy/panels/lawsonita.webp",
    note: "Busca las franjas paralelas claras y oscuras en el cristal de lawsonita. Ese patrón corresponde a la repetición de la macla dentro del mismo grano."
  }],
  "lepidolita": [{
    src: "assets/microscopy/publications/minerals-12-00589-g003-550.jpg",
    panel: [550, 416, 280, 210, 266, 202],
    detailSrc: "assets/microscopy/panels/lepidolita.webp",
    note: "Busca «Lpd» en las zonas grises de los bordes y «Ms» en las láminas más claras. Los tonos corresponden al contraste electrónico y las etiquetas distinguen la lepidolita de la moscovita en este campo."
  }],
  "magnesita": [{
    src: "assets/microscopy/collections/magnesita.webp",
    panel: [1599, 601, 6, 2, 829, 597],
    detailSrc: "assets/microscopy/panels/magnesita.webp",
    note: "Observa los bordes angulosos y las caras de fractura de las partículas. La micrografía corresponde a magnesita natural triturada para el estudio."
  }],
  "margarita": [{
    src: "assets/microscopy/collections/margarita.png",
    panel: [1594, 1964, 14, 1416, 767, 540],
    detailSrc: "assets/microscopy/panels/margarita.webp",
    note: "Localiza el cristal claro y alargado en la parte central. Esa lámina es la margarita, una mica que el estudio identificó mediante difracción."
  }],
  "mimetita": [{
    src: "assets/microscopy/publications/minerals-16-00348-g012-550.jpg",
    panel: [550, 624, 2, 209, 272, 205],
    detailSrc: "assets/microscopy/panels/mimetita.webp",
    mode: "Microscopía binocular",
    note: "Busca el grupo de glóbulos amarillos. Cada glóbulo forma parte de un agregado de mimetita con superficie curva."
  }],
  "monacita": [{
    src: "assets/microscopy/publications/minerals-14-00245-g003-550.jpg",
    panel: [550, 414, 276, 207, 272, 205],
    detailSrc: "assets/microscopy/panels/monacita.webp",
    note: "Las flechas «Mnz» apuntan a pequeños cristales brillantes de monacita. Compáralos con los cristales de clinoptilolita, señalados «Cpt» en el mismo campo."
  }],
  "mordenita": [{
    src: "assets/microscopy/publications/minerals-10-00268-g006-550.jpg",
    panel: [486, 550, 243, 367, 242, 181],
    detailSrc: "assets/microscopy/panels/mordenita.webp",
    note: "Busca «mo» en la banda semicircular. Los cristales crecen radialmente desde el borde de la cavidad, alrededor de la zona clara central."
  }],
  "natrolita": [{
    src: "assets/microscopy/publications/minerals-13-01221-g012-550.jpg",
    panel: [550, 440, 2, 205, 135, 233],
    detailSrc: "assets/microscopy/panels/natrolita.webp",
    mode: "XPL",
    note: "Busca el prisma alargado «Ntr». La calcita («Cal») y la pectolita («Pct») lo rodean. Usa las etiquetas para comparar la forma de cada grano."
  }],
  "opalo": [{
    src: "assets/microscopy/publications/minerals-12-00131-g010-550.jpg",
    panel: [550, 410, 2, 205, 272, 203],
    detailSrc: "assets/microscopy/panels/opalo.webp",
    note: "Acércate a los cuerpos redondeados que se tocan y agrupan. Son microesferas de sílice del ópalo de esta muestra. Usa la barra de escala para apreciar su tamaño."
  }],
  "paligorskita": [{
    src: "assets/microscopy/publications/materials-17-02231-g001-550.jpg",
    panel: [550, 890, 276, 4, 272, 170],
    detailSrc: "assets/microscopy/panels/paligorskita.webp",
    note: "Observa cómo las fibras finas se agrupan en haces apretados. La ampliación deja ver filamentos individuales en los bordes de los haces."
  }],
  "pargasita": [{
    src: "assets/microscopy/collections/pargasita.jpg",
    panel: [709, 861, 496, 157, 210, 154],
    detailSrc: "assets/microscopy/panels/pargasita.webp",
    mode: "Luz transmitida",
    note: "Busca «prg» en la banda de tonos verdes. Los granos de pargasita siguen la curvatura de la capa deformada."
  }],
  "petalita": [{
    src: "assets/microscopy/publications/remotesensing-13-03688-g005a-550.jpg",
    panel: [406, 550, 204, 197, 199, 177],
    detailSrc: "assets/microscopy/panels/petalita.webp",
    mode: "XPL",
    note: "Busca el campo marcado «Pet». Sigue las fracturas claras que atraviesan la petalita, rellenas de mica blanca y montmorillonita en esta muestra."
  }],
  "pirofilita": [{
    src: "assets/microscopy/collections/pirofilita.jpg",
    note: "Busca «py» en el material que reemplaza a la cianita («ky»). El diásporo («dia») aparece junto a la pirofilita en el mismo frente de reemplazo."
  }],
  "piromorfita": [{
    src: "assets/microscopy/publications/minerals-09-00730-g015-550.jpg",
    panel: [446, 550, 224, 184, 220, 182],
    detailSrc: "assets/microscopy/panels/piromorfita.webp",
    note: "Busca las flechas «Pym» que apuntan a cristales finos y alargados. Su hábito acicular permite distinguirlos de los granos más anchos del campo."
  }],
  "polibasita": [{
    src: "assets/microscopy/publications/minerals-15-00669-g006-550.jpg",
    panel: [550, 811, 2, 408, 272, 188],
    detailSrc: "assets/microscopy/panels/polibasita.webp",
    mode: "Electrones retrodispersados",
    title: "Polibasita entre granos",
    note: "Busca «Plb» en el espacio entre los granos vecinos. El contraste de grises ayuda a seguir el relleno de polibasita en el contacto."
  }],
  "pollucita": [{
    src: "assets/microscopy/publications/minerals-12-01181-g002-550.jpg",
    note: "Los puntos 1 a 5 señalan dónde se analizó la pollucita. Busca la zona gris clara que los rodea y sigue la venilla más oscura que la atraviesa."
  }],
  "prehnita": [{
    src: "assets/microscopy/collections/prehnita.jpg",
    panel: [743, 559, 3, 2, 244, 184],
    detailSrc: "assets/microscopy/panels/prehnita.webp",
    note: "Busca «Prh» dentro de la banda rica en biotita. Las etiquetas ubican la prehnita en el contacto con las láminas de mica."
  }],
  "pumpellyita": [{
    src: "assets/microscopy/publications/minerals-08-00100-g004-550.jpg",
    panel: [550, 209, 139, 105, 135, 103],
    detailSrc: "assets/microscopy/panels/pumpellyita.webp",
    note: "Busca «Pmp» en el borde de los granos de clorita. En este campo la pumpellyita ocupa el contacto alrededor de la clorita."
  }],
  "richterita": [{
    src: "assets/microscopy/publications/fibers-07-00042-g008-550.jpg",
    panel: [550, 478, 1, 1, 299, 235],
    detailSrc: "assets/microscopy/panels/richterita.webp",
    mode: "XPL",
    note: "Busca «Rit» en un grano de la zona superior. Compáralo con la vena de colores vivos, identificada como talco y tremolita («Tlc + Tr»)."
  }],
  "riebeckita": [{
    src: "assets/microscopy/publications/minerals-15-00373-g007-550.jpg",
    panel: [550, 240, 2, 1, 272, 238],
    detailSrc: "assets/microscopy/panels/riebeckita.webp",
    note: "Localiza «rbk» y sigue las fibras azuladas. En esta carbonatita el dibujo fibroso contrasta con la calcita contigua («Cal»)."
  }],
  "saponita": [{
    src: "assets/microscopy/publications/colloids-03-00010-g002-550.jpg",
    panel: [550, 238, 2, 1, 273, 236],
    detailSrc: "assets/microscopy/panels/saponita.webp",
    title: "Textura de la saponita natural",
    note: "En la saponita natural se distinguen láminas delgadas que se superponen y dejan huecos entre ellas. Mira los bordes claros de las hojuelas para seguir su contorno."
  }],
  "sepiolita": [{
    src: "assets/microscopy/publications/materials-17-02231-g001-550.jpg",
    panel: [550, 890, 276, 179, 272, 171],
    detailSrc: "assets/microscopy/panels/sepiolita.webp",
    note: "Busca las fibras largas que se curvan y cruzan. Los espacios oscuros entre los haces permiten distinguir el contorno de algunos filamentos."
  }],
  "smithsonita": [{
    src: "assets/microscopy/publications/minerals-13-00296-g010-550.jpg",
    panel: [550, 439, 2, 2, 272, 217],
    detailSrc: "assets/microscopy/panels/smithsonita.webp",
    title: "Smithsonita con inclusiones de greenockita",
    note: "«Sm» identifica el cristal de smithsonita. Las flechas «Gr» señalan inclusiones pequeñas de greenockita dentro de ese cristal."
  }],
  "sodalita": [{
    src: "assets/microscopy/collections/sodalita.jpg",
    note: "Busca los granos irregulares de sodalita entre los minerales claros. La sodalita permanece oscura al girar la platina con polarizadores cruzados porque es isotrópica."
  }],
  "taaffeita": [{
    src: "assets/microscopy/publications/minerals-13-00346-g004-550.jpg",
    panel: [543, 550, 182, 413, 181, 135],
    detailSrc: "assets/microscopy/panels/taaffeita.webp",
    note: "Busca los diminutos huecos de contorno definido que se agrupan en el cristal de taaffeíta. Son inclusiones con gas y líquido identificadas por el estudio."
  }],
  "talco": [{
    src: "assets/microscopy/publications/fibers-07-00042-g008-550.jpg",
    panel: [550, 478, 1, 239, 234, 238],
    detailSrc: "assets/microscopy/panels/talco.webp",
    mode: "Electrones retrodispersados",
    note: "Busca «Tlc + Tr» en el área gris de la vena. Esta ampliación muestra el tejido fino del talco y la tremolita en el relleno que corta la roca."
  }],
  "topacio": [{
    src: "assets/microscopy/publications/crystals-12-01746-g007-550.jpg",
    panel: [550, 432, 3, 2, 269, 212],
    detailSrc: "assets/microscopy/panels/topacio.webp",
    note: "El campo claro corresponde al cristal de topacio. Busca los pequeños huecos de contorno definido en su interior. Son inclusiones fluidas atrapadas en el cristal."
  }],
  "torbernita": [{
    src: "assets/microscopy/publications/minerals-10-00034-g012-550.jpg",
    panel: [431, 550, 2, 184, 213, 183],
    detailSrc: "assets/microscopy/panels/torbernita.webp",
    note: "Sigue la fractura oscura. La torbernita («Trb») forma láminas delgadas que ocupan parte del relleno y contrastan con la roca circundante."
  }],
  "tremolita": [{
    src: "assets/microscopy/publications/fibers-07-00042-g004-550.jpg",
    panel: [550, 475, 2, 2, 300, 234],
    detailSrc: "assets/microscopy/panels/tremolita.webp",
    mode: "XPL",
    note: "Sigue los granos alargados marcados «Tr». En este campo se entrecruzan con diópsido («Di»). Los rótulos permiten ubicar los dos minerales aunque sus colores se parezcan."
  }],
  "tridimita": [{
    src: "assets/microscopy/publications/minerals-09-00730-g015-550.jpg",
    panel: [446, 550, 224, 368, 220, 180],
    detailSrc: "assets/microscopy/panels/tridimita.webp",
    note: "Usa «Tr» para encontrar la tridimita entre los granos contiguos. «Cnk» señala la calcinaksita y «Ltd» la litidionita, dos fases asociadas en esta muestra."
  }],
  "turquesa": [{
    src: "assets/microscopy/collections/turquesa.jpg",
    panel: [685, 236, 3, 1, 339, 234],
    detailSrc: "assets/microscopy/panels/turquesa.webp",
    note: "Fíjate en las partículas de contorno anguloso y aspecto compacto. La imagen electrónica muestra la forma de los cristales de turquesa en esta muestra."
  }],
  "uranofana": [{
    src: "assets/microscopy/publications/minerals-12-00353-g003-550.jpg",
    panel: [550, 321, 144, 2, 112, 75],
    detailSrc: "assets/microscopy/panels/uranofana.webp",
    mode: "Electrones retrodispersados",
    note: "Observa el agregado seleccionado en la imagen electrónica. El artículo identifica esos granos como uranofana mediante los análisis asociados. Usa el contorno para ubicar el mismo agregado en la figura original."
  }],
  "vanadinita": [{
    src: "assets/microscopy/publications/minerals-16-00348-g012-550.jpg",
    panel: [550, 624, 2, 2, 272, 205],
    detailSrc: "assets/microscopy/panels/vanadinita.webp",
    note: "Los cristales de color miel a anaranjado son vanadinita en esta muestra. La mimetita amarilla forma el agregado vecino."
  }],
  "vesuvianita": [{
    src: "assets/microscopy/publications/minerals-13-01537-g011-550.jpg",
    panel: [550, 621, 2, 2, 272, 204],
    detailSrc: "assets/microscopy/panels/vesuvianita.webp",
    note: "Busca «Ves-Mg» cerca del contacto con «Di». Aquí la vesuvianita rica en magnesio crece sobre diópsido."
  }],
  "vivianita": [{
    src: "assets/microscopy/collections/vivianita.png",
    panel: [2963, 2373, 2347, 28, 604, 582],
    detailSrc: "assets/microscopy/panels/vivianita.webp",
    mode: "Microscopía electrónica",
    note: "El nódulo contiene cristales aplanados dispuestos en grupos. Observa los bordes que sobresalen del agregado y compara su tamaño con la barra de 20 µm."
  }],
  "wollastonita": [{
    src: "assets/microscopy/publications/minerals-13-01537-g010-550.jpg",
    panel: [550, 639, 2, 210, 258, 210],
    detailSrc: "assets/microscopy/panels/wollastonita.webp",
    note: "Sigue los cristales alargados marcados «Wo». En este campo la wollastonita aparece entrecrecida con diópsido, que ocupa los espacios entre las columnas."
  }],
  "wulfenita": [{
    src: "assets/microscopy/publications/minerals-09-00730-g015-550.jpg",
    panel: [446, 550, 2, 368, 220, 180],
    detailSrc: "assets/microscopy/panels/wulfenita.webp",
    note: "Busca «Wlf» en el borde del grano de leucita. La wulfenita y la mottramita se concentran en esa zona, alrededor del grano original."
  }],
  "zoisita": [{
    src: "assets/microscopy/publications/minerals-08-00100-g004-550.jpg",
    panel: [550, 209, 2, 105, 135, 103],
    detailSrc: "assets/microscopy/panels/zoisita.webp",
    note: "Usa el rótulo «Zoi» para ubicar el grano de zoisita dentro del mosaico mineral. El contorno del grano ayuda a distinguirlo de los cristales contiguos."
  }],
};
