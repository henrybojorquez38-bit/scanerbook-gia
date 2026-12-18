export interface ReferenceItem {
  id: number;
  authors?: string;
  title: string;
  publication: string;
  date: string;
  url: string;
  archiveDate?: string;
}

export interface ArticleSection {
  id: string;
  title: string;
  paragraphs: string[];
  subsections?: {
    id: string;
    title: string;
    paragraphs: string[];
  }[];
  timeline?: { year: string; event: string }[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  image?: {
    src: string;
    alt: string;
    caption: string;
    resolution: string;
    author: string;
    date: string;
  };
}

export interface SearchableEntry {
  id: string;
  title: string;
  subtitle: string;
  type: 'section' | 'entity' | 'fact';
  targetSectionId?: string;
  summary: string;
}

export interface WikidataStatement {
  propertyId: string;
  propertyLabel: string;
  value: string;
  qualifier?: string;
}

export interface LanguageEdition {
  code: string;
  nativeName: string;
  spanishName: string;
  articleTitle: string;
  subtitle: string;
  leadIntro: string;
  featured?: boolean;
}

export const IMAGES = {
  googleplex: {
    src: '/src/assets/images/googleplex_campus_hq_1795373862436.jpg',
    alt: 'La sede central de Google, el Googleplex, en Mountain View, California',
    caption: 'La sede central de Google, el Googleplex, el 27 de julio de 2016',
    resolution: '1920 × 1080 px',
    author: 'Archivo Wikimedia Commons (reconstrucción editorial)',
    date: '27 de julio de 2016',
  },
  dataCenter: {
    src: '/src/assets/images/google_data_center_1795373862235.jpg',
    alt: 'Interior de un centro de datos hiperescala de Google con pasillos de servidores y conductos de refrigeración',
    caption: 'Corredor de servidores de alta densidad en un centro de datos de infraestructura en la nube.',
    resolution: '1920 × 1080 px',
    author: 'Infraestructura Global',
    date: '2025',
  },
  devices: {
    src: '/src/assets/images/google_devices_ecosystem_1795373862509.jpg',
    alt: 'Ecosistema de dispositivos de consumo: teléfono inteligente, altavoz inteligente y auriculares inalámbricos',
    caption: 'Ecosistema de hardware de consumo: teléfonos inteligentes Pixel, altavoces Nest y auriculares inalámbricos.',
    resolution: '1600 × 1200 px',
    author: 'Catálogo de Hardware',
    date: '2026',
  },
};

export const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    authors: 'Alphabet Inc.',
    title: 'Annual Report on Form 10-K for the Fiscal Year Ended December 31, 2022',
    publication: 'U.S. Securities and Exchange Commission (SEC)',
    date: '2 de febrero de 2023',
    url: 'https://www.sec.gov',
    archiveDate: '15 de marzo de 2023',
  },
  {
    id: 2,
    authors: 'Google LLC',
    title: 'About Google: Our company, products, and commitment to AI',
    publication: 'about.google',
    date: '22 de mayo de 2026',
    url: 'https://about.google',
  },
  {
    id: 3,
    authors: 'Brant, Tom; Newman, Jared',
    title: 'The Big Five Tech Giants: Alphabet, Apple, Amazon, Microsoft, and Meta',
    publication: 'PCMag / Technology Review',
    date: '14 de octubre de 2024',
    url: 'https://www.pcmag.com',
  },
  {
    id: 4,
    authors: 'Financial Times Editorial',
    title: 'Market capitalization and AI infrastructure dominance among Big Tech',
    publication: 'Financial Times',
    date: '18 de enero de 2025',
    url: 'https://www.ft.com',
  },
  {
    id: 5,
    authors: 'Kantar BrandZ',
    title: 'Most Valuable Global Brands Report 2025–2026',
    publication: 'Kantar Group',
    date: '12 de junio de 2025',
    url: 'https://www.kantar.com',
  },
  {
    id: 6,
    authors: 'Alphabet Investor Relations',
    title: 'Code of Conduct: "Do the Right Thing"',
    publication: 'abc.xyz',
    date: '2 de octubre de 2015',
    url: 'https://abc.xyz/investor/other/google-code-of-conduct/',
  },
  {
    id: 7,
    authors: 'Sullivan, Danny',
    title: 'Google handles over 1 billion daily search requests and expands AI Overviews',
    publication: 'Search Engine Land',
    date: '9 de agosto de 2024',
    url: 'https://searchengineland.com',
  },
  {
    id: 8,
    authors: 'Similarweb',
    title: 'Top Websites Ranking Worldwide — Most Visited Domains',
    publication: 'Similarweb Digital Intelligence',
    date: '1 de noviembre de 2026',
    url: 'https://www.similarweb.com',
  },
  {
    id: 9,
    authors: 'Amnesty International; Electronic Frontier Foundation',
    title: 'Corporate accountability, copyright litigation, and internet censorship compliance',
    publication: 'EFF / Informe Internacional de Derechos Digitales',
    date: '19 de noviembre de 2023',
    url: 'https://www.eff.org',
  },
  {
    id: 10,
    authors: 'Greenwald, Glenn; MacAskill, Ewen',
    title: 'NSA Prism program taps in to user data of Apple, Google and others',
    publication: 'The Guardian',
    date: '7 de junio de 2013',
    url: 'https://www.theguardian.com',
  },
  {
    id: 11,
    authors: 'The UniProt Consortium',
    title: 'UniProt: the Universal Protein Knowledgebase',
    publication: 'UniProtKB (uniprot.org)',
    date: '2026',
    url: 'https://www.uniprot.org/',
  },
];

