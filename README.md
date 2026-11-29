# GeoMineral App — Compendio Universitario de Petrografía & Visor 3D

Plataforma científica interactiva para el estudio y consulta de **253 minerales canónicos universitarios**, con visualización cristalográfica 3D procedural (Three.js), microscopía óptica en lámina delgada (PPL / XPL), propiedades de campo y yacimientos geológicos de Ecuador.

---

## 🌟 Características Principales

* **253 Fichas Técnicas Universitarias:** Silicatos (Tectosilicatos, Filosilicatos, Inosilicatos, Nesosilicatos, Sorosilicatos, Ciclosilicatos), Sulfuros y Sulfosales, Óxidos e Hidróxidos, Carbonatos, Sulfatos/Wolframatos/Cromatos, Haluros, Fosfatos/Arseniatos/Vanadatos y Elementos Nativos.
* **Microscopía Óptica en Lámina Delgada (Luz Transmitida):**
  * Color en PPL y Pleocroísmo.
  * Relieve comparado con resina/bálsamo (*twinkling* en carbonatos).
  * Birrefringencia numérica exacta ($\Delta n$).
  * Orden de interferencia según la carta de Michel-Lévy en XPL.
  * Ángulo/Tipo de extinción (recta, inclinada, simétrica, ondulante).
  * Maclas diagnósticas y signo óptico ($2V$).
* **Sección de microscopía visual en cada ficha.** Las microfotografías muestran qué rasgo observar, la técnica, el autor, la fuente y la licencia. Al pulsar una imagen se abre el visor de la ficha, con una opción para consultar la figura completa cuando la tarjeta muestra un panel recortado. Los videos y microscopios virtuales enlazan al recurso de origen.
* **Fotos de ejemplares.** Las fichas muestran una fotografía de muestra mineral cuando hay un ejemplar documentado. El pie incluye el título enlazado a la fuente, el crédito y la licencia.
* **Propiedades Físicas y de Campo:** Dureza Mohs y rango, densidad ($g/cm^3$), brillo, raya, exfoliación/clivaje, fractura, reacción con HCl al 10% en frío y magnetismo.
* **📍 Ambiente Geológico y Yacimientos en Ecuador:** Ocurrencias en pórfidos de Cu-Mo (*Mirador, Cascabel, Warintza*), epitermales de Au-Ag (*Fruta del Norte, Quimsacocha / Loma Larga, Portovelo*), skarns (*Nambija*), complejos metamórficos (*Cordillera Real, El Oro, Unidad Raspas*) y formaciones oceánicas (*Piñón, Galápagos*).
* **Visor Cristalográfico 3D (Three.js):** Geometrías procedurales según el sistema y hábito cristalográfico, con sombreado PBR, rotación orbital libre y modos Sólido / Aristas.
* **Búsqueda Bilingüe Inteligente:** Normalización fonética insensible a tildes (`opalo` $\leftrightarrow$ `Ópalo`) y búsqueda por alias en inglés (`quartz`, `pyrite`, `chalcopyrite`, `gypsum`, `lawsonite`, `omphacite`, `electrum`) sin duplicados.
* **Diseño 100% Adaptable a Móviles:** Soporte táctil para rotar cristales en teléfonos celulares y tablets.

---

## 📚 Fuentes Bibliográficas

1. *Introduction to Optical Mineralogy* — William D. Nesse (Oxford University Press).
2. *Manual de Ciencia de los Minerales* — Cornelis Klein & Barbara Dutrow / J.D. Dana (Ed. Reverté / Wiley).
3. *Rock-Forming Minerals* — W.A. Deer, R.A. Howie, J. Zussman (DHZ / Geological Society).
4. *Handbook of Mineralogy* — Mineralogical Society of America (MSA).
5. *Mapa Metalogénico de la República del Ecuador* — Instituto de Investigación Geológico y Energético (IIGE).
6. *The Metamorphic Belts of Ecuador* — British Geological Survey (BGS / CODIGEM).
7. *IMA-CNMNC Master List* — International Mineralogical Association.

---

## Créditos y licencias de recursos externos

Las fotos y microfotografías proceden de Wikimedia Commons, colecciones universitarias y publicaciones científicas de acceso abierto. Cada archivo conserva la licencia de su fuente. Para añadir una imagen, comprueba en su ficha que pueda reutilizarse y registra la URL de la fuente, el crédito indicado y el enlace a la licencia. Si adaptas una imagen, indica el cambio junto al crédito y aplica las condiciones de la licencia correspondiente. [Guía de reutilización de Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia)

Los videos de YouTube y los microscopios virtuales se abren mediante enlaces al sitio de origen.

La beta no comercial incluye fotografías de Minescope (Universitat Autònoma de Barcelona) y de la segunda edición de la guía de microscopía de Udo Neumann bajo CC BY-NC-ND 4.0. Se conservan los encuadres originales, con los créditos y el enlace a la licencia en cada ficha. Las fotografías de Neumann se extrajeron de la edición PDF y se convirtieron a PNG para mostrarlas en la web. Antes de distribuir una edición comercial, excluye estas imágenes o consigue una licencia que cubra ese uso. [Minescope](https://ddd.uab.cat/collection/minescope), [Guía de Udo Neumann](https://doi.org/10.15496/publikation-38866), [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

La página solicita fuentes a Google Fonts, bibliotecas a cdnjs y fotografías a Wikimedia Commons o al servidor del editor al abrir las fichas. Esos servicios reciben solicitudes del navegador. Las bibliotecas [Three.js r128](https://github.com/mrdoob/three.js/blob/r128/LICENSE) y [Anime.js 3.2.1](https://github.com/juliangarnier/anime/blob/v3.2.1/LICENSE.md) se distribuyen bajo licencia MIT. [Información de privacidad de Google Fonts](https://fonts.googleblog.com/2022/11/your-privacy-and-google-fonts.html)

La búsqueda usa las 253 fichas del compendio. Cuando no hay coincidencias, la interfaz ofrece enlaces a IMA-CNMNC y Mindat. La copia local de IMA-CNMNC se conserva en `js/data/ima_minerals.js` y queda desconectada de la aplicación. Las condiciones de redistribución de esa copia siguen pendientes de confirmación.

## 🚀 Despliegue en GitHub Pages

Este proyecto funciona como una aplicación web estática pura (HTML, CSS y Vanilla JS), sin necesidad de servidores ni compilaciones complejas.
