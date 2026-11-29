// Recursos revisados por ID de ficha. Los ejemplos de grupo se indican en el pie.
const MICROSCOPY_MEDIA = (() => {
  const commonsPhoto = (path, author, version, mode, title, note, previewWidth = 960, licenseType = 'by-sa') => {
    const file = path.slice(path.lastIndexOf('/') + 1);
    const encodedFile = encodeURIComponent(file);
    const uploadPath = path.slice(0, path.lastIndexOf('/') + 1) + encodedFile;
    const original = `https://upload.wikimedia.org/wikipedia/commons/${uploadPath}`;
    return {
      type: 'photo', title, mode, note, author,
      source: `https://commons.wikimedia.org/wiki/File:${encodedFile}`,
      src: previewWidth
        ? `https://thumb.wikimedia.org/wikipedia/commons/thumb/${uploadPath}/${previewWidth}px-${encodedFile}`
        : original,
      original,
      license: `CC ${licenseType.toUpperCase()} ${version}`,
      licenseUrl: `https://creativecommons.org/licenses/${licenseType}/${version}/`,
    };
  };

  const youtubeVideo = (id, author, mode, title, note) => ({
    type: 'video', title, mode, note, author,
    source: `https://www.youtube.com/watch?v=${id}`,
  });

  const virtualMicroscope = (sample, title, mode, note) => ({
    type: 'link', title, mode, note, author: 'Virtual Microscope',
    source: `https://www.virtualmicroscope.org/rock_sample?asset=${sample}`,
  });

  const plagioclasePhoto = (id, title, note, author, source, creditTitle) => ({
    type: 'photo', mode: 'XPL', title, note, author, source,
    src: `assets/microscopy/plagioclase/${id}-xpl.jpg`,
    creditTitle: `${creditTitle} (panel recortado)`,
    license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  });
  const plagioclaseRotation = {
    ...virtualMicroscope('glahm134410/index.html?x%3D32.76&deg=0&rot=2&s=0&y=14.92&zoom=0',
      'Extinción inclinada en plagioclasas', 'Rotación · XPL',
      'Gira la platina hasta que un grano se oscurezca. Fíjate en el ángulo que forman sus trazas de exfoliación con el retículo. Medir ese ángulo en granos con la orientación adecuada permite estimar la composición.'),
    reference: 'Ejemplo del grupo',
  };
  const micaPhoto = (title, note) => commonsPhoto('6/6b/Biotite_and_muscovite.jpg',
    'Eurico Zimbres', '2.5', 'XPL', title, note, 0);
  const orePhoto = (title, note) => commonsPhoto('5/52/Mt_Mulga-magnetite-chalcopyrite-bornite.JPG',
    'Geomartin', '4.0', 'Luz reflejada', title, `${note} El campo mide 2,96 mm.`);
  const sulphidePhoto = (title, note) => ({
    ...commonsPhoto('0/0b/Association_of_tennantite-(Cu).png',
      'Cristian Biagioni, Jiří Sejkora, Yves Moëlo, Eric Marcoux, Daniela Mauro y Zdeněk Dolníček',
      '4.0', 'Luz reflejada', title, note),
    panel: [1000, 1512, 0, 0, 1000, 755],
  });
  const catalog = {
    cuarzo: [
      commonsPhoto('6/65/Quartz-micro1.jpg', 'Chmee2', '3.0', 'XPL',
        'Extinción ondulante en cuarzo', 'En el grano del centro del retículo, una zona gris clara pasa gradualmente a otra más oscura. Al girar la platina, esas zonas se apagan en momentos distintos. Ese comportamiento se llama extinción ondulante.'),
      virtualMicroscope('ig1/index.html?x%3D17.43&deg=29&rot=2&s=0&y=10.35&zoom=0',
        'Girar una lámina con cuarzo deformado', 'Rotación · XPL',
        'Observa cómo el oscurecimiento recorre el grano al girar la platina.'),
    ],
    microclina: [
      commonsPhoto('c/ca/Microcline.jpg', 'Eurico Zimbres', '2.5', 'XPL',
        'Macla en enrejado', 'Dos conjuntos de láminas se cruzan y forman el patrón característico de la microclina.', 0),
    ],
    albita: [
      plagioclasePhoto('albita', 'Albita junto a una vena en metabasalto',
        'Busca «Ab» cerca del centro y «Ab + Act» a su izquierda. La primera etiqueta identifica albita y la segunda una zona donde se mezcla con actinolita. «Cal» señala la calcita a la derecha.',
        'Gaia Maria Militello, Andrea Bloise, Laura Gaggero, Gabriele Lanzafame y Rosalda Punturo',
        'https://www.mdpi.com/2079-6439/7/5/42#fig_body_display_fibers-07-00042-f006',
        'Multi-Analytical Approach for Asbestos Minerals and Their Non-Asbestiform Analogues · Figura 6a'),
      plagioclaseRotation,
    ],
    oligoclasa: [
      plagioclasePhoto('oligoclasa', 'Zonación concéntrica en oligoclasa',
        'En el cristal oscuro de la mitad inferior, sigue los anillos de puntos brillantes alrededor del núcleo. Son inclusiones micáceas que marcan zonas de crecimiento. Las zonas envuelven el núcleo, mientras que las láminas de macla forman franjas paralelas.',
        'Mohammed Al-Aqydy, Ahmad M. Al-Saleh y Talal Ghazi Alharbi',
        'https://www.mdpi.com/2673-6489/6/3/81#fig_body_display_mining-06-00081-f003',
        'The Use of Saudi Silspar as a Ceramic Raw Material · Figura 3d'),
      plagioclaseRotation,
    ],
    andesina: [
      plagioclasePhoto('andesina', 'Andesina en un fragmento de brecha volcánica',
        'Localiza el cristal claro, marcado «Pl», en la mitad superior izquierda. Es un fenocristal, un cristal mayor que los granos de la matriz. El estudio identifica la plagioclasa de esta muestra como andesina, con aproximadamente 38 % del componente anortita (An₃₈).',
        'Zenza Harnold Ismail, Aang Panji Permana y Ahmad Zainuri',
        'https://ejurnal.ung.ac.id/index.php/jage/article/download/30314/10253#page=8',
        'Karakteristik Geologi Daerah Dambalo dan Sekitarnya Kabupaten Gorontalo Utara, Provinsi Gorontalo · Figura 10, MD 1, XPL'),
      plagioclaseRotation,
    ],
    labradorita: [
      plagioclasePhoto('labradorita', 'Labradorita en gabro-dolerita',
        'Las etiquetas «Pl» señalan cristales alargados de plagioclasa. Los autores identificaron esa plagioclasa como labradorita. Observa que varias láminas claras rodean granos de piroxeno, marcados «Px» y «Opx».',
        'Olga Sivalneva, Alexandr Postnikov, Vladimir Kutcherov, Marianna Tuchkova, Alexandr Buzilov, Viktor Martynov, Ilnur Sabirov y Elisaveta Idrisova',
        'https://www.mdpi.com/2076-3263/11/7/281#fig_body_display_geosciences-11-00281-f005',
        'Structure and Composition of Basement and Sedimentary Cover in the Southwestern Part of the Siljan Ring, Central Sweden · Figura 5i'),
      plagioclaseRotation,
    ],
    anortita: [
      plagioclasePhoto('anortita', 'Anortita parcialmente reemplazada por laumontita',
        'La etiqueta «Plagioclase» señala el grano de plagioclasa cálcica que los autores identifican como anortita. Sigue las bandas del grano hacia la zona marcada «Laumontite», donde la laumontita empieza a reemplazarlo a lo largo de las grietas de exfoliación.',
        'Houkuan Lv, Hao Kuang, Lei Zhang, Fangpeng Dou, Chun Li y Lang Pan',
        'https://www.mdpi.com/2075-163X/15/12/1247#fig_body_display_minerals-15-01247-f005',
        'Controls of Zeolite Development on Reservoir Porosity from Lower Permian Formations in Shawan and Its Adjacent Areas, Western Junggar Basin · Figura 5c'),
      plagioclaseRotation,
    ],
    moscovita: [
      micaPhoto('Colores de interferencia de la moscovita',
        'Busca las láminas de tonos rosados y amarillos de la mitad inferior. Sus colores de interferencia son más vivos que los de la biotita verdosa de la parte superior de esta misma lámina.'),
    ],
    biotita: [
      micaPhoto('Biotita con una inclusión de magnetita',
        'Busca la lámina de tono verdoso que ocupa la mitad superior. El grano negro dentro de ella es magnetita, una inclusión opaca que permanece oscura entre polarizadores cruzados.'),
      youtubeVideo('O1sCBsiSeMQ', 'Selby Hearth · Bryn Mawr College', 'Vídeo · PPL y XPL',
        'Pleocroísmo y extinción en biotita',
        'En PPL, sigue el cambio de tono al girar la lámina. En XPL, observa cómo se oscurece el grano.'),
    ],
    hornblenda: [
      { ...commonsPhoto('0/07/Hornblende_and_Plagioclase_(normal_and_polarized).jpg',
        'Islam90', '4.0', 'Luz polarizada',
        'Hornblenda y plagioclasa en el mismo campo',
        'Fíjate en el contraste entre los granos de tonos verdes y pardos y las láminas estriadas claras de plagioclasa del borde superior izquierdo. Abre la figura completa para ver la toma con la otra iluminación.', 0),
        panel: [1248, 850, 686, 87, 562, 583] },
    ],
    calcita: [
      commonsPhoto('3/31/Twinn_lamellae_in_calcite.JPG', 'Alex Strekeisen', '4.0', 'XPL',
        'Láminas de macla en calcita', 'Busca las bandas paralelas dentro del cristal. El campo mide 2 mm.'),
      virtualMicroscope('103304/index.html?x%3D12.04&deg=0&rot=2&s=0&y=5.71&zoom=0',
        'Cambio de relieve en calcita', 'Rotación · PPL',
        'Al girar, observa cómo cambia el contraste de un mismo grano con respecto a sus vecinos.'),
    ],
    cristobalita: [
      commonsPhoto('c/c1/Mienit_Cristobalit_XPL.jpg', 'Ringwoodit', '4.0', 'XPL',
        'Cristobalita en una roca de impacto', 'La inclusión presenta dominios redondeados agrupados.'),
    ],
    olivino: [
      commonsPhoto('c/ca/Olivine_in_polarizing_light.jpg', 'Islam90', '4.0', 'XPL',
        'Colores de interferencia del olivino', 'Fíjate en el mosaico de granos amarillos, verdes y anaranjados. Las líneas oscuras que atraviesan algunos granos son fracturas. Los colores de interferencia intensos son compatibles con la birrefringencia alta del olivino.', 0),
    ],
    onfacita: [
      commonsPhoto('8/88/Omphacit_1_LPL.jpg', 'Ringwoodit', '4.0', 'PPL',
        'Onfacita en lámina delgada', 'Fíjate en los granos claros del centro y sus contornos marcados. Las trazas rectas de exfoliación se distinguen de las fracturas irregulares que cruzan el campo.'),
      commonsPhoto('4/4d/Omphacit_1_XPL.jpg', 'Ringwoodit', '4.0', 'XPL',
        'Onfacita bajo polarizadores cruzados', 'Usa el contorno del grano alargado del centro para ubicarlo en ambas vistas. Las zonas azules, violetas y anaranjadas aparecen al cruzar los polarizadores.'),
    ],
    augita: [
      { ...youtubeVideo('TrE5cst_Djg', 'Ankitha Kannad · Bryn Mawr College', 'Vídeo · XPL',
        'Macla simple en un clinopiroxeno',
        'Al girar, cada mitad de la macla se oscurece en una posición distinta.'), reference: 'Ejemplo del grupo' },
    ],
    hiperstena: [
      { ...youtubeVideo('wikosRVJq_Q', 'Selby Hearth', 'Vídeo · XPL',
        'Extinción recta en un ortopiroxeno',
        'Al girar la platina, observa cuándo el eje largo del grano queda paralelo al retículo y el grano se oscurece.'), reference: 'Ejemplo del grupo' },
    ],
    glaucofana: [
      virtualMicroscope('s339_14/index.html?x%3D12.21&deg=0&rot=1&s=0&y=5.44&zoom=0',
        'Pleocroísmo de la glaucofana', 'Rotación · PPL',
        'Compara los cambios de tono azul, lila o incoloro al girar granos en diferentes orientaciones.'),
    ],
    cianita: [
      virtualMicroscope('glahm111256/index.html?x%3D17.84&deg=0&rot=1&s=0&y=10.42&zoom=0',
        'Extinción recta de la cianita', 'Rotación · XPL',
        'Alinea el grano con el retículo y comprueba en qué posición se oscurece.'),
    ],
    cordierita: [
      virtualMicroscope('glahm134098/index.html?x%3D24.56&s=1&y=2.93&zoom=0.64',
        'Macla cíclica en cordierita', 'XPL',
        'Localiza los sectores en forma de cuña que se reúnen en el centro del grano.'),
    ],
    clorita: [
      commonsPhoto('3/3b/Chlorite-spheres.JPG', 'Alex Strekeisen', '4.0', 'XPL',
        'Agregados radiales de clorita', 'En el gabro se ven agregados con láminas que parten de un centro. El campo mide 2 mm.'),
    ],
    casiterita: [
      commonsPhoto('9/93/Cassiterite_prebuz.jpg', 'Geomartin', '3.0', 'XPL',
        'Zonación en cristales de casiterita', 'Busca las bandas paralelas anaranjadas en los cristales de la mitad superior. Las variaciones de tono dentro de un mismo cristal permiten seguir las zonas de crecimiento de la casiterita.', 0),
    ],
    esfalerita: [
      commonsPhoto('e/e7/Sphalerite_from_the_Irish_base_metal_ore_field.jpg', 'Aileen Doran', '4.0', 'Luz transmitida',
        'Esfalerita coloforme', 'Sigue las bandas curvas de la esfalerita del yacimiento de Lisheen, Irlanda.', 960, 'by'),
    ],
    anhidrita: [
      commonsPhoto('2/22/Pyramids_of_anhydrite.jpg', 'Aileen555', '4.0', 'XPL',
        'Vena de anhidrita en limolita', 'Identifica los cristales triangulares con tonos rosados, azulados y grises.', 960, 'by'),
    ],
    dolomita: [
      commonsPhoto('6/65/Cathodoluminescence_images_(Stitched)_of_dolomite_from_the_Irish_zinc-lead_ore_field.jpg',
        'Aileen Doran', '4.0', 'Catodoluminiscencia',
        'Zonación de dolomita', 'Sigue los bordes rojizos que dibujan contornos dentro de algunos cristales. La catodoluminiscencia resalta cambios entre zonas de crecimiento que se distinguen con menor facilidad en luz transmitida.', 960, 'by'),
    ],
    rutilo: [
      { ...commonsPhoto('f/f5/Thin_section_microscopy_Siilinjärvi_H2_mica-rutile.jpg', 'kallerna', '4.0', 'PPL',
        'Rutilo accesorio entre láminas de mica', 'Fíjate en los granos pequeños, oscuros y de contorno marcado entre las láminas pardas de mica. Usa la barra de 0,25 mm para distinguir su tamaño del de las láminas que los rodean. La figura completa incluye la vista en XPL.'),
        panel: [960, 320, 485, 0, 475, 320] },
    ],
    pirrotina: [
      commonsPhoto('a/a5/Pyrrhotite_Mineral.jpg', 'Ol Evene', '4.0', 'Luz reflejada',
        'Pirrotina en sección pulida', 'Fíjate en las superficies claras y continuas de la sección pulida, interrumpidas por fracturas oscuras. Es el aspecto de una mena opaca en luz reflejada.'),
    ],
    galena: [
      commonsPhoto('b/b0/Galena_(Microscopic_image).jpg', 'Islam90', '4.0', 'Microfotografía de mena',
        'Galena al microscopio', 'Busca las líneas finas que atraviesan la superficie clara en varias direcciones. Son rayas del pulido, que destacan en la galena porque es relativamente blanda.', 0),
    ],
    arsenopirita: [
      { ...commonsPhoto('4/46/Arsenopyrite_Under_normal_and_polarized_light.jpg', 'Islam90', '4.0', 'Luz reflejada',
        'Fracturas en arsenopirita', 'Sigue la fractura oscura que se bifurca cerca del centro del campo amarillento. En la figura completa podrás usarla para reconocer el mismo grano en la vista polarizada, de tono gris claro.', 0),
        panel: [958, 762, 27, 70, 411, 525] },
    ],
    molibdenita: [
      { ...commonsPhoto('9/97/Molybdenite_Under_normal_and_polarized_light.jpg', 'Islam90', '4.0', 'Luz reflejada',
        'Láminas de molibdenita en sección pulida', 'Busca las láminas claras y alargadas de la mitad superior izquierda. En la toma polarizada de la figura completa, los mismos contornos se reconocen en tonos anaranjados.', 0),
        panel: [944, 695, 24, 78, 449, 520] },
    ],
    magnetita: [
      orePhoto('Magnetita gris clara en matriz de baritina y cuarzo',
        'Busca los granos gris claro, incluidos los dos de la mitad izquierda. Se distinguen de la calcopirita amarilla y de la bornita parda en este campo.'),
    ],
    calcopirita: [
      orePhoto('Calcopirita amarilla en sección pulida',
        'Busca los parches amarillos del borde superior y de la mitad derecha. El amarillo de la calcopirita contrasta con los granos gris claro de magnetita.'),
      sulphidePhoto('Calcopirita en una asociación de sulfuros',
        '«Ccp» identifica la calcopirita cerca del borde superior. Compara esos granos con los pequeños parches pardos de bornita, marcados «Bn».'),
    ],
    bornita: [
      orePhoto('Bornita parda junto a calcopirita',
        'Sigue los parches pardos de contorno irregular en la mitad izquierda. La bornita tiene un tono menos amarillo que la calcopirita de esta muestra.'),
      sulphidePhoto('Bornita dispersa entre otros sulfuros',
        'Busca «Bn» cerca del lado derecho. Los parches pardos de bornita contrastan con la fase gris azulada circundante.'),
    ],
    pirita: [
      sulphidePhoto('Pirita fracturada en sección pulida',
        '«Py» señala el grano claro de la esquina inferior izquierda. Las líneas rectas que lo cortan son fracturas y permiten seguir el grano hasta su contacto con los demás sulfuros.'),
      { ...commonsPhoto('1/14/Pyrite_under_Normal_and_Polarized_light.jpg', 'Islam90', '4.0', 'Luz reflejada',
        'Superficie pulida de la pirita', 'Ubica los puntos oscuros de la mitad inferior para reconocer el mismo campo en la figura completa. El cambio global de tono entre las vistas depende de la iluminación.', 0),
        panel: [918, 856, 18, 97, 401, 522] },
    ],
    enargita: [
      sulphidePhoto('Enargita asociada a tennantita',
        'Busca «Eng» cerca del centro y del borde izquierdo. La enargita se ve gris clara con un matiz violáceo. Usa las etiquetas para distinguirla de la tennantita gris azulada («Tnt»).'),
    ],
    covelina: [
      sulphidePhoto('Covelina junto a tennantita',
        '«Cv», cerca de la esquina inferior derecha, señala una zona azulada de covelina en el borde del mosaico de sulfuros.'),
    ],
    tennantita: [
      sulphidePhoto('Tennantita-(Cu) entre otros sulfuros',
        'Las etiquetas «Tnt» identifican los dominios gris azulados que ocupan buena parte del campo. Entre ellos aparecen parches pardos de bornita («Bn») y zonas gris violáceas de enargita («Eng»).'),
    ],
  };
  const additionalPhotos = {
    "nefelina": [
      {
        "type": "photo",
        "title": "Cristal de nefelina en dolerita",
        "mode": "PPL",
        "note": "El cristal claro del centro tiene un contorno casi hexagonal y está cruzado por fracturas finas. Usa sus bordes para localizar el mismo grano en XPL.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Nephelindolerit_Nephelin_LPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Nephelindolerit_Nephelin_LPL.jpg/960px-Nephelindolerit_Nephelin_LPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/1/11/Nephelindolerit_Nephelin_LPL.jpg"
      },
      {
        "type": "photo",
        "title": "Nefelina bajo polarizadores cruzados",
        "mode": "XPL",
        "note": "El grano central de contorno casi hexagonal se ve negro en esta orientación. Las láminas brillantes de la matriz ayudan a seguir su borde. Entra en la vista PPL para ver las fracturas dentro del mismo grano.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Nephelindolerit_Nephelin_XPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Nephelindolerit_Nephelin_XPL.jpg/960px-Nephelindolerit_Nephelin_XPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Nephelindolerit_Nephelin_XPL.jpg"
      }
    ],
    "leucita": [
      {
        "type": "photo",
        "title": "Leucita en lámina delgada",
        "mode": "PPL",
        "note": "Busca el cristal claro y casi redondo del centro. Sus inclusiones pequeñas y oscuras se distinguen mejor cerca del borde. Ese contorno permite encontrar el mismo cristal en XPL.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Leucit_LPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Leucit_LPL.jpg/960px-Leucit_LPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/9/92/Leucit_LPL.jpg"
      },
      {
        "type": "photo",
        "title": "Láminas de macla en leucita",
        "mode": "XPL",
        "note": "Amplía el cristal oscuro del centro. Se distinguen bandas tenues dentro de su contorno. Son dominios de macla que muestran un brillo distinto en XPL.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Leucit_XPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Leucit_XPL.jpg/960px-Leucit_XPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Leucit_XPL.jpg"
      }
    ],
    "antigorita": [
      {
        "type": "photo",
        "title": "Antigorita laminar en serpentinita",
        "mode": "XPL",
        "note": "En la zona central se cruzan haces de láminas finas orientadas en varias direcciones. Los tonos grises y azulados permiten seguir el entramado de la antigorita en la serpentinita.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Antigorit_XPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Antigorit_XPL.jpg/960px-Antigorit_XPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Antigorit_XPL.jpg"
      }
    ],
    "lizardita": [
      {
        "type": "photo",
        "title": "Matriz de lizardita en sección pulida",
        "mode": "Electrones retrodispersados",
        "note": "La lizardita corresponde a la matriz oscura que rodea los sulfuros.",
        "author": "Ben Grguric",
        "source": "https://commons.wikimedia.org/wiki/File:Shandite,_Pentlandite,_Lizardite-760007.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Shandite%2C_Pentlandite%2C_Lizardite-760007.jpg/960px-Shandite%2C_Pentlandite%2C_Lizardite-760007.jpg",
        "license": "Dominio público",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "original": "https://upload.wikimedia.org/wikipedia/commons/4/40/Shandite%2C_Pentlandite%2C_Lizardite-760007.jpg"
      }
    ],
    "pentlandita": [
      {
        "type": "photo",
        "title": "Pentlandita asociada a shandita",
        "mode": "Electrones retrodispersados",
        "note": "Busca los granos marcados como «pn» dentro de la matriz de lizardita.",
        "author": "Ben Grguric",
        "source": "https://commons.wikimedia.org/wiki/File:Shandite,_Pentlandite,_Lizardite-760007.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Shandite%2C_Pentlandite%2C_Lizardite-760007.jpg/960px-Shandite%2C_Pentlandite%2C_Lizardite-760007.jpg",
        "license": "Dominio público",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "original": "https://upload.wikimedia.org/wikipedia/commons/4/40/Shandite%2C_Pentlandite%2C_Lizardite-760007.jpg"
      }
    ],
    "pigeonita": [
      {
        "type": "photo",
        "title": "Pigeonita y augita en dolerita",
        "mode": "XPL",
        "note": "Los piroxenos muestran tonos de interferencia más vivos que la plagioclasa. La fuente identifica pigeonita y augita en esta lámina.",
        "author": "Ralph Bottrill",
        "source": "https://commons.wikimedia.org/wiki/File:Pigeonite,_Albite-Anorthite_Series,_Augite-358246.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Pigeonite%2C_Albite-Anorthite_Series%2C_Augite-358246.jpg/960px-Pigeonite%2C_Albite-Anorthite_Series%2C_Augite-358246.jpg",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Pigeonite%2C_Albite-Anorthite_Series%2C_Augite-358246.jpg"
      }
    ],
    "augita": [
      {
        "type": "photo",
        "title": "Augita con inclusiones de plagioclasa",
        "mode": "XPL",
        "note": "Busca las láminas claras y oscuras del centro. Están rodeadas por el grano verdoso de augita. Esta disposición, con cristales pequeños encerrados en un cristal mayor, se llama textura poiquilítica.",
        "author": "Alex Strekeisen",
        "source": "https://commons.wikimedia.org/wiki/File:Poikilitic_augite.JPG",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Poikilitic_augite.JPG/960px-Poikilitic_augite.JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/8/89/Poikilitic_augite.JPG"
      }
    ],
    "actinolita": [
      {
        "type": "photo",
        "title": "Actinolita fibrosa",
        "mode": "PPL",
        "note": "Sigue los haces de fibras verde pálido desde la zona central hacia los bordes. Sus ejes alargados permiten distinguir la forma fibrosa de la actinolita en esta lámina.",
        "author": "Alex Strekeisen",
        "source": "https://commons.wikimedia.org/wiki/File:Green_Actinolite.JPG",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Green_Actinolite.JPG/960px-Green_Actinolite.JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/1/12/Green_Actinolite.JPG"
      }
    ],
    "glaucofana": [
      {
        "type": "photo",
        "title": "Glaucofana en un esquisto azul",
        "mode": "PPL",
        "note": "La fuente identifica glaucofana y epidota. En esta orientación, muchos granos de glaucofana se ven casi incoloros.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Glaukophan_LPL_1.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Glaukophan_LPL_1.jpg/960px-Glaukophan_LPL_1.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Glaukophan_LPL_1.jpg"
      }
    ],
    "cianita": [
      {
        "type": "photo",
        "title": "Cianita maclada",
        "mode": "XPL",
        "note": "Busca el cristal largo que cruza en diagonal el centro. Sus dominios violetas y rosados se separan por un límite recto. El contraste de interferencia ayuda a seguir ese límite de macla.",
        "author": "Alex Strekeisen",
        "source": "https://commons.wikimedia.org/wiki/File:Twinned_Kyanite.JPG",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Twinned_Kyanite.JPG/960px-Twinned_Kyanite.JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/3/36/Twinned_Kyanite.JPG"
      }
    ],
    "estaurolita": [
      {
        "type": "photo",
        "title": "Macla en cruz de la estaurolita",
        "mode": "PPL",
        "note": "En el centro, dos cristales amarillo pardos se cruzan y forman la macla. Sus aristas se distinguen de las láminas finas e incoloras que los rodean.",
        "author": "Alex Strekeisen",
        "source": "https://commons.wikimedia.org/wiki/File:Twinned_Staurolite.JPG",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Twinned_Staurolite.JPG/960px-Twinned_Staurolite.JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Twinned_Staurolite.JPG"
      }
    ],
    "titanita": [
      {
        "type": "photo",
        "title": "Titanita en luz polarizada plana",
        "mode": "PPL",
        "note": "Busca el cristal alargado y pardo cerca del centro. Su borde marcado indica relieve alto en luz polarizada plana. El anfíbol adyacente, a la derecha, sirve de referencia para localizarlo en ambas vistas.",
        "author": "Chmee2",
        "source": "https://commons.wikimedia.org/wiki/File:Titanit2.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Titanit2.jpg/960px-Titanit2.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "original": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Titanit2.jpg"
      },
      {
        "type": "photo",
        "title": "Titanita bajo polarizadores cruzados",
        "mode": "XPL",
        "note": "Localiza el mismo cristal alargado entre el fondo oscuro y el anfíbol de la derecha. El grano que se veía pardo en PPL muestra ahora tonos de interferencia claros y un moteado de varios colores.",
        "author": "Chmee2",
        "source": "https://commons.wikimedia.org/wiki/File:Titanit1.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Titanit1.jpg/960px-Titanit1.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "original": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Titanit1.jpg"
      }
    ],
    "epidota": [
      {
        "type": "photo",
        "title": "Cristal de epidota en lámina delgada",
        "mode": "PPL",
        "note": "El cristal verde pálido del centro tiene caras rectas y un borde nítido. Las fracturas internas sirven de referencia para reconocerlo en XPL.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Epidot-X_idiomorph_LPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Epidot-X_idiomorph_LPL.jpg/960px-Epidot-X_idiomorph_LPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Epidot-X_idiomorph_LPL.jpg"
      },
      {
        "type": "photo",
        "title": "Colores de interferencia en epidota",
        "mode": "XPL",
        "note": "Las fracturas del mismo cristal verde de PPL siguen visibles dentro de los colores azules, verdes y amarillos de interferencia. Usa el contorno común para comparar cómo cambia su aspecto.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Epidot-X_idiomorph_XPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Epidot-X_idiomorph_XPL.jpg/960px-Epidot-X_idiomorph_XPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Epidot-X_idiomorph_XPL.jpg"
      }
    ],
    "cordierita": [
      {
        "type": "photo",
        "title": "Cordierita con macla en sectores",
        "mode": "Microfotografía petrográfica",
        "note": "En el cristal central, varias cuñas azules y anaranjadas convergen en un punto. Cada cuña es un dominio de macla. Sus distintos colores ayudan a seguir la simetría del conjunto.",
        "author": "Alex Strekeisen",
        "source": "https://commons.wikimedia.org/wiki/File:Cordierite_volcanic.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Cordierite_volcanic.jpg/960px-Cordierite_volcanic.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/8/85/Cordierite_volcanic.jpg"
      }
    ],
    "estibina": [
      {
        "type": "photo",
        "title": "Estibina en sección microscópica",
        "mode": "Microfotografía de mena",
        "note": "La etiqueta «stibnit» señala el grano oscuro justo a la derecha del centro. Sigue su contorno redondeado sobre el fondo más claro.",
        "author": "Islam90",
        "source": "https://commons.wikimedia.org/wiki/File:Stibnite_(microscopic_section).jpg",
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Stibnite_%28microscopic_section%29.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ],
    "oropimente": [
      {
        "type": "photo",
        "title": "Oropimente laminar",
        "mode": "PPL",
        "note": "Sigue las láminas anaranjadas en luz polarizada plana.",
        "author": "Alex Strekeisen",
        "source": "https://commons.wikimedia.org/wiki/File:Orange_like_Orpiment.JPG",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Orange_like_Orpiment.JPG/960px-Orange_like_Orpiment.JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/9/95/Orange_like_Orpiment.JPG"
      }
    ],
    "cromita": [
      {
        "type": "photo",
        "title": "Cromita al microscopio petrográfico",
        "mode": "Microfotografía de mena",
        "note": "En el centro del campo gris claro, varias fracturas oscuras e irregulares se ramifican hacia los bordes. Al ampliar, se aprecia mejor la red de fracturas.",
        "author": "Islam90",
        "source": "https://commons.wikimedia.org/wiki/File:Chromite_by_petrographic_microscope.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Chromite_by_petrographic_microscope.jpg/500px-Chromite_by_petrographic_microscope.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ],
    "zincita": [
      {
        "type": "photo",
        "title": "Zincita asociada a franklinita",
        "mode": "Microfotografía con iluminación normal",
        "reference": "Asociación mineral",
        "note": "La foto registra el contacto entre zonas claras y oscuras de una asociación de zincita y franklinita. La fuente identifica las dos especies para el conjunto y deja los granos individuales sin etiquetas.",
        "author": "Islam90",
        "source": "https://commons.wikimedia.org/wiki/File:Zincite_and_Franklinite_under_NL.jpg",
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/af/Zincite_and_Franklinite_under_NL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ],
    "franklinita": [
      {
        "type": "photo",
        "title": "Franklinita asociada a zincita",
        "mode": "Microfotografía con iluminación normal",
        "reference": "Asociación mineral",
        "note": "La foto registra el contacto entre zonas claras y oscuras de una asociación de zincita y franklinita. La fuente identifica las dos especies para el conjunto y deja los granos individuales sin etiquetas.",
        "author": "Islam90",
        "source": "https://commons.wikimedia.org/wiki/File:Zincite_and_Franklinite_under_NL.jpg",
        "src": "https://upload.wikimedia.org/wikipedia/commons/a/af/Zincite_and_Franklinite_under_NL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ],
    "pirolusita": [
      {
        "type": "photo",
        "title": "Pirolusita al microscopio",
        "mode": "Microfotografía con iluminación normal",
        "note": "En el centro y en la mitad derecha del campo, busca trazos oscuros, estrechos y alargados. Fíjate en cómo se agrupan en haces de distintas orientaciones.",
        "author": "Islam90",
        "source": "https://commons.wikimedia.org/wiki/File:Pyrolusite_under_normal_light.jpg",
        "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Pyrolusite_under_normal_light.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ],
    "siderita": [
      {
        "type": "photo",
        "title": "Grano de siderita en arenisca",
        "mode": "XPL",
        "note": "La fuente identifica un grano de siderita transportado, posiblemente esferosiderita.",
        "author": "Rygel, M.C.",
        "source": "https://commons.wikimedia.org/wiki/File:070811-1_siderite_20x_XPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/070811-1_siderite_20x_XPL.jpg/960px-070811-1_siderite_20x_XPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/9/9d/070811-1_siderite_20x_XPL.jpg"
      }
    ],
    "malaquita": [
      {
        "type": "photo",
        "title": "Malaquita al microscopio estereoscópico",
        "mode": "Microscopía estereoscópica",
        "note": "En la zona central, las fibras verdes se agrupan en haces con brillo sedoso. Amplía el borde de un haz para apreciar su textura fibrosa.",
        "author": "Karolina Fok",
        "source": "https://commons.wikimedia.org/wiki/File:Malachite,_image_taken_under_a_stereoscopic_microscope.jpg",
        "src": "https://upload.wikimedia.org/wikipedia/commons/3/3a/Malachite%2C_image_taken_under_a_stereoscopic_microscope.jpg",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      }
    ],
    "baritina": [
      {
        "type": "photo",
        "title": "Agregados radiales de baritina",
        "mode": "XPL",
        "note": "Busca los cristales que irradian desde un punto en la sección.",
        "author": "Alex Strekeisen",
        "source": "https://commons.wikimedia.org/wiki/File:Barite_Tree.JPG",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Barite_Tree.JPG/960px-Barite_Tree.JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Barite_Tree.JPG"
      }
    ],
    "scheelita": [
      {
        "type": "photo",
        "title": "Inclusión fluida en scheelita",
        "mode": "Microfotografía petrográfica",
        "note": "Busca la pequeña cavidad redondeada cerca del centro del cristal claro. El estudio identifica en ella una inclusión de fluido atrapada durante el crecimiento de la scheelita.",
        "author": "Alina Yakovenko",
        "source": "https://commons.wikimedia.org/wiki/File:Primary_aqueous-carbonic_fluid_inclusion_in_scheelite_from_the_Freixo_de_Num%C3%A3o_deposit.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Primary_aqueous-carbonic_fluid_inclusion_in_scheelite_from_the_Freixo_de_Num%C3%A3o_deposit.jpg/960px-Primary_aqueous-carbonic_fluid_inclusion_in_scheelite_from_the_Freixo_de_Num%C3%A3o_deposit.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Primary_aqueous-carbonic_fluid_inclusion_in_scheelite_from_the_Freixo_de_Num%C3%A3o_deposit.jpg"
      }
    ],
    "apatito": [
      {
        "type": "photo",
        "title": "Cristal de apatito en luz polarizada plana",
        "mode": "PPL",
        "note": "Busca el grano incoloro y casi hexagonal del centro. El borde y la red de fracturas internas sirven de referencia para reconocerlo en la vista XPL.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Apatit_LPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Apatit_LPL.jpg/960px-Apatit_LPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/3/38/Apatit_LPL.jpg"
      },
      {
        "type": "photo",
        "title": "Apatito bajo polarizadores cruzados",
        "mode": "XPL",
        "note": "El grano hexagonal central queda casi negro en esta orientación. Usa su red de fracturas para localizarlo en PPL, donde se veía incoloro.",
        "author": "Ringwoodit",
        "source": "https://commons.wikimedia.org/wiki/File:Apatit_XPL.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Apatit_XPL.jpg/960px-Apatit_XPL.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "original": "https://upload.wikimedia.org/wikipedia/commons/2/28/Apatit_XPL.jpg"
      }
    ],
    "goethita": [
      {
        "type": "photo",
        "title": "Goethita reemplazando pirita",
        "mode": "Luz reflejada",
        "note": "La goethita gris clara aparece junto a la pirita blanca y la matriz gris oscura de cuarzo.",
        "author": "Geomartin",
        "source": "https://commons.wikimedia.org/wiki/File:Baratta_sf_py_gt.tif",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Baratta_sf_py_gt.tif/lossy-page1-960px-Baratta_sf_py_gt.tif.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ],
    "olivino": [
      {
        "type": "photo",
        "title": "Iddingsita por alteración de olivino",
        "mode": "PPL",
        "note": "En PPL, busca los parches pardo anaranjados del centro y de la mitad inferior. Son iddingsita, una mezcla de minerales secundarios que puede formarse cuando se altera el olivino. Algunos parches siguen el contorno que tenía el grano.",
        "author": "Hominem felicem at Polish Wikipedia",
        "source": "https://commons.wikimedia.org/wiki/File:Idyngsyt_BA.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Idyngsyt_BA.jpg/960px-Idyngsyt_BA.jpg",
        "license": "Dominio público",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "original": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Idyngsyt_BA.jpg"
      },
      {
        "type": "photo",
        "title": "Iddingsita bajo polarizadores cruzados",
        "mode": "XPL",
        "note": "Ubica el anillo del centro inferior también visible en PPL. Los tonos del borde cambian al cruzar los polarizadores. La forma del anillo permite reconocer la misma zona alterada en ambas vistas.",
        "author": "Hominem felicem at Polish Wikipedia",
        "source": "https://commons.wikimedia.org/wiki/File:Idyngsyt_X.jpg",
        "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Idyngsyt_X.jpg/960px-Idyngsyt_X.jpg",
        "license": "Dominio público",
        "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
        "original": "https://upload.wikimedia.org/wikipedia/commons/6/62/Idyngsyt_X.jpg"
      }
    ],
    "bismuto": [
      {
        "type": "photo",
        "title": "Bismuto nativo en sección pulida",
        "mode": "Luz reflejada",
        "note": "Sigue la flecha amarilla «Bi» hasta el pequeño grano de bismuto, al lado del parche señalado como calcosina («Cct»). La calcopirita («Ccp») ocupa una superficie mucho mayor alrededor.",
        "panel": [1024, 1482, 558, 8, 202, 150],
        "author": "Edgar Berrezueta, Berta Ordóñez-Casado, Wilson Bonilla, Richard Banda, Ricardo Castroviejo, Paul Carrión y Stalin Puglla",
        "source": "https://www.mdpi.com/2076-3263/6/2/30",
        "src": "https://mdpi-res.com/geosciences/geosciences-06-00030/article_deploy/html/images/geosciences-06-00030-g005-1024.png",
        "creditTitle": "Ore Petrography Using Optical Image Analysis: Application to Zaruma-Portovelo Deposit (Ecuador) · Figura 5",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "calcosina": [
      {
        "type": "photo",
        "title": "Calcosina en una sección pulida",
        "mode": "Luz reflejada",
        "note": "La flecha verde «Cct» señala un parche de calcosina en la mitad izquierda. Las fracturas negras separan varios granos y permiten seguir el contacto de la calcosina con los sulfuros que la rodean.",
        "panel": [1024, 1482, 558, 998, 202, 153],
        "author": "Edgar Berrezueta, Berta Ordóñez-Casado, Wilson Bonilla, Richard Banda, Ricardo Castroviejo, Paul Carrión y Stalin Puglla",
        "source": "https://www.mdpi.com/2076-3263/6/2/30",
        "src": "https://mdpi-res.com/geosciences/geosciences-06-00030/article_deploy/html/images/geosciences-06-00030-g005-1024.png",
        "creditTitle": "Ore Petrography Using Optical Image Analysis: Application to Zaruma-Portovelo Deposit (Ecuador) · Figura 5",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "hessita": [
      {
        "type": "photo",
        "title": "Hessita asociada al oro",
        "mode": "Electrones retrodispersados",
        "note": "Busca «Tel» en el borde inferior izquierdo del agregado claro marcado «Gold». El estudio identifica la fase junto a ese borde como hessita asociada al oro.",
        "panel": [1024, 310, 693, 5, 326, 244],
        "author": "Edgar Berrezueta, Berta Ordóñez-Casado, Wilson Bonilla, Richard Banda, Ricardo Castroviejo, Paul Carrión y Stalin Puglla",
        "source": "https://www.mdpi.com/2076-3263/6/2/30",
        "src": "https://mdpi-res.com/geosciences/geosciences-06-00030/article_deploy/html/images/geosciences-06-00030-g006-1024.png",
        "creditTitle": "Ore Petrography Using Optical Image Analysis: Application to Zaruma-Portovelo Deposit (Ecuador) · Figura 6",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "estannita": [
      {
        "type": "photo",
        "title": "Estannita en sección pulida",
        "mode": "Electrones retrodispersados",
        "note": "Las flechas «st» señalan granos pequeños de estannita. Busca unos dentro de la calcopirita («cpy») y otros en el carbonato («crb») del lado derecho.",
        "panel": [1024, 1513, 6, 8, 494, 354],
        "author": "Joanna Kołodziejczyk, Jaroslav Pršek, Panagiotis Voudouris, Vasilios Melfos y Burim Asllani",
        "source": "https://www.mdpi.com/2075-163X/6/2/42",
        "src": "https://mdpi-res.com/minerals/minerals-06-00042/article_deploy/html/images/minerals-06-00042-g003-1024.png",
        "creditTitle": "Sn-Bearing Minerals and Associated Sphalerite from Lead-Zinc Deposits, Kosovo · Figura 3",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "tetraedrita": [
      {
        "type": "photo",
        "title": "Tetraedrita en sección pulida",
        "mode": "Electrones retrodispersados",
        "note": "«ttd» señala una franja gris clara y estrecha a la izquierda. Sigue su contacto con la pirita gris oscura («py»), que ocupa la mayor parte del campo.",
        "panel": [1024, 1513, 526, 8, 494, 353],
        "author": "Joanna Kołodziejczyk, Jaroslav Pršek, Panagiotis Voudouris, Vasilios Melfos y Burim Asllani",
        "source": "https://www.mdpi.com/2075-163X/6/2/42",
        "src": "https://mdpi-res.com/minerals/minerals-06-00042/article_deploy/html/images/minerals-06-00042-g003-1024.png",
        "creditTitle": "Sn-Bearing Minerals and Associated Sphalerite from Lead-Zinc Deposits, Kosovo · Figura 3",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "boulangerita": [
      {
        "type": "photo",
        "title": "Boulangerita en sección pulida",
        "mode": "Electrones retrodispersados",
        "note": "La flecha «blg» apunta a una de las agujas blancas. Usa la barra de 100 µm para apreciar lo finas que son respecto a los granos de esfalerita («sph»).",
        "panel": [1024, 1513, 6, 1151, 493, 354],
        "author": "Joanna Kołodziejczyk, Jaroslav Pršek, Panagiotis Voudouris, Vasilios Melfos y Burim Asllani",
        "source": "https://www.mdpi.com/2075-163X/6/2/42",
        "src": "https://mdpi-res.com/minerals/minerals-06-00042/article_deploy/html/images/minerals-06-00042-g003-1024.png",
        "creditTitle": "Sn-Bearing Minerals and Associated Sphalerite from Lead-Zinc Deposits, Kosovo · Figura 3",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "electrum": [
      {
        "type": "photo",
        "source": "https://www.mdpi.com/2075-163X/11/10/1088",
        "src": "https://mdpi-res.com/minerals/minerals-11-01088/article_deploy/html/images/minerals-11-01088-g008-550.jpg",
        "author": "Chul-Ho Heo, Seong-Yong Kim e Il-Hwan Oh",
        "creditTitle": "Genetic Environments of the Eunjeok Au–Ag Deposit in the Yeongam District · Figura 8",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "mode": "Luz reflejada",
        "title": "Electrum en una fractura de cuarzo",
        "note": "Busca el parche amarillo señalado «EL», hacia la derecha, en el borde de la galena clara («Gn»). Ambos aparecen en una fractura del cuarzo oscuro («Qtz»).",
        "panel": [550, 426, 2, 216, 272, 208]
      }
    ],
    "adularia": [
      {
        "type": "photo",
        "source": "https://www.mdpi.com/2075-163X/9/12/740",
        "src": "https://mdpi-res.com/minerals/minerals-09-00740/article_deploy/html/images/minerals-09-00740-g003-550.jpg",
        "author": "Erik R. Tharalson, Thomas Monecke, T. James Reynolds, Lauren Zeeck, Katharina Pfaff y Nigel M. Kelly",
        "creditTitle": "The Distribution of Precious Metals in High-Grade Banded Quartz Veins from Low-Sulfidation Epithermal Deposits · Figura 3",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "mode": "Electrones retrodispersados",
        "title": "Adularia entre cristales de cuarzo",
        "note": "El grano blanco de electrum sirve de referencia. Fíjate en los cristales angulosos de gris oscuro alrededor, donde el estudio identifica intercrecimientos de adularia y cuarzo.",
        "panel": [408, 550, 2, 366, 201, 181]
      }
    ],
    "marcasita": [
      {
        "type": "photo",
        "source": "https://www.mdpi.com/2075-163X/14/10/1008",
        "src": "https://mdpi-res.com/minerals/minerals-14-01008/article_deploy/html/images/minerals-14-01008-g015-550.jpg",
        "author": "Konrad Kluza, Jaroslav Pršek y Sławomir Mederski",
        "creditTitle": "Mineralogy and Geochemistry of Listvenite-Hosted Ni–Fe Sulfide Paragenesis · Figura 15",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "mode": "Luz reflejada",
        "title": "Marcasita asociada a carbonatos",
        "note": "«Mrc» señala los fragmentos claros de marcasita. La veta que los corta en diagonal contiene cuarzo («Qtz») y galena («Gn»).",
        "panel": [550, 448, 186, 297, 178, 147]
      }
    ],
    "millerita": [
      {
        "type": "photo",
        "source": "https://www.mdpi.com/2075-163X/14/10/1008",
        "src": "https://mdpi-res.com/minerals/minerals-14-01008/article_deploy/html/images/minerals-14-01008-g015-550.jpg",
        "author": "Konrad Kluza, Jaroslav Pršek y Sławomir Mederski",
        "creditTitle": "Mineralogy and Geochemistry of Listvenite-Hosted Ni–Fe Sulfide Paragenesis · Figura 15",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "mode": "Electrones retrodispersados",
        "title": "Millerita parcialmente reemplazada",
        "note": "«Mlr» identifica el centro alargado del grano. Busca las fases que lo reemplazan en los bordes y a lo largo de las fracturas, donde la figura añade flechas y etiquetas.",
        "panel": [550, 448, 2, 2, 177, 147]
      }
    ],
    "rodocrosita": [
      {
        "type": "photo",
        "source": "https://www.mdpi.com/2075-163X/14/10/1008",
        "src": "https://mdpi-res.com/minerals/minerals-14-01008/article_deploy/html/images/minerals-14-01008-g006-550.jpg",
        "author": "Konrad Kluza, Jaroslav Pršek y Sławomir Mederski",
        "creditTitle": "Mineralogy and Geochemistry of Listvenite-Hosted Ni–Fe Sulfide Paragenesis · Figura 6",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "mode": "XPL",
        "title": "Rodocrosita y siderita rodeadas de cuarzo",
        "note": "Ubica el agregado rosado y verde marcado «Rds–Sd». Los autores identifican en ese agregado rodocrosita y siderita, rodeadas por cuarzo («Qtz»). La foto permite localizar el agregado. Las etiquetas del análisis identifican sus fases.",
        "panel": [550, 295, 185, 147, 182, 144]
      }
    ],
    "ferberita": [
      {
        "type": "photo",
        "source": "https://www.mdpi.com/2075-163X/3/2/121",
        "src": "https://mdpi-res.com/minerals/minerals-03-00121/article_deploy/html/images/minerals-03-00121-g002-1024.png",
        "author": "Simon Goldmann, Frank Melcher, Hans-Eike Gäbler, Stijn Dewaele, Friso De Clercq y Philippe Muchez",
        "creditTitle": "Mineralogy and Trace Element Chemistry of Ferberite/Reinite from Tungsten Deposits in Central Rwanda · Figura 2",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "mode": "Luz reflejada",
        "title": "Ferberita y sus texturas de reemplazo",
        "note": "Sigue el límite recto que cruza el cristal en diagonal. Las dos mitades muestran tonos apenas distintos en luz reflejada y corresponden a una macla simple. La barra indica 200 µm.",
        "panel": [1024, 787, 0, 0, 510, 388]
      }
    ],
    "wolframita": [
      {
        "type": "photo",
        "source": "https://www.mdpi.com/2075-163X/3/2/121",
        "src": "https://mdpi-res.com/minerals/minerals-03-00121/article_deploy/html/images/minerals-03-00121-g002-1024.png",
        "author": "Simon Goldmann, Frank Melcher, Hans-Eike Gäbler, Stijn Dewaele, Friso De Clercq y Philippe Muchez",
        "creditTitle": "Mineralogy and Trace Element Chemistry of Ferberite/Reinite from Tungsten Deposits in Central Rwanda · Figura 2",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
        "reference": "Ejemplo del grupo",
        "mode": "Luz reflejada",
        "title": "Ferberita del grupo de la wolframita",
        "note": "La ferberita es el miembro rico en hierro de la serie de la wolframita. La línea diagonal del cristal sigue el límite entre las dos mitades de una macla.",
        "panel": [1024, 787, 0, 0, 510, 388]
      }
    ]
  };

  const collectionPhotos = {
    "crisoberilo": [
      {
        "type": "photo",
        "title": "Crisoberilo en lámina delgada",
        "mode": "XPL y electrones retrodispersados",
        "note": "Busca la abreviatura «Cbrl». El panel a muestra el contraste con electrones retrodispersados y el panel b muestra el mismo campo en XPL.",
        "author": "Giuseppe Illuminati, Silvia Musetti, Fabio Bellatreccia, Cristian Biagioni, Enrico Caprilli, Ahmad Rabiee y Marco E. Ciriotti",
        "source": "https://ejm.copernicus.org/articles/37/483/2025/ejm-37-483-2025.html",
        "src": "assets/microscopy/collections/crisoberilo.jpg",
        "creditTitle": "Chrysoberyl from the Sabatini Volcanic Complex (Latium, Italy): chemical and petrological peculiarities · Figura 2",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "antofilita": [
      {
        "type": "photo",
        "title": "Fibras de antofilita",
        "mode": "Microscopía electrónica de barrido",
        "note": "Observa las fibras alargadas de la variedad asbestiforme.",
        "author": "U.S. Geological Survey (USGS)",
        "source": "https://commons.wikimedia.org/wiki/File:Anthophyllite_asbestos_SEM.jpg",
        "src": "assets/microscopy/collections/antofilita.jpg",
        "creditTitle": "Anthophyllite asbestos SEM",
        "license": "Dominio público",
        "licenseUrl": "https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits"
      }
    ],
    "diamante": [
      {
        "type": "photo",
        "title": "Microinclusiones en diamante",
        "mode": "Luz transmitida",
        "note": "El diamante es el cristal que contiene las inclusiones de entre 5 y 10 µm visibles en la imagen.",
        "author": "Evgenii Barannik",
        "source": "https://commons.wikimedia.org/wiki/File:Micro-inclusions_in_CO2_diamond.jpg",
        "src": "assets/microscopy/collections/diamante.jpg",
        "creditTitle": "Micro-inclusions in CO2 diamond",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "aegirina": [
      {
        "type": "photo",
        "title": "Microlitos de aegirina en una fonolita",
        "mode": "XPL",
        "note": "Busca microlitos agrupados en penachos en la matriz, entre los cristales alargados de ortosa.",
        "author": "Darla Sondrol · GeoDIL",
        "source": "https://commons.wikimedia.org/wiki/File:Phonolite_(GeoDIL_number_-_2622).jpg",
        "src": "assets/microscopy/collections/aegirina.jpg",
        "creditTitle": "Phonolite (GeoDIL number - 2622)",
        "license": "CC0 1.0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    ],
    "sodalita": [
      {
        "type": "photo",
        "title": "Sodalita en una sienita alcalina",
        "mode": "XPL",
        "note": "La lámina contiene granos escasos e irregulares de sodalita, que se ven oscuros en XPL por su carácter isotrópico.",
        "author": "Darla Sondrol · GeoDIL",
        "source": "https://commons.wikimedia.org/wiki/File:Alkalic_syenite_(GeoDIL_number_-_2556).jpg",
        "src": "assets/microscopy/collections/sodalita.jpg",
        "creditTitle": "Alkalic syenite (GeoDIL number - 2556)",
        "license": "CC0 1.0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    ],
    "jadeita": [
      {
        "type": "photo",
        "title": "Inclusiones fluidas en jadeíta",
        "mode": "PPL",
        "note": "En a y b, observa las inclusiones de fluido encerradas en los cristales de jadeíta.",
        "author": "Francesco Giuntoli, Luca Menegon, Guillaume Siron, Flavio Cognigni, Hugues Leroux, Roberto Compagnoni, Marco Rossi y Alberto Vitale Brovarone",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10784519/#Fig6",
        "src": "assets/microscopy/collections/jadeita.png",
        "creditTitle": "Methane-hydrogen-rich fluid migration may trigger seismic failure in subduction zones at forearc depths · Figura 6",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "almandino": [
      {
        "type": "photo",
        "title": "Granos de almandino",
        "mode": "Microscopía binocular y electrónica",
        "note": "La imagen a muestra los granos rosados. En b y c se ven las micrografías con los análisis que confirman su composición.",
        "author": "Mona M. Fawzy, Mohamed Diab y Ahmed E. Abdel Gawad",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13323728/#Fig11",
        "src": "assets/microscopy/collections/almandino.png",
        "creditTitle": "Fluorite and rare-metals mineralization in greisenized granite of Um Naggat area, Egypt constrained by physical separation and beneficiation assessment · Figura 11",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "crisocola": [
      {
        "type": "photo",
        "title": "Superficie de crisocola natural",
        "mode": "Microscopía electrónica de barrido",
        "note": "El panel a muestra la superficie antes del tratamiento de laboratorio. Los demás paneles documentan los cambios producidos por ese tratamiento.",
        "author": "Gulnara Katkeeva, Zhamila Shaike, Aidarkhan Mukhtar, Karakat Turebekova, Gulmarzhan Burkitseterkyzy, Yerlan Zhunussov, Anuar Zhunussov, Sultan Kabylkanov y Biao Fu",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13608040/#materials-19-03944-f001",
        "src": "assets/microscopy/collections/crisocola.webp",
        "creditTitle": "Electrochemical Pretreatment of Chrysocolla for Enhanced Sulfidization and Flotation: Mechanism and Process Optimization · Figura 1",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "prehnita": [
      {
        "type": "photo",
        "title": "Prehnita en esquisto",
        "mode": "Luz transmitida",
        "note": "En el panel a, «Prh» identifica la prehnita en capas ricas en biotita.",
        "author": "Cendi D. P. Dana, Steven P. Hollis, Darryl Podmore, Megan James y Riquan Azri",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12255598/#Fig4",
        "src": "assets/microscopy/collections/prehnita.jpg",
        "creditTitle": "Using coupled bulk-rock geochemistry and short-wave infrared (SWIR) spectral reflectance data as rapid exploration tools in metamorphosed VHMS deposits: insights from the King Zn deposit, Yilgarn Craton, Western Australia · Figura 4",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "allanita": [
      {
        "type": "photo",
        "title": "Allanita en una roca granítica",
        "mode": "XPL",
        "note": "La fotomicrografía f incluye allanita, circón zonado, feldespatos y biotita.",
        "author": "Hassan Osman, Mokhles K Azer, Khairy S Zaky, Shehata Ali, Esam S Farahat y Saif M Abo Khashaba",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13237220/#Fig13",
        "src": "assets/microscopy/collections/allanita.png",
        "creditTitle": "Integrating multi-source remote sensing, field work, and petrography for automatic lithological mapping and mineralization potential in the Gabal El-Faraid, Egypt · Figura 13",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "pirofilita": [
      {
        "type": "photo",
        "title": "Pirofilita sobre cianita",
        "mode": "Electrones retrodispersados",
        "note": "Busca la pirofilita («py») junto al diásporo («dia») en el material que reemplaza a la cianita («ky»).",
        "author": "Alexandre Raphael Cabral y Armin Zeh",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10224920/#Fig2",
        "src": "assets/microscopy/collections/pirofilita.jpg",
        "creditTitle": "Karst-bauxite formation during the Great Oxidation Event indicated by dating of authigenic rutile and its thorium content · Figura 2",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "margarita": [
      {
        "type": "photo",
        "title": "Cristal de margarita en una fractura",
        "mode": "Electrones retrodispersados",
        "note": "Observa el cristal claro en b. El patrón de difracción de c permitió confirmar la estructura de esta mica.",
        "author": "I. P. Baziotis, C. Ma, Y. Guan, L. Ferrière, S. Xydous, J. Hu, M. A. Kipp, F. L. H. Tissot y P. D. Asimow",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9005539/#Fig6",
        "src": "assets/microscopy/collections/margarita.png",
        "creditTitle": "Unique evidence of fluid alteration in the Kakowa (L6) ordinary chondrite · Figura 6",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "magnesita": [
      {
        "type": "photo",
        "title": "Granos de magnesita",
        "mode": "Microscopía electrónica de barrido",
        "note": "Se observan partículas irregulares de magnesita natural después de triturarla.",
        "author": "Zepeng Wang, Peidong Su, Chunhui Zhang, Weilong Zhou, Xiaoping Zhong, Guifeng Zhao, Zaining Li, Bingxu Quan y Antonio Zuorro",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13567028/#molecules-31-03047-f002",
        "src": "assets/microscopy/collections/magnesita.webp",
        "creditTitle": "Electrochemical Activation of Natural Magnesite for Phosphorus Recovery from Wastewater via In Situ Struvite Crystallization · Figura 2",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "cloritoide": [
      {
        "type": "photo",
        "title": "Cloritoide de grano grueso",
        "mode": "PPL, XPL y electrones retrodispersados",
        "note": "El panel d muestra clorita creciendo en fracturas del cloritoide en XPL. En g se distingue su zonación.",
        "author": "Joshua D Vaughan-Hammon, Cindy Luisier, Lukas P Baumgartner y Stefan M Schmalholz",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8556216/#Fig10",
        "src": "assets/microscopy/collections/cloritoide.jpg",
        "creditTitle": "Alpine peak pressure and tectono-metamorphic history of the Monte Rosa nappe: evidence from the cirque du Véraz, upper Ayas valley, Italy · Figura 10",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "turquesa": [
      {
        "type": "photo",
        "title": "Microtextura de la turquesa",
        "mode": "Microscopía electrónica de barrido",
        "note": "En a se distinguen cristales en bloques. El panel b muestra pequeñas cavidades producidas por el pulido.",
        "author": "Xueding Wang y Ying Guo",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8074670/#RSOS201110F7",
        "src": "assets/microscopy/collections/turquesa.jpg",
        "creditTitle": "The impact of trace metal cations and absorbed water on colour transition of turquoise · Figura 7",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "clinozoisita": [
      {
        "type": "photo",
        "title": "Clinozoisita rodeada de plagioclasa",
        "mode": "Luz transmitida y electrones retrodispersados",
        "note": "Busca la clinozoisita en el panel d, rodeada por una intercrecencia de plagioclasa y anfíbol.",
        "author": "Kim Lemke, Daniela Rubatto y Jörg Hermann",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11364590/#Fig3",
        "src": "assets/microscopy/collections/clinozoisita.jpg",
        "creditTitle": "A rapid transition from subduction to Barrovian metamorphism: geochronology of mafic–ultramafic relicts of oceanic crust in the Central Alps, Switzerland · Figura 3",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "pargasita": [
      {
        "type": "photo",
        "title": "Pargasita en una roca metamórfica",
        "mode": "Luz transmitida",
        "note": "En f y g, «prg» señala granos de pargasita alineados o deformados por los pliegues.",
        "author": "Alissa J Kotowski, Mark Cloos, Daniel F Stockli y Eytan Bos Orent",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9285456/#jgrb55337-fig-0005",
        "src": "assets/microscopy/collections/pargasita.jpg",
        "creditTitle": "Structural and Thermal Evolution of an Infant Subduction Shear Zone: Insights From Sub‐Ophiolite Metamorphic Rocks Recovered From Oman Drilling Project Site BT‐1B · Figura 5",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "edenita": [
      {
        "type": "photo",
        "title": "Edenita alineada en la foliación",
        "mode": "Luz transmitida",
        "note": "En e y f, «ed» señala la edenita que comparte la foliación de la roca con la pargasita.",
        "author": "Alissa J Kotowski, Mark Cloos, Daniel F Stockli y Eytan Bos Orent",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9285456/#jgrb55337-fig-0005",
        "src": "assets/microscopy/collections/pargasita.jpg",
        "creditTitle": "Structural and Thermal Evolution of an Infant Subduction Shear Zone: Insights From Sub‐Ophiolite Metamorphic Rocks Recovered From Oman Drilling Project Site BT‐1B · Figura 5",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "alunita": [
      {
        "type": "photo",
        "title": "Alunita en ceniza del Tungurahua",
        "mode": "Microscopía electrónica de barrido",
        "note": "Busca la letra «S» en la figura. Identifica los sulfatos de potasio y aluminio que el estudio reconoce como alunita.",
        "author": "Julia Eychenne, Lucia Gurioli, David Damby, Corinne Belville, Federica Schiavi, Geoffroy Marceau, Claire Szczepaniak, Christelle Blavignac, Mickael Laumonier, Emmanuel Gardés, Jean‐Luc Le Pennec, Jean‐Marie Nedelec, Loïc Blanchon y Vincent Sapin",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9758688/#gh2365-fig-0005",
        "src": "assets/microscopy/collections/alunita.jpg",
        "creditTitle": "Spatial Distribution and Physicochemical Properties of Respirable Volcanic Ash From the 16–17 August 2006 Tungurahua Eruption (Ecuador), and Alveolar Epithelium Response In‐Vitro · Figura 5",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "hiperstena": [
      {
        "type": "photo",
        "title": "Hiperstena en ceniza del Tungurahua",
        "mode": "Microscopía electrónica de barrido",
        "note": "«Opx» indica el ortopiroxeno que el estudio identifica como hiperstena por espectroscopía Raman.",
        "author": "Julia Eychenne, Lucia Gurioli, David Damby, Corinne Belville, Federica Schiavi, Geoffroy Marceau, Claire Szczepaniak, Christelle Blavignac, Mickael Laumonier, Emmanuel Gardés, Jean‐Luc Le Pennec, Jean‐Marie Nedelec, Loïc Blanchon y Vincent Sapin",
        "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9758688/#gh2365-fig-0005",
        "src": "assets/microscopy/collections/alunita.jpg",
        "creditTitle": "Spatial Distribution and Physicochemical Properties of Respirable Volcanic Ash From the 16–17 August 2006 Tungurahua Eruption (Ecuador), and Alveolar Epithelium Response In‐Vitro · Figura 5",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "vivianita": [
      {
        "type": "photo",
        "title": "Nódulos de vivianita en sedimentos",
        "mode": "Luz reflejada y microscopía electrónica",
        "note": "En a, observa los nódulos azules. El panel b muestra por microscopía electrónica los cristales que componen un nódulo.",
        "author": "Matthias Rothe, Andreas Kleeberg, Björn Grüneberg, Kurt Friese, Manuel Pérez-Mayo y Michael Hupfer",
        "source": "https://doi.org/10.1371/journal.pone.0143737.g004",
        "src": "assets/microscopy/collections/vivianita.png",
        "creditTitle": "Sedimentary Sulphur:Iron Ratio Indicates Vivianite Occurrence: A Study from Two Contrasting Freshwater Systems · Figura 4",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ]
  };

  const publications = {
    abalea: [
      "https://www.mdpi.com/2075-163X/12/3/353",
      "Natural Radionuclide Levels and Radiological Hazards of Khour Abalea Mineralized Pegmatites, Southeastern Desert, Egypt",
      "Reham Abd El Rahman, Sherif Taalab, Zainab Al Full, Mostafa Mohamed, M. Sayyed, Nouf Almousa y Mohamed Hanfi",
    ],
    aouli: [
      "https://www.mdpi.com/2075-163X/15/7/669",
      "Mineralogy and Fluid Inclusion Constraints on the Genesis of the Recently Discovered Ag-(Ni-Co-Sb-As-Hg ± Bi) Vein Ore Shoot Mineralization in the Aouli Pb-Zn District (Upper Moulouya, Morocco)",
      "Khadra Zaid, Mohammed Bouabdellah, Gilles Levresse, Mohamed Idbaroud, Erik Melchiorre, Ryan Mathur, Michel Jébrak, Adriana Potra, Johan Yans, Max Frenzel, Valby van Schijndel, Lakhlifa Benaissi y Said Belkacim",
    ],
    asuni: [
      "https://www.mdpi.com/2075-163X/10/3/268",
      "Mineralogy, Geochemistry and Genesis of Zeolites in Cenozoic Pyroclastic Flows from the Asuni Area (Central Sardinia, Italy)",
      "Angela Mormone y Monica Piochi",
    ],
    autunite: [
      "https://www.mdpi.com/2075-163X/12/3/307",
      "Uranyl Minerals from Abandoned Podgórze Mine (Sudetes Mountains, SW Poland) and Their REE Content",
      "Marcin Daniel Syczewski, Rafał Siuda, Jan Rohovec, Šárka Matoušková y Jan Parafiniuk",
    ],
    azegour: [
      "https://www.mdpi.com/2075-163X/13/12/1537",
      "Evolution of Ore-Forming Fluids at Azegour Mo-Cu-W Skarn Deposit, Western High Atlas, Morocco: Evidence from Mineral Chemistry and Fluid Inclusions",
      "Abdessamed El Khalile, Mohamed Aissa, Ahmed Touil, Mohamed Hibti, Ilyasse Loudaoued y Essaid Bilal",
    ],
    beryl: [
      "https://www.mdpi.com/2075-163X/12/5/497",
      "The Chemical Characteristics and Metallogenic Mechanism of Beryl from Cuonadong Sn-W-Be Rare Polymetallic Deposit in Southern Tibet, China",
      "Yiyun Wang, Guangming Li, Wei Liang y Zhi Zhang",
    ],
    boam: [
      "https://www.mdpi.com/2075-163X/12/5/589",
      "Study on the Controlling Factors of Li-Bearing Pegmatite Intrusions for Mineral Exploration, Uljin, South Korea",
      "Il-Hwan Oh, Seok-Jun Yang, Chul-Ho Heo, Jae-Ho Lee, Eui-Jun Kim y Seong-Jun Cho",
    ],
    bulgaria: [
      "https://www.mdpi.com/2075-163X/14/3/245",
      "Treatment of Waters Having Different Ionic Composition and pH with Natural Zeolites from Bulgaria",
      "Mariana Yossifova, Dimitrina Dimitrova, Elena Tacheva, Ivanina Sergeeva y Rositsa Ivanova",
    ],
    carajas: [
      "https://www.mdpi.com/2075-163X/16/3/308",
      "Chemical Signatures of Apatite in the AQW2 Deposit: Petrogenetic Insights on a Wide Archean–Paleoproterozoic Iron Oxide–Copper–Gold Mineral System in the Carajás Mineral Province",
      "Ligia Stama, Lena V. S. Monteiro, Nazaré A. Barbosa, Luiz F. Dutra, Giovanna C. Moreira, Sarah A. S. Dare, Rodrigo Oliveira de Araujo Mabub y Fernando Martins Vieira Matos",
    ],
    clay: [
      "https://www.mdpi.com/1996-1944/17/10/2231",
      "Thermogravimetric Analysis of Moisture in Natural and Thermally Treated Clay Materials",
      "Giulia Lo Dico, Lorenzo Lisuzzo, Verónica Carcelén, Giuseppe Cavallaro y Maciej Haranczyk",
    ],
    diaspore: [
      "https://www.mdpi.com/2075-163X/13/12/1557",
      "Dehydration of Diaspore and Goethite during Low-Temperature Heating as Criterion to Separate Unheated from Heated Rubies and Sapphires",
      "Michael S. Krzemnicki, Pierre Lefèvre, Wei Zhou, Judith Braun y Georg Spiekermann",
    ],
    eureka: [
      "https://www.mdpi.com/2075-163X/10/1/34",
      "Sandstone-Hosted Uranium Deposits as a Possible Source for Critical Elements: The Eureka Mine Case, Castell-Estaó, Catalonia",
      "Montgarri Castillo-Oliver, Joan Carles Melgarejo, Lisard Torró, Cristina Villanova-de-Benavent, Marc Campeny, Yael Díaz-Acha, Sandra Amores-Casals, Jingyao Xu, Joaquin Proenza y Esperança Tauler",
    ],
    fibers: [
      "https://www.mdpi.com/2079-6439/7/5/42",
      "Multi-Analytical Approach for Asbestos Minerals and Their Non-Asbestiform Analogues: Inferences from Host Rock Textural Constraints",
      "Gaia Maria Militello, Andrea Bloise, Laura Gaggero, Gabriele Lanzafame y Rosalda Punturo",
    ],
    greenland: [
      "https://www.mdpi.com/2075-163X/15/4/373",
      "Petrological Studies and Geochemical Modelling of Water–Rock Interactions in the Grønnedal-Íka Alkaline Complex Generating Ikaite Deposition in Ikka Fjord, SW Greenland",
      "Sigríður María Aðalsteinsdóttir, Gabrielle J. Stockmann, Erik Sturkell, Enikő Bali, Guðmundur H. Guðfinnsson y Andri Stefánsson",
    ],
    iberia: [
      "https://www.mdpi.com/2075-163X/11/12/1339",
      "Micro- and Nanotexture and Genesis of Ball Clays in the Lower Cretaceous (SE Iberian Range, NE Spain)",
      "Blanca Bauluz, María José Mayayo, Elisa Laita y Alfonso Yuste",
    ],
    kaishantun: [
      "https://www.mdpi.com/2075-163X/8/3/100",
      "Reflectance Spectral Features and Significant Minerals in Kaishantun Ophiolite Suite, Jilin Province, NE China",
      "Chenglong Shi, Xiaozhong Ding, Yanxue Liu y Xiaodong Zhou",
    ],
    larimar: [
      "https://www.mdpi.com/2075-163X/13/9/1221",
      "Revealing the Secrets behind the Color and Sea-Wave Patterns of Larimar",
      "Hao-Ming Huang, Yu-Hong Shih, Huei-Fen Chen, Hao-Yang Lee, Jiann-Neng Fang, Chuan-Chou Shen y Bing-Sheng Yu",
    ],
    lawsonite: [
      "https://www.mdpi.com/2075-163X/11/4/399",
      "Twin Induced Reduction of Seismic Anisotropy in Lawsonite Blueschist",
      "Seungsoon Choi, Olivier Fabbri, Gültekin Topuz, Aral I. Okay y Haemyeong Jung",
    ],
    nephrite: [
      "https://www.mdpi.com/2075-163X/14/4/432",
      "A New Nephrite Occurrence in Jiangxi Province, China: Its Characterization and Gemological Significance",
      "Xin Wei, Guanghai Shi, Xiaochong Zhang, Jiajing Zhang y Meiyu Shih",
    ],
    peru: [
      "https://www.mdpi.com/2075-163X/13/4/568",
      "Mineralogy and Mineral Chemistry of the Au-Ag-Te-(Bi-Se) San Luis Alta Deposit, Mid-South Peru",
      "Pura Alfonso, Elsa Ccolqque, Maite Garcia-Valles, Arnau Martínez, Maria Teresa Yubero, Hernan Anticoi y Nor Sidki-Rius",
    ],
    petalite: [
      "https://www.mdpi.com/2072-4292/13/18/3688",
      "Interpretation of the Reflectance Spectra of Lithium (Li) Minerals and Pegmatites: A Case Study for Mineralogical and Lithological Identification in the Fregeneda-Almendra Area",
      "Joana Cardoso-Fernandes, João Silva, Mônica M. Perrotta, Alexandre Lima, Ana C. Teodoro, Maria Anjos Ribeiro, Filipa Dias, Odile Barrès, Jean Cauzid y Encarnación Roda-Robles",
    ],
    petrified: [
      "https://www.mdpi.com/2075-163X/12/2/131",
      "Mineralogy of Miocene Petrified Wood from Central Washington State, USA",
      "George E. Mustoe y Thomas A. Dillhoff",
    ],
    potash: [
      "https://www.mdpi.com/2076-3417/12/14/7183",
      "Trace Elements and Mineralogy of Upper Permian (Zechstein) Potash Deposits in Poland",
      "Grzegorz Czapowski, Hanna Tomassi-Morawiec, Bartosz Handke, Jacek Wachowiak y Tadeusz Marek Peryt",
    ],
    preguica: [
      "https://www.mdpi.com/2075-163X/16/4/348",
      "New Contributions to Mineralogical and Geochemical Knowledge of Old Preguiça Mine, Beja, Portugal",
      "Teresa P. Silva, Igor Morais, Sofia Soares, Ivo Rodrigues, Daniel P. S. de Oliveira y José Mirão",
    ],
    saponite: [
      "https://www.mdpi.com/2504-5377/3/1/10",
      "Structural, Mineral and Elemental Composition Features of Iron-Rich Saponite Clay from Tashkiv Deposit (Ukraine)",
      "Halyna Sokol, Myroslav Sprynskyy, Alla Ganzyuk, Victoria Raks y Bogusław Buszewski",
    ],
    shawan: [
      "https://www.mdpi.com/2075-163X/15/12/1247",
      "Controls of Zeolite Development on Reservoir Porosity from Lower Permian Formations in Shawan and Its Adjacent Areas, Western Junggar Basin",
      "Houkuan Lv, Hao Kuang, Lei Zhang, Fangpeng Dou, Chun Li y Lang Pan",
    ],
    smithsonite: [
      "https://www.mdpi.com/2075-163X/13/2/296",
      "Origins of Colour of Smithsonite from Yunnan, China",
      "Wei Ding, Quanli Chen, Yan Li y Xianyu Liu",
    ],
    sorption: [
      "https://www.mdpi.com/2075-163X/9/10/625",
      "Cesium Sorption and Desorption on Glauconite, Bentonite, Zeolite, and Diatomite",
      "Petr Belousov, Anna Semenkova, Tolganay Egorova, Anna Romanchuk, Sergey Zakusin, Olga Dorzhieva, Ekaterina Tyupina, Yulia Izosimova, Inna Tolpeshta, Michail Chernov y Victoria Krupskaya",
    ],
    sulfur: [
      "https://www.mdpi.com/2075-163X/9/4/245",
      "Volatile Chalcophile Elements in Native Sulfur from a Submarine Hydrothermal System at Kueishantao, Offshore NE Taiwan",
      "Ming-Zhen Yu, Xue-Gang Chen, Dieter Garbe-Schönberg, Ying Ye y Chen-Tung Arthur Chen",
    ],
    taaffeite: [
      "https://www.mdpi.com/2075-163X/13/3/346",
      "Gemological and Luminescence Characteristics of Taaffeites from Mogok, Myanmar",
      "Bihan Lin, Xingtong Li, Longbo Zhang, Xiaojing Lai y Qian Zhang",
    ],
    tanco: [
      "https://www.mdpi.com/2075-163X/12/10/1181",
      "Local Structure and Protons in Non-Stoichiometric Pseudo-Cubic Pollucite Mineral by Multinuclear NMR",
      "Luis Sánchez-Muñoz, José-Ignacio Santos, William B. Simmons y Pierre Florian",
    ],
    topaz: [
      "https://www.mdpi.com/2073-4352/12/12/1746",
      "Study on Gemological Characteristics and Inclusions of Yellow Topaz",
      "Zixiong Song, Qingfeng Guo y Libing Liao",
    ],
    tuffs: [
      "https://www.mdpi.com/2673-4605/5/1/7",
      "Petrology and Genesis of the Italian Zeolite Tuffs Used in the Construction Industry",
      "Michael G. Stamatakis, Charalampos Vasilatos y Ioanna Stefania Stamataki",
    ],
    vesuvius: [
      "https://www.mdpi.com/2075-163X/9/12/730",
      "Copper Minerals at Vesuvius Volcano (Southern Italy): A Mineralogical Review",
      "Giuseppina Balassone, Carmela Petti, Nicola Mondillo, Taras L. Panikorovskii, Roberto de Gennaro, Piergiulio Cappelletti, Angela Altomare, Nicola Corriero, Maria Cangiano y Loredana D’Orazio",
    ],
  };
  const publishedFigures = [
    ["clinoptilolita", "asuni", 6, "minerals-10-00268-g006-550.jpg", "PPL",
      "Clinoptilolita en cavidades de una toba",
      "El panel b muestra agregados de clinoptilolita. En c, los cristales bien formados rellenan huecos entre fragmentos de vidrio."],
    ["mordenita", "asuni", 6, "minerals-10-00268-g006-550.jpg", "PPL",
      "Agregados radiales de mordenita",
      "El panel d muestra cristales delgados de mordenita que reemplazan al vidrio. Los paneles e y f muestran cristales dispuestos en forma radial."],
    ["paligorskita", "clay", 1, "materials-17-02231-g001-550.jpg", "Microscopía electrónica de barrido",
      "Fibras de paligorskita",
      "Los paneles A y B muestran paligorskita natural. B amplía el recuadro del panel A."],
    ["sepiolita", "clay", 1, "materials-17-02231-g001-550.jpg", "Microscopía electrónica de barrido",
      "Fibras de sepiolita",
      "Los paneles C y D muestran sepiolita natural. D amplía el recuadro del panel C."],
    ["esmectita", "clay", 1, "materials-17-02231-g001-550.jpg", "Microscopía electrónica de barrido",
      "Montmorillonita del grupo de las esmectitas",
      "Compara las muestras ricas en calcio (G y H) con las muestras naturales ricas en sodio (I y J)."],
    ["saponita", "saponite", 2, "colloids-03-00010-g002-550.jpg", "Microscopía electrónica de barrido",
      "Saponita natural y tratada",
      "El panel a muestra la saponita natural. El panel b muestra el efecto del tratamiento ácido realizado en el estudio."],
    ["illita", "iberia", 7, "minerals-11-01339-g007-550.jpg", "Microscopía electrónica de transmisión",
      "Paquetes de capas de illita",
      "Busca las capas de illita (Ilt) en el panel B y compáralas con la asociación con caolinita en A."],
    ["caolinita", "iberia", 7, "minerals-11-01339-g007-550.jpg", "Microscopía electrónica de transmisión",
      "Capas de caolinita",
      "El panel F muestra caolinita. En el panel A, «Kln» identifica la caolinita que comparte la matriz con illita."],
    ["glauconita", "sorption", 3, "minerals-09-00625-g003-550.jpg", "Microscopía electrónica de barrido",
      "Agregados laminares de glauconita",
      "Busca los paneles «Glauconite» y observa la estructura en capas de sus partículas."],
    ["lawsonita", "lawsonite", 3, "minerals-11-00399-g003-550.jpg", "XPL",
      "Maclas de la lawsonita",
      "Compara la macla polisintética en e con las maclas de deformación y sus trazas curvas en f."],
    ["pumpellyita", "kaishantun", 4, "minerals-08-00100-g004-550.jpg", "Luz transmitida",
      "Pumpellyita en un basalto alterado",
      "En el panel f, «Pmp» señala la pumpellyita que crece en bordes de clorita."],
    ["zoisita", "kaishantun", 4, "minerals-08-00100-g004-550.jpg", "Luz transmitida",
      "Zoisita en rocas alteradas",
      "En los paneles e y f, «Zoi» identifica la zoisita."],
    ["monacita", "bulgaria", 3, "minerals-14-00245-g003-550.jpg", "Electrones retrodispersados",
      "Monacita en un residuo de filtración",
      "En el panel D, «Mnz» marca los cristales de monacita y «Cpt» los de clinoptilolita."],
    ["chabazita", "tuffs", 1, "materproc-05-00007-g001-550.jpg", "Microscopía electrónica de barrido",
      "Cristales de chabazita en toba volcánica",
      "Identifica los cristales de aspecto cúbico. En el panel a, la chabazita reemplaza a fragmentos de vidrio volcánico."],
    ["crisotilo", "fibers", 3, "fibers-07-00042-g003-550.jpg", "Microscopía electrónica de transmisión",
      "Haz de fibras de crisotilo",
      "El panel d muestra un haz de fibras de crisotilo («Ctl»)."],
    ["tremolita", "fibers", 4, "fibers-07-00042-g004-550.jpg", "XPL y microscopía electrónica",
      "Tremolita en una vena de serpentinita",
      "En el panel a, «Tr» marca la tremolita en XPL. El panel c amplía su hábito acicular."],
    ["talco", "fibers", 8, "fibers-07-00042-g008-550.jpg", "XPL y microscopía electrónica",
      "Talco en una vena de piroxenita",
      "Busca «Tlc» para ubicar el talco de la vena que corta a la piroxenita."],
    ["richterita", "fibers", 8, "fibers-07-00042-g008-550.jpg", "XPL y microscopía electrónica",
      "Richterita en una vena de piroxenita",
      "La abreviatura «Rit» identifica la richterita en la misma roca que el talco y la tremolita."],
    ["flogopita", "fibers", 8, "fibers-07-00042-g008-550.jpg", "XPL y microscopía electrónica",
      "Flogopita en piroxenita",
      "La abreviatura «Phl» identifica la flogopita."],
    ["diopsido", "nephrite", 5, "minerals-14-00432-g005-550.jpg", "Luz polarizada y electrones retrodispersados",
      "Diópsido reemplazado por tremolita",
      "Busca «Di» en los paneles c y e. El diópsido queda rodeado por tremolita («Tr»)."],
    ["opalo", "petrified", 10, "minerals-12-00131-g010-550.jpg", "Microscopía electrónica de barrido",
      "Microesferas de ópalo-A",
      "El panel C muestra las microesferas. Los paneles A y D muestran cómo el ópalo ocupa cavidades celulares de la madera."],
    ["wollastonita", "azegour", 10, "minerals-13-01537-g010-550.jpg", "Luz transmitida",
      "Cristales alargados de wollastonita",
      "En b, observa los cristales columnares marcados «Wo», entrecrecidos con diópsido."],
    ["andradita", "azegour", 10, "minerals-13-01537-g010-550.jpg", "Luz transmitida",
      "Andradita zonada en un skarn",
      "El panel e muestra un cristal de andradita con bordes de grosularia."],
    ["grosularia", "azegour", 11, "minerals-13-01537-g011-550.jpg", "Luz transmitida",
      "Grosularia fracturada en un skarn",
      "En d, busca el granate identificado como grosularia en el estudio. Sus poros y fracturas contienen cuarzo, calcita y feldespatos."],
    ["vesuvianita", "azegour", 11, "minerals-13-01537-g011-550.jpg", "Luz transmitida",
      "Vesuvianita en un skarn",
      "Compara la vesuvianita rica en magnesio sobre diópsido en a con la vesuvianita rica en hierro sobre grosularia en b."],
    ["espodumena", "boam", 3, "minerals-12-00589-g003-550.jpg", "XPL",
      "Espodumena en pegmatita",
      "Busca «Spd» en el centro superior. El cristal de espodumena tiene trazas paralelas de exfoliación y está rodeado de cuarzo («Qtz») y feldespatos.", [550, 416, 6, 5, 268, 200]],
    ["lepidolita", "boam", 3, "minerals-12-00589-g003-550.jpg", "Electrones retrodispersados",
      "Lepidolita asociada a moscovita",
      "Busca «Lpd» en las zonas grises de los bordes y «Ms» en las láminas grises más claras. Las etiquetas distinguen la lepidolita de la moscovita en esta muestra. Los tonos de gris proceden de la señal electrónica y varían con la composición.", [550, 416, 280, 210, 266, 202]],
    ["smithsonita", "smithsonite", 10, "minerals-13-00296-g010-550.jpg", "Electrones retrodispersados",
      "Smithsonita con inclusiones y bandas",
      "«Sm» identifica la smithsonita. Observa las inclusiones en a y las bandas mineralizadas en b."],
    ["hemimorfita", "smithsonite", 10, "minerals-13-00296-g010-550.jpg", "Electrones retrodispersados",
      "Hemimorfita en bandas de smithsonita",
      "En b y d, busca las capas de hemimorfita y auricalcita entre bandas de smithsonita."],
    ["auricalcita", "smithsonite", 10, "minerals-13-00296-g010-550.jpg", "Electrones retrodispersados",
      "Auricalcita en bandas de smithsonita",
      "Busca «Aur» en las capas de auricalcita y hemimorfita de los paneles b y d."],
    ["torbernita", "eureka", 12, "minerals-10-00034-g012-550.jpg", "Electrones retrodispersados",
      "Torbernita en una veta de goethita",
      "El panel c muestra la torbernita tabular identificada con «Trb»."],
    ["gibbsita", "eureka", 13, "minerals-10-00034-g013-550.jpg", "Electrones retrodispersados",
      "Gibbsita en una veta con malaquita",
      "Busca «Gbs» en el panel b, donde aparece junto a uranofana."],
    ["uranofana", "abalea", 3, "minerals-12-00353-g003-550.jpg", "Microscopía binocular y electrónica",
      "Granos de uranofana",
      "En el grupo a aparecen los granos de uranofana y sus imágenes de electrones retrodispersados."],
    ["carnotita", "abalea", 3, "minerals-12-00353-g003-550.jpg", "Microscopía binocular y electrónica",
      "Carnotita observada al microscopio",
      "El grupo c corresponde a la carnotita. Muestra la vista binocular y los datos usados para identificarla."],
    ["mimetita", "preguica", 12, "minerals-16-00348-g012-550.jpg", "Microscopía binocular y electrónica",
      "Agregados de mimetita",
      "Compara los glóbulos del panel C con los cristales verdosos de D. El panel E muestra una imagen electrónica."],
    ["vanadinita", "preguica", 12, "minerals-16-00348-g012-550.jpg", "Microscopía binocular",
      "Vanadinita anaranjada junto a mimetita",
      "En el panel A, busca los cristales anaranjados de vanadinita frente a la mimetita amarilla."],
    ["carnalita", "potash", 12, "applsci-12-07183-g012-550.jpg", "XPL",
      "Maclas de carnalita en lámina delgada",
      "Observa las maclas del panel A. En B, «ca» marca los granos grandes de carnalita."],
    ["halita", "potash", 12, "applsci-12-07183-g012-550.jpg", "XPL",
      "Halita en una sal potásica",
      "En B, la etiqueta «h» señala la halita oscura alrededor de la carnalita y la kieserita."],
    ["epsomita", "potash", 12, "applsci-12-07183-g012-550.jpg", "XPL",
      "Epsomita como producto de alteración",
      "En el panel D, «he + ep» indica la asociación de hexahidrita y epsomita que reemplaza a la kieserita."],
    ["diasporo", "diaspore", 1, "minerals-13-01557-g001-550.jpg", "Microscopía óptica",
      "Diásporo incluido en rubí",
      "El agregado de diásporo se muestra antes y después de calentarlo a 500 °C. El campo mide 2,2 mm."],
    ["corindon", "diaspore", 3, "minerals-13-01557-g003-550.jpg", "Microscopía óptica",
      "Corindón con una fisura cicatrizada",
      "Observa el zafiro en a. El recuadro sitúa el detalle de b, donde se distingue una aguja de diásporo en una inclusión."],
    ["petalita", "petalite", 5, "remotesensing-13-03688-g005a-550.jpg", "PPL y XPL",
      "Petalita parcialmente alterada",
      "En c y d, «Pet» señala la petalita que se conserva junto a fracturas rellenas por mica blanca y montmorillonita."],
    ["atacamita", "vesuvius", 14, "minerals-09-00730-g014-550.jpg", "Electrones retrodispersados",
      "Atacamita alrededor de cavidades volcánicas",
      "En b, «Atc» señala las capas y los cristales de atacamita que rodean a cavidades rellenas de elpasolita."],
    ["piromorfita", "vesuvius", 15, "minerals-09-00730-g015-550.jpg", "Microscopía electrónica de barrido",
      "Cristales aciculares de piromorfita",
      "Busca los cristales delgados del panel d."],
    ["wulfenita", "vesuvius", 15, "minerals-09-00730-g015-550.jpg", "Electrones retrodispersados",
      "Wulfenita junto a leucita",
      "En e, «Wlf» identifica la wulfenita que crece junto a mottramita alrededor de la leucita."],
    ["tridimita", "vesuvius", 15, "minerals-09-00730-g015-550.jpg", "Electrones retrodispersados",
      "Tridimita en sección pulida",
      "Busca «Tr» en el panel f, donde la tridimita está asociada con calcinaksita y litidionita."],
    ["riebeckita", "greenland", 7, "minerals-15-00373-g007-550.jpg", "PPL",
      "Riebeckita azul y fibrosa",
      "En a, «rbk» señala las fibras azules de riebeckita en una carbonatita."],
    ["analcima", "shawan", "4c (panel recortado)", "shawan-fig4c-analcima.jpg", "XPL",
      "Analcima entre granos de roca",
      "Sigue la flecha «Analcime» hasta los granos irregulares del centro inferior. La analcima y la heulandita rojiza ocupan el mismo hueco entre fragmentos de roca. En esta muestra la analcima presenta birrefringencia anómala, es decir, deja pasar algo de luz entre polarizadores cruzados aunque normalmente se espera que se vea oscura."],
    ["heulandita", "shawan", "4b (panel recortado)", "shawan-fig4b-heulandita.jpg", "XPL",
      "Heulandita en bordes de granos",
      "Ubica la franja rojiza que sigue el borde de los fragmentos oscuros. La flecha «Heulandite» señala esa franja y «Quartz» marca el cuarzo claro en el hueco adyacente. La disposición muestra que la heulandita creció adherida a los bordes de los granos."],
    ["laumontita", "shawan", "4a (panel recortado)", "shawan-fig4a-laumontita.jpg", "XPL",
      "Laumontita como cemento entre granos",
      "Las flechas rojas señalan agregados claros de laumontita entre fragmentos de toba. Sigue el contorno de los fragmentos para ver cómo la zeolita ocupa espacios entre ellos y forma cemento mineral. Compara el ancho de esos huecos con la barra de 400 µm."],
    ["pollucita", "tanco", 2, "minerals-12-01181-g002-550.jpg", "Electrones retrodispersados",
      "Pollucita con una venilla",
      "Los puntos 1 a 5 identifican la pollucita de tono claro, que rodea la venilla más oscura."],
    ["berilo", "beryl", 7, "minerals-12-00497-g007-550.jpg", "Electrones retrodispersados",
      "Zonación del berilo",
      "El panel a muestra el grano de berilo mediante electrones retrodispersados. Los demás paneles son mapas químicos de ese grano."],
    ["grunerita", "carajas", 7, "minerals-16-00308-g007-550.jpg", "Luz transmitida y electrones retrodispersados",
      "Inclusiones de grunerita en apatito",
      "El panel h muestra cristales finos de grunerita incluidos en apatito."],
    ["calaverita", "peru", 10, "minerals-13-00568-g010-550.jpg", "Microscopía electrónica de barrido",
      "Calaverita incluida en pirita",
      "En el panel a, «Clv» identifica la calaverita que rellena una cavidad en pirita."],
    ["natrolita", "larimar", 12, "minerals-13-01221-g012-550.jpg", "PPL y XPL",
      "Natrolita en lámina delgada de larimar",
      "En A y B, «Ntr» señala la natrolita prismática rodeada por calcita y pectolita. Compara A en XPL con B en PPL."],
    ["polibasita", "aouli", 6, "minerals-15-00669-g006-550.jpg", "Luz reflejada y electrones retrodispersados",
      "Polibasita en fracturas y entre granos",
      "Busca «Plb» en la fractura del panel A y en el relleno intergranular de D y E."],
    ["eritrina", "aouli", 6, "minerals-15-00669-g006-550.jpg", "Electrones retrodispersados",
      "Eritrina en fracturas de arseniuros",
      "En el panel A, «Ery» identifica la eritrina en el relleno de las fracturas de la skutterudita."],
    ["taaffeita", "taaffeite", 4, "minerals-13-00346-g004-550.jpg", "Microscopía óptica",
      "Inclusiones en taaffeíta natural",
      "Observa las láminas oscuras en e y f, las fisuras cicatrizadas en g y h y las inclusiones de gas y líquido en k y l."],
    ["autunita", "autunite", 8, "minerals-12-00307-g008-550.jpg", "Microscopía electrónica de barrido",
      "Cristales tabulares de autunita",
      "Las láminas de autunita forman agregados visibles en la micrografía."],
    ["topacio", "topaz", 7, "crystals-12-01746-g007-550.jpg", "Microscopía óptica",
      "Inclusiones en topacio amarillo",
      "Compara las inclusiones fluidas de a, las fisuras cicatrizadas de b y c y las inclusiones sólidas oscuras de d."],
    ["azufre", "sulfur", 3, "minerals-09-00245-g003-550.jpg", "Luz transmitida y reflejada",
      "Azufre nativo con inclusiones",
      "Los paneles a y c muestran luz transmitida. Los paneles b y d muestran luz reflejada y señalan inclusiones en el azufre."],
  ];

  for (const [id, publication, figure, file, mode, title, note, panel] of publishedFigures) {
    const [source, article, author] = publications[publication];
    (catalog[id] ||= []).push({
      type: 'photo', title, mode, note, author, source, panel,
      src: `assets/microscopy/publications/${file}`,
      creditTitle: `${article} · Figura ${figure}`,
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    });
  }

  for (const photosByMineral of [additionalPhotos, collectionPhotos, EDUCATIONAL_MICROSCOPY]) {
    for (const [id, photos] of Object.entries(photosByMineral)) {
      catalog[id] = [...(catalog[id] || []), ...photos];
    }
  }

  for (const [id, guides] of Object.entries(MICROSCOPY_GUIDES)) {
    catalog[id] = catalog[id].map(resource => {
      const guide = guides.find(guide => guide.src === resource.src);
      return guide ? { ...resource, ...guide } : resource;
    });
  }
  return catalog;
})();