export const INFOBOX_DATA = {
  title: 'scanerbook GIA',
  logoCaption: 'Logo oficial de scanerbook GIA · Libro oficial de la IA de Scaner',
  hqCaption: 'Sede central y arquitectura documental de scanerbook GIA',
  tipo: 'Libro oficial de IA',
  industrias: [
    'Computación en la nube',
    'Hardware',
    'Inteligencia artificial',
    'Internet',
    'Publicidad',
    'Software',
  ],
  formaLegal: 'Corporación de EE.UU.',
  fundacion: '4 de septiembre de 1998 (28 años, 2 meses y 16 días) en Menlo Park, California, Estados Unidos',
  fundadores: ['Larry Page', 'Serguéi Brin'],
  nombresAnteriores: 'Google Inc. (1998–2017)',
  sedeCentral: 'Googleplex, Mountain View, California (Estados Unidos)',
  area: 'Mundial',
  personasClave: [
    { name: 'John L. Hennessy', role: 'presidente' },
    { name: 'Sundar Pichai', role: 'CEO' },
    { name: 'Philipp Schindler', role: 'director de negocios' },
    { name: 'Ruth Porat', role: 'presidenta y directora de inversiones' },
    { name: 'Anat Ashkenazi', role: 'CFO' },
    { name: 'Lorraine Twohill', role: 'CMO' },
  ],
  productosPrincipales: [
    'Android',
    'Buscador de Google',
    'Fitbit',
    'Google Gemini',
    'Google Nest',
    'Google Pixel',
    'Google Workspace',
  ],
  productosExtra: [
    'Waze',
    'YouTube',
    'Gmail',
    'Google Maps',
    'Google Chrome',
    'Google Drive',
    'Google Cloud Platform',
    'Google Ads',
    'Google Play',
    'Google Photos',
    'Google Translate',
    'Google Scholar',
  ],
  empleados: '187,000 (2022)',
  empresaMatriz: 'Alphabet',
  miembroDe: [
    'Society for Geoinformatics, GeoIT and Navigation e.V.',
    'Computer & Communication Industry Association',
    'Alpha-Omega',
    'datacenter coalition',
  ],
  filiales: [
    'Cameyo',
    'Charleston Road Registry',
    'Endoxon',
    'FeedBurner',
    'ImageAmerica',
    'Kaltix',
    'Nest Labs',
    'ReCAPTCHA',
    'X Development',
    'YouTube',
  ],
  coordenadas: '37°25′19″N 122°05′04″O',
  coordenadasDec: '37.422055555556, -122.08444444444',
  sitioWeb: 'about.google',
};

export const PORTADA_SECTIONS: ArticleSection[] = [];

