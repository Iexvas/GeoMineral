// Fotografías por ID de ficha con el crédito y la licencia de cada archivo.
const SPECIMEN_PHOTOS = {
  "cuarzo": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Quartz-193816.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Quartz-193816.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "tridimita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Tridymite_tabulars_-_Ochtendung%2C_Eifel%2C_Germany.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tridymite_tabulars_-_Ochtendung%2C_Eifel%2C_Germany.jpg",
    "author": "Fred Kruijen",
    "license": "CC BY-SA 3.0 NL",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/nl/",
    "caption": "Cristales tabulares de tridimita. El campo fotografiado mide 1,1 mm."
  },
  "cristobalita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Cristobalite-Fayalite-40048.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cristobalite-Fayalite-40048.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "calcedonia": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Quartz-46809.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Quartz-46809.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "opalo": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Opal-53714.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Opal-53714.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "ortosa": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/OrthoclaseBresil.jpg/960px-OrthoclaseBresil.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:OrthoclaseBresil.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/31/OrthoclaseBresil.jpg"
  },
  "microclina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Microcline-199473.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Microcline-199473.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "sanidina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Sanidine.jpg/960px-Sanidine.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sanidine.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Sanidine.jpg"
  },
  "adularia": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/Adularia-190296.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Adularia-190296.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "albita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Albite_-_Crete_%28Kriti%29_Island%2C_Greece.jpg/960px-Albite_-_Crete_%28Kriti%29_Island%2C_Greece.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Albite_-_Crete_(Kriti)_Island,_Greece.jpg",
    "author": "Rock Currier",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Albite_-_Crete_%28Kriti%29_Island%2C_Greece.jpg"
  },
  "oligoclasa": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Oligoclase-4jg47a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Oligoclase-4jg47a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "andesina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Andesine-251551.jpg/960px-Andesine-251551.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Andesine-251551.jpg",
    "author": "Mike Dennis",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Andesine-251551.jpg"
  },
  "labradorita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Labradorite_brute_2%28Madagascar%29.jpg/960px-Labradorite_brute_2%28Madagascar%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Labradorite_brute_2%28Madagascar%29.jpg",
    "author": "Parent Géry",
    "license": "Dominio público",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Labradorite_brute_2%28Madagascar%29.jpg",
    "caption": "Muestra sin pulir de Madagascar."
  },
  "bytownita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Bytownite-mrz296a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Bytownite-mrz296a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "anortita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Anorthite-rare08-38b.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Anorthite-rare08-38b.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "nefelina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/Nepheline3.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Nepheline3.jpg",
    "author": "Andrew Silver, USGS",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain"
  },
  "leucita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/83/Leucite_in_rock_w-_nepheline_Potassium_aluminum_silicate_Albano_Hills_Italy_1927.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Leucite_in_rock_w-_nepheline_Potassium_aluminum_silicate_Albano_Hills_Italy_1927.jpg",
    "author": "Dave Dyet",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain"
  },
  "sodalita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Sodalith_-_Rohstein.jpg/960px-Sodalith_-_Rohstein.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sodalith_-_Rohstein.jpg",
    "author": "Ra'ike",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Sodalith_-_Rohstein.jpg"
  },
  "lazurita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Lazurite.jpg/500px-Lazurite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lazurite.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/77/Lazurite.jpg"
  },
  "cancrinita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Cancrinite_3166.jpg/960px-Cancrinite_3166.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cancrinite_3166.jpg",
    "author": "Dave Dyet",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Cancrinite_3166.jpg"
  },
  "analcima": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Analcime_-_Kahwan_Mountain%2C_Semnan%2C_Iran.jpg/960px-Analcime_-_Kahwan_Mountain%2C_Semnan%2C_Iran.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Analcime_-_Kahwan_Mountain,_Semnan,_Iran.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/37/Analcime_-_Kahwan_Mountain%2C_Semnan%2C_Iran.jpg"
  },
  "natrolita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Natroliteinde1.jpg/960px-Natroliteinde1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Natroliteinde1.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Natroliteinde1.jpg"
  },
  "estilbita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/87/Fluorapophyllite-Stilbite-Ca-indi-52b.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Fluorapophyllite-Stilbite-Ca-indi-52b.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "heulandita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Heulandite-160733.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Heulandite-160733.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "chabazita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/Chabazite-Ca-Heulandite-Ca-225190.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chabazite-Ca-Heulandite-Ca-225190.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "clinoptilolita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Clinoptilolite-Na-269082.jpg/960px-Clinoptilolite-Na-269082.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Clinoptilolite-Na-269082.jpg",
    "author": "Christian Rewitzer",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Clinoptilolite-Na-269082.jpg"
  },
  "mordenita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Mordenite-178958.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mordenite-178958.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "escolecita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Scolecite%2C_Apophyllite%2C_Stilbite-450733.jpg/960px-Scolecite%2C_Apophyllite%2C_Stilbite-450733.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Scolecite,_Apophyllite,_Stilbite-450733.jpg",
    "author": "Carles Millan",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/44/Scolecite%2C_Apophyllite%2C_Stilbite-450733.jpg"
  },
  "laumontita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Laumontita.jpg/960px-Laumontita.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Laumontita.jpg",
    "author": "Alberto Salguero",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/22/Laumontita.jpg"
  },
  "petalita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Petalite.jpg/960px-Petalite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Petalite.jpg",
    "author": "Eurico Zimbres",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/01/Petalite.jpg"
  },
  "pollucita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Pollucite-193819.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pollucite-193819.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "harmotoma": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/Harmotome-227546.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Harmotome-227546.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "moscovita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Muscovite-Albite-122887.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Muscovite-Albite-122887.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "biotita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Biotite_aggregate_-_Ochtendung%2C_Eifel%2C_Germany.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Biotite_aggregate_-_Ochtendung,_Eifel,_Germany.jpg",
    "author": "Fred Kruijen",
    "license": "CC BY-SA 3.0 nl",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/nl/deed.en"
  },
  "flogopita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Phlogopite_3.JPG/960px-Phlogopite_3.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Phlogopite_3.JPG",
    "author": "Géry PARENT",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/21/Phlogopite_3.JPG"
  },
  "lepidolita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/Boromuscovite-Lepidolite-ch38a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Boromuscovite-Lepidolite-ch38a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "annita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Annite-pas-130ab.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Annite-pas-130ab.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "margarita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/69/Margarite-181325.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Margarite-181325.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "clorita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Chlorit.jpg/960px-Chlorit.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chlorit.jpg",
    "author": "Kaethe17",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Chlorit.jpg"
  },
  "antigorita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Antigorite_from_Poland.jpg/960px-Antigorite_from_Poland.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Antigorite_from_Poland.jpg",
    "author": "Rhurlow",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/6/67/Antigorite_from_Poland.jpg"
  },
  "crisotilo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chrysotile_1.jpg/960px-Chrysotile_1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chrysotile_1.jpg",
    "author": "Eurico Zimbres",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Chrysotile_1.jpg"
  },
  "lizardita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Lizardit.jpg/960px-Lizardit.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lizardit.jpg",
    "author": "Zio en Wikipedia en alemán",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Lizardit.jpg"
  },
  "talco": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Talc-177589.jpg/500px-Talc-177589.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Talc-177589.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/91/Talc-177589.jpg"
  },
  "pirofilita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Pyrophyllite-118706.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyrophyllite-118706.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "caolinita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kaolinite_from_Twiggs_County_in_Georgia_in_USA.jpg/960px-Kaolinite_from_Twiggs_County_in_Georgia_in_USA.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kaolinite_from_Twiggs_County_in_Georgia_in_USA.jpg",
    "author": "James St. John",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/40/Kaolinite_from_Twiggs_County_in_Georgia_in_USA.jpg"
  },
  "esmectita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Montmorillonite_%28GeoDIL_number_-_2341%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Montmorillonite_%28GeoDIL_number_-_2341%29.jpg",
    "author": "Shannon Heinle, GeoDIL",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "caption": "Montmorillonita, un mineral del grupo de las esmectitas.",
    "creditTitle": "Montmorillonite - Montmorillonite"
  },
  "illita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Illite_%28GeoDIL_number_-_2345%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Illite_%28GeoDIL_number_-_2345%29.jpg",
    "author": "Shannon Heinle, GeoDIL",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "creditTitle": "Illite - Illite"
  },
  "glauconita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Glauconite_from_the_Dutch_Pliocene.jpg/960px-Glauconite_from_the_Dutch_Pliocene.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Glauconite_from_the_Dutch_Pliocene.jpg",
    "author": "Licks-rocks",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Glauconite_from_the_Dutch_Pliocene.jpg"
  },
  "nontronita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Nontronite_%28GeoDIL_number_-_2344%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Nontronite_%28GeoDIL_number_-_2344%29.jpg",
    "author": "Shannon Heinle, GeoDIL",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "creditTitle": "Nontronite - Nontronite"
  },
  "vermiculita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Vermiculite_%28GeoDIL_number_-_2335%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Vermiculite_%28GeoDIL_number_-_2335%29.jpg",
    "author": "Shannon Heinle, GeoDIL",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "creditTitle": "Vermiculite - Vermiculite"
  },
  "sepiolita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Sepiolite_%28GeoDIL_number_-_2346%29.jpg/960px-Sepiolite_%28GeoDIL_number_-_2346%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sepiolite_(GeoDIL_number_-_2346).jpg",
    "author": "Shannon Heinle",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/32/Sepiolite_%28GeoDIL_number_-_2346%29.jpg",
    "creditTitle": "Sepiolite - Sepiolite"
  },
  "paligorskita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Palygorskite-553321.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Palygorskite-553321.jpg",
    "author": "John Krygier",
    "license": "Dominio público",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "caption": "Lámina fibrosa de paligorskita de Metaline Falls, Washington."
  },
  "saponita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Chamosite%2C_Saponite%2C_Copper-188771.jpg/960px-Chamosite%2C_Saponite%2C_Copper-188771.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chamosite,_Saponite,_Copper-188771.jpg",
    "author": "David M. Maietta",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Chamosite%2C_Saponite%2C_Copper-188771.jpg"
  },
  "fenaquita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Fenacitas.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Fenacitas.jpg",
    "author": "WesternDevil",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "prehnita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Prehnite_-_Southbury%2C_Connecticut%2C_USA.jpg/500px-Prehnite_-_Southbury%2C_Connecticut%2C_USA.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Prehnite_-_Southbury,_Connecticut,_USA.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/45/Prehnite_-_Southbury%2C_Connecticut%2C_USA.jpg"
  },
  "crisocola": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Chrysocolla-230109.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chrysocolla-230109.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "enstatita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Enstatite-202036.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Enstatite-202036.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "hiperstena": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Hypersthene_-_USGS_Mineral_Specimens_657.jpg/960px-Hypersthene_-_USGS_Mineral_Specimens_657.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hypersthene_-_USGS_Mineral_Specimens_657.jpg",
    "author": "Andrew Silver",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Hypersthene_-_USGS_Mineral_Specimens_657.jpg"
  },
  "diopsido": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Diopside_Aoste.jpg/960px-Diopside_Aoste.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Diopside_Aoste.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/95/Diopside_Aoste.jpg"
  },
  "hedenbergita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Hedenbergite-Quartz-Hematite-54421.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hedenbergite-Quartz-Hematite-54421.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "augita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Augite_Rwanda.jpg/960px-Augite_Rwanda.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Augite_Rwanda.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Augite_Rwanda.jpg"
  },
  "pigeonita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Pigeonite_in_feldspar_%28GeoDIL_number_-_1606%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pigeonite_in_feldspar_%28GeoDIL_number_-_1606%29.jpg",
    "author": "Shannon Heinle, GeoDIL",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "caption": "Pigeonita asociada a feldespato en una muestra de unos 8 cm.",
    "creditTitle": "Pigeonite in feldspar - Pigeonite in feldspar"
  },
  "aegirina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Aegirine_-_Mt_Malosa%2C_Zomba%2C_Malawi_%28alt%29.jpg/960px-Aegirine_-_Mt_Malosa%2C_Zomba%2C_Malawi_%28alt%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Aegirine_-_Mt_Malosa,_Zomba,_Malawi_(alt).jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Aegirine_-_Mt_Malosa%2C_Zomba%2C_Malawi_%28alt%29.jpg"
  },
  "jadeita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Jadeite_%28GeoDIL_number_-_1607%29.jpg/960px-Jadeite_%28GeoDIL_number_-_1607%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Jadeite_(GeoDIL_number_-_1607).jpg",
    "author": "Shannon Heinle",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Jadeite_%28GeoDIL_number_-_1607%29.jpg",
    "creditTitle": "Jadeite - Jadeite"
  },
  "onfacita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Omphacite%2C_Almandine-283727.jpg/960px-Omphacite%2C_Almandine-283727.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Omphacite,_Almandine-283727.jpg",
    "author": "John Krygier",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Omphacite%2C_Almandine-283727.jpg"
  },
  "espodumena": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Spodumene-usa59abg.jpg/500px-Spodumene-usa59abg.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Spodumene-usa59abg.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/df/Spodumene-usa59abg.jpg"
  },
  "rodonita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/8224M-rhodonite3.jpg/960px-8224M-rhodonite3.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:8224M-rhodonite3.jpg",
    "author": "CarlesMillan",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/3b/8224M-rhodonite3.jpg"
  },
  "piroxmangita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Pyroxmangite-261781.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyroxmangite-261781.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "wollastonita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Wollastonite_%28GeoDIL_number_-_1634%29.jpg/960px-Wollastonite_%28GeoDIL_number_-_1634%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Wollastonite_%28GeoDIL_number_-_1634%29.jpg",
    "author": "Shannon Heinle",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Wollastonite_%28GeoDIL_number_-_1634%29.jpg",
    "creditTitle": "Wollastonite - Wollastonite"
  },
  "babingtonita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Babingtonite_-_Newington.jpg/960px-Babingtonite_-_Newington.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Babingtonite_-_Newington.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/23/Babingtonite_-_Newington.jpg"
  },
  "tremolita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Tremolite_Campolungo.jpg/960px-Tremolite_Campolungo.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tremolite_Campolungo.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Tremolite_Campolungo.jpg"
  },
  "actinolita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Actinolite_Portugal.jpg/960px-Actinolite_Portugal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Actinolite_Portugal.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/91/Actinolite_Portugal.jpg"
  },
  "hornblenda": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Hornblende-70903.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hornblende-70903.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "glaucofana": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Glaucophane_bleu_de_Groix.jpg/960px-Glaucophane_bleu_de_Groix.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Glaucophane_bleu_de_Groix.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Glaucophane_bleu_de_Groix.jpg"
  },
  "riebeckita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Crystals_of_black_riebeckite_in_alkaline_pegmatite%2C_near_%C3%89visa_%28Corsica%2C_France%29.jpg/960px-Crystals_of_black_riebeckite_in_alkaline_pegmatite%2C_near_%C3%89visa_%28Corsica%2C_France%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Crystals_of_black_riebeckite_in_alkaline_pegmatite,_near_%C3%89visa_(Corsica,_France).jpg",
    "author": "Quentin Scouflaire",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Crystals_of_black_riebeckite_in_alkaline_pegmatite%2C_near_%C3%89visa_%28Corsica%2C_France%29.jpg"
  },
  "antofilita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Anthophyllite_Su%C3%A8de_Fond.jpg/960px-Anthophyllite_Su%C3%A8de_Fond.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Anthophyllite_Su%C3%A8de_Fond.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/6/62/Anthophyllite_Su%C3%A8de_Fond.jpg"
  },
  "cummingtonita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Amphibole_-_Cummingtonite_w-_chlorite_in_schist_Magnesium_iron_silicate_3800_foot_level_Homestake_Mine_Lawrence_COunty_South_Dakota_2071.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Amphibole_-_Cummingtonite_w-_chlorite_in_schist_Magnesium_iron_silicate_3800_foot_level_Homestake_Mine_Lawrence_COunty_South_Dakota_2071.jpg",
    "author": "Dave Dyet",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain"
  },
  "grunerita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/Grunerite-648168.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Grunerite-648168.jpg",
    "author": "Fernando Brederodes",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain"
  },
  "holmquistita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Holmquistite.jpg/960px-Holmquistite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Holmquistite.jpg",
    "author": "Chris857",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Holmquistite.jpg"
  },
  "richterita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/da/Richterite-mrz156a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Richterite-mrz156a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "pargasita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Pargasite-ww49d.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pargasite-ww49d.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "edenita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/Edenite-188165.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Edenite-188165.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "olivino": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Olivine-gem7-10a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Olivine-gem7-10a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "almandino": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Almandin.jpg/960px-Almandin.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Almandin.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Almandin.jpg"
  },
  "piropo": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/45/Pyrope-260132.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyrope-260132.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "grosularia": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/Grossular-ww51a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Grossular-ww51a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "andradita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Andradite-Mali.jpg/960px-Andradite-Mali.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Andradite-Mali.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Andradite-Mali.jpg"
  },
  "espesartina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Spessartine_crystal.jpg/960px-Spessartine_crystal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Spessartine_crystal.jpg",
    "author": "Masha Milshina",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/30/Spessartine_crystal.jpg"
  },
  "uvarovita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Shuiskite%2C_uvarovite_1100.FS2015_1.jpg/960px-Shuiskite%2C_uvarovite_1100.FS2015_1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Shuiskite,_uvarovite_1100.FS2015_1.jpg",
    "author": "Géry PARENT",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Shuiskite%2C_uvarovite_1100.FS2015_1.jpg"
  },
  "circon": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Zircon-dtn1a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Zircon-dtn1a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "andalucita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Andalusite_-_Malacheta%2C_Minas_Gerais%2C_Brazil.jpg/500px-Andalusite_-_Malacheta%2C_Minas_Gerais%2C_Brazil.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Andalusite_-_Malacheta,_Minas_Gerais,_Brazil.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Andalusite_-_Malacheta%2C_Minas_Gerais%2C_Brazil.jpg"
  },
  "silimanita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Sillimanite-k302a.jpg/500px-Sillimanite-k302a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sillimanite-k302a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Sillimanite-k302a.jpg"
  },
  "cianita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Kyanite_crystals.jpg/960px-Kyanite_crystals.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kyanite_crystals.jpg",
    "author": "User:Aelwyn",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/00/Kyanite_crystals.jpg"
  },
  "estaurolita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/Staurolite-26463.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Staurolite-26463.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "cloritoide": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/06/Chloritoid-bem-12b.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chloritoid-bem-12b.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "topacio": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Topaze%2C_quartz_fum%C3%A9_1.jpg/960px-Topaze%2C_quartz_fum%C3%A9_1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Topaze,_quartz_fum%C3%A9_1.jpg",
    "author": "Parent Géry",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/24/Topaze%2C_quartz_fum%C3%A9_1.jpg"
  },
  "titanita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Titanite_crystals_on_Amphibole_-_Ochtendung%2C_Eifel%2C_Germany.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Titanite_crystals_on_Amphibole_-_Ochtendung,_Eifel,_Germany.jpg",
    "author": "Fred Kruijen",
    "license": "CC BY-SA 3.0 nl",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/nl/deed.en"
  },
  "dumortierita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Dumorti%C3%A9rite.JPG/960px-Dumorti%C3%A9rite.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Dumorti%C3%A9rite.JPG",
    "author": "Géry PARENT",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/20/Dumorti%C3%A9rite.JPG"
  },
  "datolita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/Datolite-rom25c.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Datolite-rom25c.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "mullita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/Mullite-102483.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mullite-102483.jpg",
    "author": "Leon Hupperichs",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Cristales de mullita natural. El campo fotografiado mide 4 mm."
  },
  "kornerupina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Kornerupine-162065.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Kornerupine-162065.jpg",
    "author": "John Sobolewski (JSS)",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
  },
  "uranofana": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Uranophane.jpg/960px-Uranophane.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Uranophane.jpg",
    "author": "Photograph by Andrew Silver",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Uranophane.jpg"
  },
  "condrodita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Chondrodite-225224.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chondrodite-225224.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "humita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Humite-155029.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Humite-155029.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "epidota": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/%D0%AD%D0%BF%D0%B8%D0%B4%D0%BE%D1%82%28%D0%BF%D1%83%D1%88%D0%BA%D0%B8%D0%BD%D0%B8%D1%82%29.jpg/960px-%D0%AD%D0%BF%D0%B8%D0%B4%D0%BE%D1%82%28%D0%BF%D1%83%D1%88%D0%BA%D0%B8%D0%BD%D0%B8%D1%82%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%D0%AD%D0%BF%D0%B8%D0%B4%D0%BE%D1%82(%D0%BF%D1%83%D1%88%D0%BA%D0%B8%D0%BD%D0%B8%D1%82).jpg",
    "author": "Gleb Korovko",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/b8/%D0%AD%D0%BF%D0%B8%D0%B4%D0%BE%D1%82%28%D0%BF%D1%83%D1%88%D0%BA%D0%B8%D0%BD%D0%B8%D1%82%29.jpg"
  },
  "clinozoisita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Clinozoisite%2C_Amphibole_Group_-_Mount_Belvidere_Quarries%2C_Vermont%2C_USA.jpg/960px-Clinozoisite%2C_Amphibole_Group_-_Mount_Belvidere_Quarries%2C_Vermont%2C_USA.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Clinozoisite,_Amphibole_Group_-_Mount_Belvidere_Quarries,_Vermont,_USA.jpg",
    "author": "Modris Baum",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/33/Clinozoisite%2C_Amphibole_Group_-_Mount_Belvidere_Quarries%2C_Vermont%2C_USA.jpg"
  },
  "zoisita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/23/Zoisite-33616.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Zoisite-33616.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "allanita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Allanite-%28Ce%29_-_Mary_Kathleen_Mine%2C_Mount_Isa%2C_Queensland%2C_Australia.jpg/960px-Allanite-%28Ce%29_-_Mary_Kathleen_Mine%2C_Mount_Isa%2C_Queensland%2C_Australia.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Allanite-(Ce)_-_Mary_Kathleen_Mine,_Mount_Isa,_Queensland,_Australia.jpg",
    "author": "Rock Currier",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Allanite-%28Ce%29_-_Mary_Kathleen_Mine%2C_Mount_Isa%2C_Queensland%2C_Australia.jpg"
  },
  "pumpellyita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Pumpellyite-%28Mg%29-94433.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pumpellyite-%28Mg%29-94433.jpg",
    "author": "Leon Hupperichs",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Ejemplar de pumpellyíta-(Mg)."
  },
  "lawsonita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Lawsonite-169898.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lawsonite-169898.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "hemimorfita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Hemimorphite_-_Mapimi%2C_Durango%2C_Mexico.jpg/960px-Hemimorphite_-_Mapimi%2C_Durango%2C_Mexico.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hemimorphite_-_Mapimi,_Durango,_Mexico.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Hemimorphite_-_Mapimi%2C_Durango%2C_Mexico.jpg"
  },
  "vesuvianita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Vesuvianite-242685.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Vesuvianite-242685.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "turmalina_chorlo": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Schorl-Quartz-117699.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Schorl-Quartz-117699.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "turmalina_elbaita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Elbaite_with_albite_-_S%C3%A3o_Jos%C3%A9_da_Safira%2C_Minas_Gerais%2C_Brazil.jpg/500px-Elbaite_with_albite_-_S%C3%A3o_Jos%C3%A9_da_Safira%2C_Minas_Gerais%2C_Brazil.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Elbaite_with_albite_-_S%C3%A3o_Jos%C3%A9_da_Safira,_Minas_Gerais,_Brazil.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/08/Elbaite_with_albite_-_S%C3%A3o_Jos%C3%A9_da_Safira%2C_Minas_Gerais%2C_Brazil.jpg"
  },
  "turmalina_dravita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/29/Dravite-118599.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Dravite-118599.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "berilo": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Beryl09.jpg/960px-Beryl09.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Beryl09.jpg",
    "author": "Reno Chris at English Wikipedia",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Beryl09.jpg"
  },
  "cordierita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Cordierite-den07-06aa.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cordierite-den07-06aa.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "axinita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Axinite-Mn_-_Canta%2C_Lima%2C_Peru.jpg/960px-Axinite-Mn_-_Canta%2C_Lima%2C_Peru.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Axinite-Mn_-_Canta,_Lima,_Peru.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Axinite-Mn_-_Canta%2C_Lima%2C_Peru.jpg"
  },
  "benitoita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Benitoite_HD.jpg/960px-Benitoite_HD.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Benitoite_HD.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Benitoite_HD.jpg"
  },
  "sugilita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Sugilite-290200.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sugilite-290200.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "eudialita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Eudialyte-163974.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Eudialyte-163974.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "pirita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Pyrite-172392.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyrite-172392.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Cristales cúbicos de pirita de Navajún, España."
  },
  "marcasita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/MarcassiteII.jpg/960px-MarcassiteII.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:MarcassiteII.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/d8/MarcassiteII.jpg"
  },
  "pirrotina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/00/Pyrrhotite-Sphalerite-Quartz-195225.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyrrhotite-Sphalerite-Quartz-195225.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "calcopirita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Chalcopyrite-199453.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chalcopyrite-199453.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "covelina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/32/Covellite-252597.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Covellite-252597.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "calcosina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Chalcocite-253980.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chalcocite-253980.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "bornita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/Bornite-Quartz-135210.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Bornite-Quartz-135210.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "esfalerita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Sphalerite_-_Creede%2C_Mineral_County%2C_Colorado%2C_USA.jpg/500px-Sphalerite_-_Creede%2C_Mineral_County%2C_Colorado%2C_USA.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sphalerite_-_Creede,_Mineral_County,_Colorado,_USA.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Sphalerite_-_Creede%2C_Mineral_County%2C_Colorado%2C_USA.jpg"
  },
  "wurtzita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/87/Wurtzite-245570.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Wurtzite-245570.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "galena": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Galena_-_Huallanca%2C_Bologesi%2C_Ancash%2C_Peru.jpg/960px-Galena_-_Huallanca%2C_Bologesi%2C_Ancash%2C_Peru.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Galena_-_Huallanca,_Bologesi,_Ancash,_Peru.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/81/Galena_-_Huallanca%2C_Bologesi%2C_Ancash%2C_Peru.jpg"
  },
  "molibdenita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Molybdenite_quebec2.jpg/960px-Molybdenite_quebec2.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Molybdenite_quebec2.jpg",
    "author": "Didier Descouens",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/04/Molybdenite_quebec2.jpg"
  },
  "cinabrio": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Cinnabarit_01.jpg/960px-Cinnabarit_01.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cinnabarit_01.jpg",
    "author": "H. Zell",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Cinnabarit_01.jpg"
  },
  "estibina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Antimonit_02.jpg/500px-Antimonit_02.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Antimonit_02.jpg",
    "author": "H. Zell",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Antimonit_02.jpg"
  },
  "arsenopirita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Arsenopyrite-117874.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Arsenopyrite-117874.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "rejalgar": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/52/Realgar-229713.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Realgar-229713.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "oropimente": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/46/Orpiment-148270.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Orpiment-148270.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "bismutina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Bismuthinite.jpg/960px-Bismuthinite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Bismuthinite.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/40/Bismuthinite.jpg"
  },
  "cobaltita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/Koboltglans.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Koboltglans.jpg",
    "author": "User Tor Svensson",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "tetraedrita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Tetrahedrite_-_Black_Pine_mine%2C_Granite_Co.%2C_Montana%2C_USA.jpg/960px-Tetrahedrite_-_Black_Pine_mine%2C_Granite_Co.%2C_Montana%2C_USA.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tetrahedrite_-_Black_Pine_mine,_Granite_Co.,_Montana,_USA.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Tetrahedrite_-_Black_Pine_mine%2C_Granite_Co.%2C_Montana%2C_USA.jpg"
  },
  "tennantita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Tennantite2.jpg/960px-Tennantite2.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tennantite2.jpg",
    "author": "Didier Descouens",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Tennantite2.jpg"
  },
  "enargita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Enargite-122840.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Enargite-122840.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "proustita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Proustite-209739.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Proustite-209739.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "pirargirita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Pyrargyrite-177493.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyrargyrite-177493.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "pentlandita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Pentlandite%2C_Pyrrhotite-540342.jpg/960px-Pentlandite%2C_Pyrrhotite-540342.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pentlandite,_Pyrrhotite-540342.jpg",
    "author": "John Sobolewski (JSS)",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Pentlandite%2C_Pyrrhotite-540342.jpg"
  },
  "millerita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Millerite_in_geode_%28Hall%27s_Gap%2C_Kentucky%2C_USA%29.jpg/960px-Millerite_in_geode_%28Hall%27s_Gap%2C_Kentucky%2C_USA%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Millerite_in_geode_(Hall%27s_Gap,_Kentucky,_USA).jpg",
    "author": "James St. John",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/23/Millerite_in_geode_%28Hall%27s_Gap%2C_Kentucky%2C_USA%29.jpg"
  },
  "niquelina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Nickeline.jpg/960px-Nickeline.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Nickeline.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/03/Nickeline.jpg"
  },
  "skutterudita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Skutt%C3%A9rudite.jpg/960px-Skutt%C3%A9rudite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Skutt%C3%A9rudite.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Skutt%C3%A9rudite.jpg"
  },
  "cubanita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Cubanite-47299.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cubanite-47299.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "boulangerita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/24/Boulangerite-uri-41a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Boulangerite-uri-41a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "jamesonita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Jamesonite-rom27a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Jamesonite-rom27a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "bournonita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/2522M-bournonite1.jpg/960px-2522M-bournonite1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:2522M-bournonite1.jpg",
    "author": "CarlesMillan",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/6/69/2522M-bournonite1.jpg"
  },
  "estannita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Stannite-Chalcopyrite-Quartz-168837.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Stannite-Chalcopyrite-Quartz-168837.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "germanita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Germanite-231229.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Germanite-231229.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "polibasita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/Polybasite-37890.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Polybasite-37890.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "stephanita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Stephanite-oldeuro-119a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Stephanite-oldeuro-119a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "calaverita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Calaverite-214667.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Calaverite-214667.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "hessita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Gold-Hessite-mf11b.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gold-Hessite-mf11b.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "magnetita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/Magnetite-118736.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Magnetite-118736.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "hematita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/19/WLA_hmns_Hematite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:WLA_hmns_Hematite.jpg",
    "author": "Wikipedia Loves Art participant \" Assignment_Houston_One \"",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
  },
  "ilmenita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Ilmenite-155036.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ilmenite-155036.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "rutilo": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Rutile-ww7a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Rutile-ww7a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "anatasa": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Anatase_Oisans.jpg/960px-Anatase_Oisans.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Anatase_Oisans.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Anatase_Oisans.jpg"
  },
  "casiterita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/4447M-cassiterite.jpg/960px-4447M-cassiterite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:4447M-cassiterite.jpg",
    "author": "CarlesMillan",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/fa/4447M-cassiterite.jpg"
  },
  "cromita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/10/Chromite-201529.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chromite-201529.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "espinela": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Calcite-Spinel-dtn37a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Calcite-Spinel-dtn37a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "corindon": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Several_corundum_crystals.jpg/960px-Several_corundum_crystals.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Several_corundum_crystals.jpg",
    "author": "Ra'ike (see also Ra'ike on de.wikipedia",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Several_corundum_crystals.jpg"
  },
  "cuprita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/CupriteUSGOV.jpg/960px-CupriteUSGOV.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:CupriteUSGOV.jpg",
    "author": "Autor desconocido · U.S. Bureau of Mines",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/7c/CupriteUSGOV.jpg"
  },
  "tenorita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Tenorite_-_USGS_Mineral_Specimens_1083.jpg/960px-Tenorite_-_USGS_Mineral_Specimens_1083.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tenorite_-_USGS_Mineral_Specimens_1083.jpg",
    "author": "Andrew Silver",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Tenorite_-_USGS_Mineral_Specimens_1083.jpg"
  },
  "zincita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Zincite_from_Arizona.jpg/960px-Zincite_from_Arizona.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Zincite_from_Arizona.jpg",
    "author": "cobalt123",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Zincite_from_Arizona.jpg"
  },
  "franklinita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Franklinite-Willemite-Zincite-103826.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Franklinite-Willemite-Zincite-103826.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "perovskita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Perovskite-155026.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Perovskite-155026.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "taaffeita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/17/Magnesiotaaffeite-6N%E2%80%993S.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Magnesiotaaffeite-6N%E2%80%993S.jpg",
    "author": "David Hospital",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Agregados de magnesiotaaffeíta-6N′3S de la Antártida."
  },
  "pirolusita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Pyrolusite-172293.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyrolusite-172293.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "manganita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Manganite-180085.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Manganite-180085.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "uraninita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Pitchblende_schlema-alberoda.JPG/960px-Pitchblende_schlema-alberoda.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Pitchblende_schlema-alberoda.JPG",
    "author": "Geomartin",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Pitchblende_schlema-alberoda.JPG"
  },
  "crisoberilo": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/50/Chrysoberyl-282796.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chrysoberyl-282796.jpg",
    "author": "Matteo Chinellato",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "columbita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Columbite-75444.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Columbite-75444.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "diasporo": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Diaspore-Margarite-rare-09-05b.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Diaspore-Margarite-rare-09-05b.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "boehmita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/B%C3%B6hmite-89904.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:B%C3%B6hmite-89904.jpg",
    "author": "Leon Hupperichs",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "brucita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/79/Brucite-231242.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Brucite-231242.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "goethita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Goethite-169735.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Goethite-169735.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "limonita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/27/Limonite_%28GeoDIL_number_-_147%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Limonite_%28GeoDIL_number_-_147%29.jpg",
    "author": "Shannon Heinle, GeoDIL",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "caption": "Nódulo de limonita de la región de Mesabi, Minnesota."
  },
  "gibbsita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Gibbsite-fiu14a.jpg/500px-Gibbsite-fiu14a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gibbsite-fiu14a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Gibbsite-fiu14a.jpg"
  },
  "calcita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/Calcite-229716.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Calcite-229716.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "dolomita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Dolomite_rhombs_on_dolostone_%28GeoDIL_number_-_776%29.jpg/960px-Dolomite_rhombs_on_dolostone_%28GeoDIL_number_-_776%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Dolomite_rhombs_on_dolostone_(GeoDIL_number_-_776).jpg",
    "author": "Darla Sondrol",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/af/Dolomite_rhombs_on_dolostone_%28GeoDIL_number_-_776%29.jpg",
    "creditTitle": "Dolomite rhombs on dolostone - Dolomite rhombs on dolostone, from Penfield, New York"
  },
  "aragonito": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Aragonite_crystal_-_Los_Molinillos%2C_Ceunca%2C_Spain_-_4x3.6x3.5cm_100g.jpg/960px-Aragonite_crystal_-_Los_Molinillos%2C_Ceunca%2C_Spain_-_4x3.6x3.5cm_100g.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Aragonite_crystal_-_Los_Molinillos,_Ceunca,_Spain_-_4x3.6x3.5cm_100g.jpg",
    "author": "JJ Harrison",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Aragonite_crystal_-_Los_Molinillos%2C_Ceunca%2C_Spain_-_4x3.6x3.5cm_100g.jpg"
  },
  "siderita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Harvard_Museum_of_Natural_History._Siderite._Gilman%2C_Eagle_Co.%2C_CO_%28DerHexer%29_2012-07-20.jpg/960px-Harvard_Museum_of_Natural_History._Siderite._Gilman%2C_Eagle_Co.%2C_CO_%28DerHexer%29_2012-07-20.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Harvard_Museum_of_Natural_History._Siderite._Gilman,_Eagle_Co.,_CO_(DerHexer)_2012-07-20.jpg",
    "author": "DerHexer, Wikimedia Commons",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Harvard_Museum_of_Natural_History._Siderite._Gilman%2C_Eagle_Co.%2C_CO_%28DerHexer%29_2012-07-20.jpg"
  },
  "ankerita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Ank%C3%A9rite_%28Grandfontaine%29-Mus%C3%A9e_de_min%C3%A9ralogie_de_Strasbourg.jpg/960px-Ank%C3%A9rite_%28Grandfontaine%29-Mus%C3%A9e_de_min%C3%A9ralogie_de_Strasbourg.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ank%C3%A9rite_(Grandfontaine)-Mus%C3%A9e_de_min%C3%A9ralogie_de_Strasbourg.jpg",
    "author": "Ji-Elle",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Ank%C3%A9rite_%28Grandfontaine%29-Mus%C3%A9e_de_min%C3%A9ralogie_de_Strasbourg.jpg"
  },
  "magnesita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Magnesite-121892.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Magnesite-121892.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "rodocrosita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Rhodochrosite_on_Matrix_-_Peru.jpg/960px-Rhodochrosite_on_Matrix_-_Peru.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Rhodochrosite_on_Matrix_-_Peru.jpg",
    "author": "JJ Harrison",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/23/Rhodochrosite_on_Matrix_-_Peru.jpg"
  },
  "malaquita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Malachite-es6a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Malachite-es6a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Ejemplar de hábito botrioidal de Rum Jungle, Australia."
  },
  "azurita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Azurite_-_New_Nevada_Lode%2C_La_Sal%2C_Utah%2C_USA.jpg/960px-Azurite_-_New_Nevada_Lode%2C_La_Sal%2C_Utah%2C_USA.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Azurite_-_New_Nevada_Lode,_La_Sal,_Utah,_USA.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Azurite_-_New_Nevada_Lode%2C_La_Sal%2C_Utah%2C_USA.jpg"
  },
  "smithsonita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Smithsonite-Willemite-cktsu-23a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Smithsonite-Willemite-cktsu-23a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "cerusita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Cerussite_-_Nakhlak_mine%2C_Anarak%2C_Esfahan%2C_Iran.jpg/960px-Cerussite_-_Nakhlak_mine%2C_Anarak%2C_Esfahan%2C_Iran.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cerussite_-_Nakhlak_mine,_Anarak,_Esfahan,_Iran.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/2/28/Cerussite_-_Nakhlak_mine%2C_Anarak%2C_Esfahan%2C_Iran.jpg"
  },
  "witherita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Witherite-48305.jpg/500px-Witherite-48305.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Witherite-48305.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Witherite-48305.jpg"
  },
  "estroncianita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Strontianite-118172.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Strontianite-118172.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "hidrocincita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Hydrozincite-Smithsonite-210865.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hydrozincite-Smithsonite-210865.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "auricalcita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Aurichalcite-Calcite-aur08b.jpg/960px-Aurichalcite-Calcite-aur08b.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Aurichalcite-Calcite-aur08b.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Aurichalcite-Calcite-aur08b.jpg"
  },
  "yeso": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Gypse_Caresse.jpg/960px-Gypse_Caresse.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gypse_Caresse.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Gypse_Caresse.jpg"
  },
  "anhidrita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Anhydrite_HMNH1.jpg/960px-Anhydrite_HMNH1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Anhydrite_HMNH1.jpg",
    "author": "Alcinoe",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Anhydrite_HMNH1.jpg"
  },
  "baritina": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Barite_-_Cerro_Warihuyn%2C_Miraflores%2C_Huamalies%2C_Huanuco%2C_Peru.jpg/500px-Barite_-_Cerro_Warihuyn%2C_Miraflores%2C_Huamalies%2C_Huanuco%2C_Peru.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Barite_-_Cerro_Warihuyn,_Miraflores,_Huamalies,_Huanuco,_Peru.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Barite_-_Cerro_Warihuyn%2C_Miraflores%2C_Huamalies%2C_Huanuco%2C_Peru.jpg"
  },
  "celestina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Celestina_mineral.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Celestina_mineral.jpg",
    "author": "Pablo Alberto Salguero Quiles",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "anglesita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Angl%C3%A9site%2C_gal%C3%A8ne%2C_soufre_300-4-5394.JPG/960px-Angl%C3%A9site%2C_gal%C3%A8ne%2C_soufre_300-4-5394.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Angl%C3%A9site,_gal%C3%A8ne,_soufre_300-4-5394.JPG",
    "author": "Parent Géry",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Angl%C3%A9site%2C_gal%C3%A8ne%2C_soufre_300-4-5394.JPG"
  },
  "alunita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Alunite_-_USGS_Mineral_Specimens_015.jpg/960px-Alunite_-_USGS_Mineral_Specimens_015.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Alunite_-_USGS_Mineral_Specimens_015.jpg",
    "author": "Andrew Silver",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/46/Alunite_-_USGS_Mineral_Specimens_015.jpg"
  },
  "jarosita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/62/Jarosite_on_quartz_Potassium_iron_sulfate_Arabia_District%2C_Pershing_County%2C_Nevada_2779.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Jarosite_on_quartz_Potassium_iron_sulfate_Arabia_District,_Pershing_County,_Nevada_2779.jpg",
    "author": "Dave Dyet",
    "license": "Dominio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain"
  },
  "calcantita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Chalcanthitefrance.jpg/960px-Chalcanthitefrance.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chalcanthitefrance.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Chalcanthitefrance.jpg"
  },
  "brocantita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Brochantite-284706.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Brochantite-284706.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "antlerita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Antlerite-40298.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Antlerite-40298.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "linarita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Linarite-162465.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Linarite-162465.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "epsomita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Epsomita_01.jpg/960px-Epsomita_01.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Epsomita_01.jpg",
    "author": "Manuel Pina L",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Epsomita_01.jpg"
  },
  "copiapita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Copiapite-159310.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Copiapite-159310.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "scheelita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/Scheelite-224167.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Scheelite-224167.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "wolframita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Wolframiteportugal3.jpg/960px-Wolframiteportugal3.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Wolframiteportugal3.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Wolframiteportugal3.jpg"
  },
  "ferberita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Ferberite_-_Panasqueira_mines%2C_Beira_Baixa%2C_Portugal.jpg/960px-Ferberite_-_Panasqueira_mines%2C_Beira_Baixa%2C_Portugal.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ferberite_-_Panasqueira_mines,_Beira_Baixa,_Portugal.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Ferberite_-_Panasqueira_mines%2C_Beira_Baixa%2C_Portugal.jpg"
  },
  "hubnerita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/Hubnerite-250343.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hubnerite-250343.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "wulfenita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Wulfenite_-_Red_Cloud_mine%2C_La_Paz_Co.%2C_Arizona%2C_USA.jpg/960px-Wulfenite_-_Red_Cloud_mine%2C_La_Paz_Co.%2C_Arizona%2C_USA.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Wulfenite_-_Red_Cloud_mine,_La_Paz_Co.,_Arizona,_USA.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Wulfenite_-_Red_Cloud_mine%2C_La_Paz_Co.%2C_Arizona%2C_USA.jpg"
  },
  "crocoita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Crocoite_from_the_Dundas_extended_mine%2C_Dundas%2C_Tasmania%2C_Australia.jpg/960px-Crocoite_from_the_Dundas_extended_mine%2C_Dundas%2C_Tasmania%2C_Australia.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Crocoite_from_the_Dundas_extended_mine,_Dundas,_Tasmania,_Australia.jpg",
    "author": "JJ Harrison",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Crocoite_from_the_Dundas_extended_mine%2C_Dundas%2C_Tasmania%2C_Australia.jpg"
  },
  "halita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Halit_%28NaCl%29_-_Kopalnia_soli_Wieliczka%2C_Polska.jpg/960px-Halit_%28NaCl%29_-_Kopalnia_soli_Wieliczka%2C_Polska.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Halit_(NaCl)_-_Kopalnia_soli_Wieliczka,_Polska.jpg",
    "author": "Lech Darski",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/89/Halit_%28NaCl%29_-_Kopalnia_soli_Wieliczka%2C_Polska.jpg"
  },
  "fluorita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/Fluorite-34766.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Fluorite-34766.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "silvina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Mineral_Silvina_GDFL105.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mineral_Silvina_GDFL105.jpg",
    "author": "Luis Miguel Bugallo Sánchez ( Lmbuga Commons )( Lmbuga Galipedia )",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "atacamita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Atacamite_on_malachite_-_Mt_Gunson_mines%2C_South_Australia.jpg/960px-Atacamite_on_malachite_-_Mt_Gunson_mines%2C_South_Australia.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Atacamite_on_malachite_-_Mt_Gunson_mines,_South_Australia.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Atacamite_on_malachite_-_Mt_Gunson_mines%2C_South_Australia.jpg"
  },
  "carnalita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Carnallit_cristalls.jpg/960px-Carnallit_cristalls.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Carnallit_cristalls.jpg",
    "author": "Sopivnik I.",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/03/Carnallit_cristalls.jpg"
  },
  "criolita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/816-_Ivigtut_-_cryolite.jpg/960px-816-_Ivigtut_-_cryolite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:816-_Ivigtut_-_cryolite.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/7e/816-_Ivigtut_-_cryolite.jpg"
  },
  "clorargirita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Chlorargyrite-Embolite-rh3-10a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chlorargyrite-Embolite-rh3-10a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "apatito": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Apatite_on_Siderite_%2813156440584%29.jpg/960px-Apatite_on_Siderite_%2813156440584%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Apatite_on_Siderite_(13156440584).jpg",
    "author": "Thomas Spann",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/9/91/Apatite_on_Siderite_%2813156440584%29.jpg"
  },
  "monacita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Monazite-%28Ce%29-164025.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Monazite-(Ce)-164025.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "turquesa": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Turquoise-40031.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Turquoise-40031.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "autunita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a5/Autunite-69257.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Autunite-69257.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "torbernita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Torbernite-120981.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Torbernite-120981.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "piromorfita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Pyromorphite_-_Santa_Eufemia%2C_Cordoba%2C_Spain.jpg/500px-Pyromorphite_-_Santa_Eufemia%2C_Cordoba%2C_Spain.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pyromorphite_-_Santa_Eufemia,_Cordoba,_Spain.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Pyromorphite_-_Santa_Eufemia%2C_Cordoba%2C_Spain.jpg"
  },
  "mimetita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Mimetite_-_Congreso-Le%C3%B3n_mines%2C_San_Pedro_Corralitos%2C_Chihuahua%2C_Mexico.jpg/960px-Mimetite_-_Congreso-Le%C3%B3n_mines%2C_San_Pedro_Corralitos%2C_Chihuahua%2C_Mexico.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mimetite_-_Congreso-Le%C3%B3n_mines,_San_Pedro_Corralitos,_Chihuahua,_Mexico.jpg",
    "author": "Ivar Leidus",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/8/88/Mimetite_-_Congreso-Le%C3%B3n_mines%2C_San_Pedro_Corralitos%2C_Chihuahua%2C_Mexico.jpg"
  },
  "vanadinita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Mibladene_Vanadinite.jpg/960px-Mibladene_Vanadinite.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mibladene_Vanadinite.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Mibladene_Vanadinite.jpg"
  },
  "wavellita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Wavellite-162460.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Wavellite-162460.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "vivianita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/7314M-vivianite2.jpg/960px-7314M-vivianite2.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:7314M-vivianite2.jpg",
    "author": "CarlesMillan",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/0/0f/7314M-vivianite2.jpg"
  },
  "escorodita": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Scorodite-scoro-35a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Scorodite-scoro-35a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "eritrina": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/7/71/Erythrite-180812.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Erythrite-180812.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "annabergita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Annabergite-Siderite-_Grece-1.jpg/960px-Annabergite-Siderite-_Grece-1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Annabergite-Siderite-_Grece-1.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/4/49/Annabergite-Siderite-_Grece-1.jpg"
  },
  "ambligonita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Mineral_Ambligonita_GDFL032.jpg/960px-Mineral_Ambligonita_GDFL032.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Mineral_Ambligonita_GDFL032.jpg",
    "author": "Luis Miguel Bugallo Sánchez ( Lmbuga Commons )( Lmbuga Galipedia )",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/1/17/Mineral_Ambligonita_GDFL032.jpg"
  },
  "lazulita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Lazulite-tmix07-168a.jpg/500px-Lazulite-tmix07-168a.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lazulite-tmix07-168a.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Lazulite-tmix07-168a.jpg"
  },
  "carnotita": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Carnotit_auf_fossilisiertem_Holz_-_St-George%2C_Utah.jpg/960px-Carnotit_auf_fossilisiertem_Holz_-_St-George%2C_Utah.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Carnotit_auf_fossilisiertem_Holz_-_St-George,_Utah.jpg",
    "author": "Ra'ike",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/7/71/Carnotit_auf_fossilisiertem_Holz_-_St-George%2C_Utah.jpg"
  },
  "oro": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Gold-rl-1324b.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gold-rl-1324b.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "electrum": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Gold-121700.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gold-121700.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Ejemplar de electrum, aleación natural de oro y plata."
  },
  "plata": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Silver-246307.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Silver-246307.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "cobre": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/NatCopper.jpg/960px-NatCopper.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:NatCopper.jpg",
    "author": "Jonathan Zander (Digon3) y Materialscientist",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "original": "https://upload.wikimedia.org/wikipedia/commons/f/f0/NatCopper.jpg"
  },
  "platino": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Platinum-274992.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Platinum-274992.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Pepita de platino nativo de Fox Gulch, Alaska."
  },
  "osmio": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/56/Native_osmium.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Native_osmium.jpg",
    "author": "David Hospital",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Cristal de osmio nativo de los Urales."
  },
  "iridio": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Native_iridium.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Native_iridium.jpg",
    "author": "David Hospital",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "caption": "Pepitas de iridio nativo de Crescent City, California."
  },
  "mercurio": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/5/55/Mercure%2C_cinabre.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Mercure%2C_cinabre.JPG",
    "author": "Parent Géry",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "caption": "Gotas de mercurio nativo sobre una matriz con cinabrio."
  },
  "azufre": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Native_sulfur2.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Native_sulfur2.jpg",
    "author": "Eurico Zimbres",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/"
  },
  "diamante": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Rough_Diamond.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Rough_Diamond.jpg",
    "author": "DGPC/ADF Luísa Oliveira",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  "grafito": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Graphite-233436.jpg/500px-Graphite-233436.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Graphite-233436.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "original": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Graphite-233436.jpg"
  },
  "bismuto": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Bismuth-243433.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Bismuth-243433.jpg",
    "author": "Rob Lavinsky, iRocks.com",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  }
};