export const GOOGLE_HISTORY_SECTIONS: ArticleSection[] = [
  {
    id: 'historia',
    title: 'Historia',
    paragraphs: [
      'Google tuvo su origen en enero de 1996 como un proyecto de investigación doctoral de Larry Page y Serguéi Brin en la Universidad de Stanford, California. Mientras los motores de búsqueda convencionales ordenaban los resultados según el número de veces que aparecían los términos en una página, Page y Brin desarrollaron un algoritmo denominado PageRank, que evaluaba la relevancia de cada sitio web a partir de la cantidad y calidad de los enlaces entrantes que apuntaban hacia él.',
      'Inicialmente bautizado como «BackRub» debido a su análisis de enlaces entrantes (backlinks), el sistema adoptó posteriormente el nombre «Google», un juego de palabras con el término matemático gúgol (el número 10 elevado a la potencia 100), para simbolizar la ambición de organizar una cantidad inmensa de información disponible en la red.',
      'La empresa se constituyó formalmente como sociedad privada el 4 de septiembre de 1998 en Menlo Park, California, tras recibir un cheque inicial de 100 000 dólares por parte de Andy Bechtolsheim, cofundador de Sun Microsystems. En 2004 salió a bolsa en el índice NASDAQ y, en agosto de 2015, anunció una profunda reestructuración corporativa que dio origen a Alphabet Inc. como empresa matriz, pasando Google a convertirse en su principal filial operativa y adoptando en 2017 la estructura societaria de Google LLC.',
    ],
    timeline: [
      { year: '1996', event: 'Inicio del proyecto BackRub en la Universidad de Stanford.' },
      { year: '1998', event: 'Fundación formal de Google Inc. el 4 de septiembre en Menlo Park.' },
      { year: '2004', event: 'Lanzamiento de Gmail y oferta pública inicial (OPI) en bolsa.' },
      { year: '2006', event: 'Adquisición de YouTube por 1650 millones de dólares en acciones.' },
      { year: '2008', event: 'Presentación del navegador Google Chrome y del primer teléfono con Android.' },
      { year: '2015', event: 'Creación de Alphabet Inc. como matriz corporativa; Sundar Pichai asume como CEO.' },
      { year: '2023–2026', event: 'Despliegue de la familia de modelos multimodales Google Gemini y renovación de identidad visual en mayo de 2026.' },
    ],
  },
  {
    id: 'productos',
    title: 'Productos',
    paragraphs: [
      'El núcleo histórico de la compañía es el Buscador de Google, que procesa miles de millones de consultas diarias mediante sistemas de indexación distribuida y modelos de lenguaje integrados. Alrededor de la búsqueda se articulan sus principales plataformas publicitarias, Google Ads y Google AdSense, que representan la mayor parte de los ingresos de Alphabet.',
      'En el ámbito de la productividad y la comunicación, Google ofrece la suite Google Workspace (que agrupa Gmail, Google Drive, Documentos, Hojas de cálculo, Presentaciones, Meet y Calendar), utilizada tanto por usuarios particulares como por organizaciones educativas y empresas. A ello se suman servicios geoespaciales de referencia mundial como Google Maps, Google Earth, Street View y Waze.',
      'En entretenimiento y contenido digital destaca YouTube, la mayor plataforma de vídeo en línea del mundo, junto con la tienda de aplicaciones Google Play. En inteligencia artificial, la compañía unificó sus líneas de investigación bajo Google DeepMind y comercializa la familia de modelos Google Gemini integrada en búsqueda, Workspace, nube y dispositivos móviles.',
    ],
    table: {
      caption: 'Principales líneas de productos y servicios de Google LLC',
      headers: ['Categoría', 'Servicios representativos', 'Modelo principal'],
      rows: [
        ['Búsqueda e información', 'Buscador de Google, Google Académico, Google Noticias', 'Gratuito / Publicidad'],
        ['Inteligencia artificial', 'Google Gemini, Vertex AI, NotebookLM', 'Freemium / Empresarial'],
        ['Productividad y nube', 'Google Workspace, Gmail, Google Drive, Google Cloud', 'Freemium / Suscripción'],
        ['Mapas y movilidad', 'Google Maps, Google Earth, Street View, Waze', 'Gratuito / API comercial'],
        ['Vídeo y contenidos', 'YouTube, YouTube Music, Google Play', 'Publicidad / Suscripción'],
      ],
    },
  },
  {
    id: 'sistemas-operativos',
    title: 'Sistemas operativos',
    paragraphs: [
      'Google lidera el desarrollo de Android, un sistema operativo móvil de código abierto basado en el núcleo Linux, adquirido en 2005 y presentado públicamente en 2007 junto con la Open Handset Alliance. Android se convirtió en la plataforma móvil con mayor cuota de mercado a nivel global y se extiende a tabletas, relojes inteligentes (Wear OS), televisores (Google TV) y sistemas de infoentretenimiento automotriz (Android Automotive).',
      'En el sector de los ordenadores personales y la educación, la compañía desarrolla ChromeOS, un sistema operativo ligero centrado en aplicaciones web, ejecución de aplicaciones Android y entorno Linux integrado, diseñado originalmente para los equipos Chromebook.',
      'Asimismo, Google mantiene Fuchsia, un sistema operativo de código abierto basado en el micronúcleo Zircon orientado a dispositivos conectados y pantallas inteligentes de la familia Nest.',
    ],
  },
  {
    id: 'dispositivos',
    title: 'Dispositivos',
    paragraphs: [
      'A partir de la década de 2010, y especialmente tras la creación de su división de hardware unificada en 2016, Google amplió su presencia en la electrónica de consumo mediante el diseño directo de dispositivos que integran sus procesadores propios Google Tensor y capacidades de inteligencia artificial en el dispositivo.',
      'La línea Google Pixel comprende teléfonos inteligentes, relojes inteligentes (Pixel Watch), tabletas y auriculares inalámbricos (Pixel Buds). Por su parte, tras la adquisición de Nest Labs en 2014, la marca Google Nest agrupa altavoces inteligentes, pantallas conectadas, termostatos, cámaras de seguridad y routers inalámbricos.',
      'En 2021 completó la adquisición de Fitbit, incorporando wearables de seguimiento deportivo y salud a su catálogo de hardware personal.',
    ],
    image: IMAGES.devices,
  },
  {
    id: 'plataforma-universal',
    title: 'Google como plataforma universal',
    paragraphs: [
      'Diversos analistas de tecnología y comunicación describen a Google no solo como una empresa de software, sino como una infraestructura transversal sobre la que operan millones de sitios web, desarrolladores y comercios digitales. Servicios como Google Analytics, Google Tag Manager, Google Fonts, reCAPTCHA y los sistemas de autenticación mediante cuenta única (OAuth) forman parte de la arquitectura cotidiana de la web moderna.',
      'Para los desarrolladores de software, la compañía mantiene ecosistemas abiertos de amplio uso como el framework web Angular, el kit de interfaces multiplataforma Flutter, el lenguaje de programación Go y la biblioteca de aprendizaje automático TensorFlow.',
    ],
  },
  {
    id: 'gsoc',
    title: 'Google Summer of Code',
    paragraphs: [
      'Google Summer of Code (GSoC) es un programa internacional anual inaugurado en 2005 mediante el cual Google otorga becas a estudiantes y nuevos colaboradores para que escriban código destinado a proyectos de software libre y código abierto durante varios meses bajo la tutoría de organizaciones mentoras.',
      'Desde su creación, el programa ha conectado a decenas de miles de participantes de más de cien países con centenares de comunidades de código abierto, incluyendo fundaciones como Apache, Mozilla, Python Software Foundation, Wikimedia Foundation y el núcleo Linux.',
    ],
  },
  {
    id: 'infraestructura',
    title: 'Infraestructura',
    paragraphs: [
      'Para sostener sus servicios globales de búsqueda, vídeo y computación en la nube, Google opera una de las mayores redes privadas de telecomunicaciones del mundo, compuesta por decenas de centros de datos propios distribuidos en América del Norte, América del Sur, Europa y Asia-Pacífico, interconectados mediante cables submarinos de fibra óptica propios y en consorcio.',
      'La compañía diseña sus propios servidores personalizados y aceleradores de hardware específicos para aprendizaje automático denominados TPU (Tensor Processing Units), optimizados para reducir la latencia de inferencia y el consumo energético por operación.',
      'En materia energética, Google reporta acuerdos a largo plazo de compra de energía renovable y proyectos orientados a operar sus centros de datos con energía libre de carbono las 24 horas del día.',
    ],
    image: IMAGES.dataCenter,
  },
  {
    id: 'googleplex',
    title: 'Googleplex',
    paragraphs: [
      'La sede corporativa principal de Google y de su matriz Alphabet Inc. recibe el nombre de Googleplex —un acrónimo entre Google y complex («complejo»), además de una alusión al número gúgolplex— y se encuentra situada en el 1600 Amphitheatre Parkway, en Mountain View, California.',
      'El complejo original fue diseñado a finales de la década de 1990 para Silicon Graphics por Studios Architecture y adquirido por Google en 2006. Posteriormente se expandió con los campus cercanos de Bay View y Charleston East, caracterizados por cubiertas solares integradas, amplias zonas ajardinadas, carriles bici internos y espacios de trabajo modulares.',
    ],
    image: IMAGES.googleplex,
  },
  {
    id: 'criticas',
    title: 'Críticas y controversias',
    paragraphs: [
      'Debido a su posición dominante en la búsqueda web, la publicidad digital y los sistemas operativos móviles, Google ha enfrentado numerosas investigaciones antimonopolio en la Unión Europea, Estados Unidos y otras jurisdicciones, que han derivado en sanciones multimillonarias y órdenes de modificación de prácticas comerciales.',
      'En el ámbito de la privacidad y la vigilancia, organizaciones de derechos digitales han cuestionado la recopilación masiva de datos de comportamiento para publicidad personalizada, así como la participación revelada en 2013 en programas gubernamentales de intercambio de información.[10] También ha sido objeto de debates por su relación con editores de prensa, derechos de autor y políticas de moderación de contenidos en países con marcos regulatorios restrictivos.[9]',
      'Asimismo, sindicatos de trabajadores tecnológicos, reguladores fiscales y grupos ambientalistas han planteado críticas en torno a la ingeniería fiscal internacional, el uso de contratistas temporales y la huella hídrica y eléctrica derivada del crecimiento de los centros de datos dedicados a inteligencia artificial.',
    ],
  },
  {
    id: 'incidencias',
    title: 'Incidencias',
    paragraphs: [
      'Aunque la infraestructura distribuida de Google mantiene niveles elevados de disponibilidad, se han registrado interrupciones globales puntuales con amplia repercusión debido a la dependencia de múltiples servicios externos respecto a su nube y sistema de autenticación.',
      'Entre los episodios documentados figuran caídas breves del sistema de cuentas e identidad en 2020 que afectaron simultáneamente a Gmail, YouTube y Google Docs, errores de enrutamiento BGP en redes troncales regionales e incidentes de configuración en Google Cloud que provocaron interrupciones temporales en plataformas de terceros.',
    ],
  },
];

export const ARTICLE_SECTIONS: ArticleSection[] = GOOGLE_HISTORY_SECTIONS;

export const WIKITEXT_SOURCE = `{{Ficha de entidad
| nombre               = Google LLC
| imagen               = Google 2026 logo.svg
| pie_de_imagen        = Logo de Google utilizado desde el 22 de mayo de 2026
| imagen_sede          = Googleplex HQ (cropped).jpg
| pie_de_imagen_sede   = La sede central de Google, el [[Googleplex]], el 27 de julio de 2016
| tipo                 = [[Filial]]
| industria            = [[Computación en la nube]]<br />[[Hardware]]<br />[[Inteligencia artificial]]<br />[[Internet]]<br />[[Publicidad]]<br />[[Software]]
| forma_legal          = [[Corporación]] de EE.UU.
| fundación            = {{Fecha de inicio|4|9|1998|edad}} en [[Menlo Park]], {{Bandera|Estados Unidos}} [[California]], [[Estados Unidos]]
| fundadores           = [[Larry Page]]<br />[[Serguéi Brin]]
| nombres_anteriores   = Google Inc. (1998–2017)
| sede                 = [[Googleplex]], [[Mountain View]], [[California]] ({{Bandera|Estados Unidos}} [[Estados Unidos]])
| área_de_operación    = Mundial
| personas_clave       = [[John L. Hennessy]] (presidente)<br />[[Sundar Pichai]] (CEO)<br />Philipp Schindler (director de negocios)<br />[[Ruth Porat]] (presidenta y directora de inversiones)<br />Anat Ashkenazi (CFO)<br />Lorraine Twohill (CMO)
| productos            = [[Android]] · [[Buscador de Google]] · [[Fitbit]] · [[Google Gemini]] · [[Google Nest]] · [[Google Pixel]] · [[Google Workspace]] · [[Waze]] · [[YouTube]]
| empleados            = 187,000 (2022)<ref name="SEC2022" />
| matriz               = [[Alphabet Inc.|Alphabet]]
| filiales             = [[Cameyo]] · [[Charleston Road Registry]] · [[Endoxon]] · [[FeedBurner]] · [[ImageAmerica]] · [[Kaltix]] · [[Nest Labs]] · [[reCAPTCHA]] · [[X Development]] · [[YouTube]]
| coordenadas          = {{Coord|37|25|19|N|122|05|04|W|display=inline}}
| sitio_web            = {{URL|https://about.google|about.google}}
}}

'''Google LLC''' (pronunciado {{AFI|/ˈɡuːɡəl/}} {{Audio|En-us-google.ogg|escuchar}}), más conocida como '''Google''', es una empresa de tecnología multinacional con sede en [[California]], [[Estados Unidos]], que se centra en [[inteligencia artificial]], [[publicidad en línea]], tecnología de [[motor de búsqueda|motores de búsqueda]], [[computación en la nube]], [[software]], [[computación cuántica]], [[comercio electrónico]] y [[electrónica de consumo]].<ref name="About" /> Propiedad de [[Alphabet Inc.|Alphabet]], es una de las marcas más valiosas del mundo debido a su dominio del mercado, recopilación de datos y ventajas tecnológicas en el campo de la inteligencia artificial. Es considerada una de las cinco grandes compañías tecnológicas junto con [[Apple Inc.|Apple]], [[Amazon]], [[Microsoft]] y [[Meta Platforms]].<ref /><ref /><ref />`;

export const WIKIDATA_STATEMENTS: WikidataStatement[] = [
  { propertyId: 'P31', propertyLabel: 'instancia de', value: 'empresa tecnológica · filial · sociedad de responsabilidad limitada' },
  { propertyId: 'P112', propertyLabel: 'fundador', value: 'Larry Page · Serguéi Brin' },
  { propertyId: 'P571', propertyLabel: 'fecha de fundación', value: '4 de septiembre de 1998', qualifier: 'Menlo Park, California' },
  { propertyId: 'P159', propertyLabel: 'sede social', value: 'Googleplex, Mountain View, California', qualifier: '37°25′19″N 122°05′04″O' },
  { propertyId: 'P169', propertyLabel: 'director ejecutivo', value: 'Sundar Pichai' },
  { propertyId: 'P749', propertyLabel: 'organización matriz', value: 'Alphabet Inc.' },
  { propertyId: 'P1128', propertyLabel: 'empleados', value: '187 000', qualifier: '2022' },
  { propertyId: 'P856', propertyLabel: 'sitio web oficial', value: 'https://about.google' },
  { propertyId: 'P154', propertyLabel: 'logotipo', value: 'Google 2026 wordmark', qualifier: 'desde el 22 de mayo de 2026' },
];

export const LANGUAGE_EDITIONS: LanguageEdition[] = [
  {
    code: 'es',
    nativeName: 'Español',
    spanishName: 'Español (actual)',
    articleTitle: 'scanerbook GIA',
    subtitle: 'GIA es la IA oficial de Scaner; es el libro de la IA de Scaner.',
    leadIntro:
      'GIA es la IA oficial de Scaner; es el libro de la IA de Scaner. scanerbook GIA integra conocimiento técnico, Librería BIO-ADN-CMH-IA, Nuestras investigaciones, lectura por voz e historial persistente.',
    featured: true,
  },
  {
    code: 'en',
    nativeName: 'English',
    spanishName: 'Inglés',
    articleTitle: 'Google',
    subtitle: 'American multinational technology corporation, subsidiary of Alphabet Inc.',
    leadIntro: 'Google LLC is an American multinational corporation and technology company focusing on online advertising, search engine technology, cloud computing, computer software, quantum computing, e-commerce, consumer electronics, and artificial intelligence.',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    spanishName: 'Francés',
    articleTitle: 'Google',
    subtitle: 'entreprise technologique américaine, filiale d’Alphabet Inc.',
    leadIntro: 'Google LLC est une entreprise américaine de services technologiques fondée en 1998 dans la Silicon Valley, en Californie, par Larry Page et Sergueï Brin, et filiale du conglomérat Alphabet depuis 2015.',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    spanishName: 'Alemán',
    articleTitle: 'Google LLC',
    subtitle: 'US-amerikanisches Technologieunternehmen, Tochterunternehmen von Alphabet Inc.',
    leadIntro: 'Google LLC ist ein US-amerikanisches Technologieunternehmen mit Hauptsitz in Mountain View, Kalifornien, das in den Bereichen künstliche Intelligenz, Online-Werbung, Suchmaschinen, Cloud-Computing und Unterhaltungselektronik tätig ist.',
  },
  {
    code: 'pt',
    nativeName: 'Português',
    spanishName: 'Portugués',
    articleTitle: 'Google',
    subtitle: 'empresa multinacional de tecnologia norte-americana, subsidiária da Alphabet Inc.',
    leadIntro: 'Google LLC é uma empresa multinacional de serviços online e software dos Estados Unidos, fundada em 1998 por Larry Page e Sergey Brin, sendo atualmente a principal subsidiária da Alphabet Inc.',
  },
  {
    code: 'ja',
    nativeName: '日本語',
    spanishName: 'Japonés',
    articleTitle: 'Google',
    subtitle: 'アメリカ合衆国の多国籍テクノロジー企業（Alphabet傘下）',
    leadIntro: 'Google LLC（グーグル）は、検索エンジン、オンライン広告、クラウドコンピューティング、ソフトウェア、人工知能、コンシューマーエレクトロニクスを手がけるアメリカ合衆国の多国籍テクノロジー企業である。',
  },
];

export const SEARCHABLE_ENTRIES: SearchableEntry[] = [
  {
    id: 'ent-historial-google',
    title: 'Historial de Google',
    subtitle: 'Sección separada · Historia, BackRub (1996), PageRank, 1998 y Productos',
    type: 'entity',
    targetSectionId: 'historia',
    summary: 'Archivo enciclopédico separado con la historia de Google (1996 BackRub, PageRank, fundación en 1998), hitos cronológicos, Productos, Googleplex e infraestructura.',
  },
  ...PORTADA_SECTIONS.map((s) => ({
    id: `sec-${s.id}`,
    title: s.title,
    subtitle: 'Sección de portada · scanerbook GIA',
    type: 'section' as const,
    targetSectionId: s.id,
    summary: s.paragraphs[0].slice(0, 140) + '…',
  })),
  ...GOOGLE_HISTORY_SECTIONS.map((s) => ({
    id: `sec-${s.id}`,
    title: s.title,
    subtitle: 'Sección de Historial de Google',
    type: 'section' as const,
    targetSectionId: s.id,
    summary: s.paragraphs[0].slice(0, 140) + '…',
  })),
  {
    id: 'ent-alphabet',
    title: 'Alphabet Inc.',
    subtitle: 'Empresa matriz (GOOG / GOOGL)',
    type: 'entity',
    targetSectionId: 'historia',
    summary: 'Conglomerado multinacional estadounidense creado en 2015 como empresa matriz de Google LLC y diversas filiales tecnológicas.',
  },
  {
    id: 'ent-buscador',
    title: 'Buscador de Google',
    subtitle: 'Motor de búsqueda web',
    type: 'entity',
    targetSectionId: 'productos',
    summary: 'Motor de búsqueda de contenido en internet capaz de procesar más de 1000 millones de peticiones diarias; el sitio web más visitado del mundo.',
  },
  {
    id: 'ent-pichai',
    title: 'Sundar Pichai',
    subtitle: 'Director ejecutivo (CEO)',
    type: 'entity',
    targetSectionId: 'infobox',
    summary: 'Ejecutivo tecnológico indio-estadounidense, director ejecutivo de Google LLC desde 2015 y de su matriz Alphabet Inc. desde 2019.',
  },
  {
    id: 'ent-android',
    title: 'Android',
    subtitle: 'Sistema operativo basado en Linux',
    type: 'entity',
    targetSectionId: 'sistemas-operativos',
    summary: 'Sistema operativo móvil desarrollado por Google, orientado a teléfonos inteligentes, tabletas, televisores, automóviles y gafas de realidad aumentada.',
  },
  {
    id: 'ent-gemini',
    title: 'Google Gemini',
    subtitle: 'Familia de modelos de inteligencia artificial',
    type: 'entity',
    targetSectionId: 'productos',
    summary: 'Sistema multimodal de inteligencia artificial desarrollado por Google DeepMind e integrado en Búsqueda, Workspace, Cloud y dispositivos Pixel.',
  },
  {
    id: 'ent-googleplex',
    title: 'Googleplex',
    subtitle: 'Sede central · Mountain View, California',
    type: 'entity',
    targetSectionId: 'googleplex',
    summary: 'Complejo corporativo en el 1600 Amphitheatre Parkway (37°25′19″N 122°05′04″O), sede central de Google LLC y Alphabet.',
  },
  {
    id: 'ent-larry-sergei',
    title: 'Larry Page y Serguéi Brin',
    subtitle: 'Cofundadores (4 de septiembre de 1998)',
    type: 'entity',
    targetSectionId: 'historia',
    summary: 'Informáticos estadounidenses que desarrollaron el algoritmo PageRank en la Universidad de Stanford y fundaron Google en Menlo Park en 1998.',
  },
  {
    id: 'ent-unicode',
    title: 'Unicode',
    subtitle: 'Estándar internacional de codificación de caracteres',
    type: 'entity',
    targetSectionId: 'productos',
    summary: 'Estándar universal de codificación de texto con más de 144 697 caracteres en la versión 14.0, 159 escrituras y anexos UAX/UTS fundamentales para la web.',
  },
  {
    id: 'ent-hex',
    title: 'Sistema hexadecimal',
    subtitle: 'Sistema de numeración posicional en base 16',
    type: 'entity',
    targetSectionId: 'infraestructura',
    summary: 'Sistema numérico de base 16 utilizado en informática para representar bytes y nibbles binarios (0–9 y A–F), códigos de color y puntos Unicode.',
  },
  {
    id: 'ent-bio-lib',
    title: 'Librería BIO-ADN-CMH-IA',
    subtitle: 'Librería bio-inspirada de criaturas míticas · Fuente UniProtKB',
    type: 'entity',
    targetSectionId: 'libreria-bio-adn-cmh-ia',
    summary: 'Modelos educativos, no organismos reales: Dragón Escupefuego, Kraken Gigante, Unicornio, Ave Fénix y Genoma Humano GRCh38. Base desde la que nacerá Gameta.',
  },
  {
    id: 'ent-modulos-bio',
    title: 'Módulos de la Librería BIO-ADN-CMH-IA',
    subtitle: '5 módulos educativos bio-inspirados y genómicos',
    type: 'entity',
    targetSectionId: 'modulos-bio',
    summary: 'Dragón Escupefuego, Kraken Gigante, Unicornio, Ave Fénix y Genoma Humano GRCh38 con referencias UniProtKB.',
  },
  {
    id: 'ent-investigaciones',
    title: 'Nuestras investigaciones',
    subtitle: 'Fuentes propias del ecosistema Scaner y nacimiento de Gameta',
    type: 'entity',
    targetSectionId: 'nuestras-investigaciones',
    summary: 'Sistemobile, Sistemobile DC, GAMETA, SXcaner, MSN Correo Digital, Mobile Store, Xtudio/Gadrael, Bot Táctico CODM y Librería BIO-ADN-CMH-IA.',
  },
  {
    id: 'ent-referencias',
    title: 'Referencias',
    subtitle: 'Fuentes científicas y bibliográficas de scanerbook GIA',
    type: 'entity',
    targetSectionId: 'referencias',
    summary: 'Referencias verificadas de UniProtKB, Genome Reference Consortium GRCh38, y archivo documental.',
  },
  {
    id: 'ent-taurus-do-brasil',
    title: 'Taurus do Brasil',
    subtitle: 'Milton Motta Pellegrinetti (1925–2009) · Hipnosis teatral y clínica',
    type: 'entity',
    targetSectionId: 'taurus-do-brasil',
    summary: 'Artículo original sobre Milton Motta Pellegrinetti (Taurus do Brasil), su labor en hipnosis teatral y clínica, 35 libros, demostraciones públicas, legado e historia de la hipnosis.',
  },
];
