import {
  PORTADA_SECTIONS,
  GOOGLE_HISTORY_SECTIONS,
  INFOBOX_DATA,
  REFERENCES,
  WIKITEXT_SOURCE,
  IMAGES,
  type ArticleSection,
  type ReferenceItem,
} from './googleArticleData';

export interface CompanionInfoboxRow {
  label: string;
  value: string;
}

export interface WikiArticle {
  slug: string;
  title: string;
  subtitle: string;
  hatnotes: string[];
  leadParagraphs: string[];
  sections: ArticleSection[];
  references: ReferenceItem[];
  lastEdited: string;
  infoboxRows?: CompanionInfoboxRow[];
  infoboxImage?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export const LINKABLE_ARTICLE_MAP: Record<string, string> = {
  'scanerbook GIA': 'google',
  'sxcanerbook GIA': 'google',
  'Historial de Google': 'historial-de-google',
  'Google': 'historial-de-google',
  'Google LLC': 'historial-de-google',
  'Librería BIO-ADN-CMH-IA': 'libreria-bio-adn-cmh-ia',
  'Módulos de la Librería BIO-ADN-CMH-IA': 'modulos-bio-adn-cmh-ia',
  'Nuestras investigaciones': 'nuestras-investigaciones',
  'Referencias': 'referencias',
  'Alphabet': 'alphabet',
  'Alphabet Inc.': 'alphabet',
  'Buscador de Google': 'buscador-de-google',
  'Android': 'android',
  'Googleplex': 'googleplex',
  'Google Gemini': 'google-gemini',
  'Sundar Pichai': 'sundar-pichai',
  'Unicode': 'unicode',
  'Sistema hexadecimal': 'sistema-hexadecimal',
  'Taurus do Brasil': 'taurus-do-brasil',
  'Milton Motta Pellegrinetti': 'taurus-do-brasil',
};

export const WIKI_ARTICLES: Record<string, WikiArticle> = {
  google: {
    slug: 'google',
    title: 'scanerbook GIA',
    subtitle: 'GIA es la IA oficial de Scaner; es el libro de la IA de Scaner.',
    hatnotes: [],
    leadParagraphs: [], // Rendered with dedicated exact rich markup in App.tsx
    sections: PORTADA_SECTIONS,
    references: REFERENCES.filter((r) => r.id === 11 || r.id === 2),
    lastEdited: 'Última edición hoy por Scaner GIA',
  },
  'historial-de-google': {
    slug: 'historial-de-google',
    title: 'Historial de Google',
    subtitle: 'Historia (1996 BackRub, PageRank, 1998 fundación), hitos, productos e infraestructura de Google LLC',
    hatnotes: [
      'Sección histórica y técnica separada de la portada principal de scanerbook GIA.',
    ],
    leadParagraphs: [
      'Google LLC (pronunciado /ˈɡuːɡəl/) es una empresa de tecnología multinacional con sede en Mountain View, California, Estados Unidos, enfocada en inteligencia artificial, motores de búsqueda, computación en la nube, software, computación cuántica y electrónica de consumo.',
      'Su origen se remonta a enero de 1996 con el proyecto BackRub y el algoritmo PageRank en la Universidad de Stanford por Larry Page y Serguéi Brin, constituyéndose formalmente el 4 de septiembre de 1998 en Menlo Park y operando desde 2015 como filial principal de Alphabet Inc.',
    ],
    sections: GOOGLE_HISTORY_SECTIONS,
    references: REFERENCES,
    lastEdited: 'Última edición hace 6 días por Componedor',
  },
  alphabet: {
    slug: 'alphabet',
    title: 'Alphabet Inc.',
    subtitle: 'conglomerado multinacional tecnológico estadounidense con sede en Mountain View, California',
    hatnotes: [
      'Para su principal empresa filial, véase Google.',
    ],
    leadParagraphs: [
      'Alphabet Inc. es un conglomerado multinacional estadounidense con sede en Mountain View, California, creado el 2 de octubre de 2015 como empresa matriz de Google y de varias antiguas filiales de la compañía.',
      'La reestructuración corporativa fue anunciada por Larry Page y Serguéi Brin con el objetivo de aportar mayor transparencia financiera y autonomía operativa a los proyectos de investigación a largo plazo —conocidos como «Other Bets»— respecto del negocio principal de búsqueda, publicidad, computación en la nube e inteligencia artificial de Google LLC.',
      'Sus acciones cotizan en el mercado NASDAQ bajo los símbolos bursátiles GOOGL (acciones ordinarias clase A con derecho a voto) y GOOG (acciones clase C sin derecho a voto).',
    ],
    infoboxRows: [
      { label: 'Tipo', value: 'Empresa pública (NASDAQ: GOOGL, GOOG)' },
      { label: 'Industria', value: 'Tecnología · Inteligencia artificial · Biotecnología · Vehículos autónomos' },
      { label: 'Fundación', value: '2 de octubre de 2015' },
      { label: 'Fundadores', value: 'Larry Page y Serguéi Brin' },
      { label: 'Sede central', value: 'Googleplex, Mountain View, California, Estados Unidos' },
      { label: 'Personas clave', value: 'John L. Hennessy (presidente) · Sundar Pichai (CEO) · Ruth Porat (presidenta)' },
      { label: 'Filiales principales', value: 'Google LLC · Waymo · Verily · Wing · Calico · DeepMind' },
    ],
    infoboxImage: IMAGES.googleplex,
    sections: [
      {
        id: 'historia-alphabet',
        title: 'Historia y reestructuración',
        paragraphs: [
          'En agosto de 2015, Google anunció la creación de Alphabet Inc. para separar sus servicios digitales consolidados de iniciativas experimentales como conducción autónoma (Waymo), ciencias de la vida (Verily), entrega con drones (Wing) e investigación de longevidad (Calico).',
          'En diciembre de 2019, Larry Page y Serguéi Brin cedieron el cargo de director ejecutivo de Alphabet a Sundar Pichai, quien ya dirigía Google desde 2015, manteniendo ambos cofundadores el control mayoritario de los votos mediante acciones clase B.',
        ],
      },
      {
        id: 'estructura-corporativa',
        title: 'Estructura y divisiones',
        paragraphs: [
          'Alphabet organiza sus informes financieros en tres grandes bloques: Google Services (que agrupa Búsqueda, YouTube, Android, Chrome, dispositivos Pixel y publicidad), Google Cloud (infraestructura en la nube y Google Workspace) y Other Bets.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Page, Larry',
        title: 'G is for Google — Announcing Alphabet Inc.',
        publication: 'Official Google Blog',
        date: '10 de agosto de 2015',
        url: 'https://blog.google',
      },
      {
        id: 2,
        authors: 'Alphabet Inc.',
        title: 'Investor Relations — Governance & Filings',
        publication: 'abc.xyz',
        date: '2026',
        url: 'https://abc.xyz',
      },
    ],
    lastEdited: 'Última edición hace 3 días por Componedor',
  },
  'buscador-de-google': {
    slug: 'buscador-de-google',
    title: 'Buscador de Google',
    subtitle: 'motor de búsqueda en la web desarrollado por Google LLC',
    hatnotes: [
      'Este artículo trata sobre el motor de búsqueda web. Para la empresa propietaria, véase Google.',
    ],
    leadParagraphs: [
      'El Buscador de Google (en inglés, Google Search) es un motor de búsqueda en la web desarrollado y operado por Google LLC. Es el sitio web más visitado del mundo y el producto principal alrededor del cual se fundó la compañía en 1998.',
      'Su funcionamiento combina rastreadores web automatizados (Googlebot), índices distribuidos a escala global y algoritmos de clasificación basados originalmente en PageRank junto con modelos modernos de aprendizaje profundo y resúmenes generativos impulsados por Google Gemini.',
    ],
    infoboxRows: [
      { label: 'Tipo', value: 'Motor de búsqueda web' },
      { label: 'Desarrollador', value: 'Google LLC' },
      { label: 'Lanzamiento', value: '1997 (prototipo) · 1998 (público)' },
      { label: 'Idiomas', value: 'Más de 150 idiomas' },
      { label: 'Sitio web', value: 'google.com' },
    ],
    sections: [
      {
        id: 'funcionamiento-buscador',
        title: 'Funcionamiento e indexación',
        paragraphs: [
          'El buscador opera en tres fases principales: rastreo de páginas públicas mediante Googlebot, indexación de texto, metadatos y contenido multimedia, y clasificación en milisegundos según relevancia semántica, frescura y calidad de la fuente.',
          'Además de enlaces web tradicionales, presenta resultados enriquecidos a través del Grafo de Conocimiento (Knowledge Graph), mapas, traducciones instantáneas y síntesis asistida por inteligencia artificial.',
        ],
      },
      {
        id: 'impacto-buscador',
        title: 'Cuota de mercado y regulación',
        paragraphs: [
          'Con miles de millones de consultas diarias procesadas en centros de datos de todo el planeta, el Buscador de Google concentra la mayor cuota de búsquedas globales en ordenadores de escritorio y teléfonos inteligentes.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Google Search Central',
        title: 'How Google Search Works',
        publication: 'developers.google.com',
        date: '2025',
        url: 'https://developers.google.com/search',
      },
    ],
    lastEdited: 'Última edición hace 9 días por Componedor',
  },
  android: {
    slug: 'android',
    title: 'Android',
    subtitle: 'sistema operativo móvil basado en el núcleo Linux desarrollado por Google',
    hatnotes: [
      'Para la empresa desarrolladora principal, véase Google.',
    ],
    leadParagraphs: [
      'Android es un sistema operativo móvil basado en una versión modificada del núcleo Linux y otro software de código abierto, diseñado principalmente para dispositivos móviles con pantalla táctil como teléfonos inteligentes y tabletas.',
      'Fue desarrollado inicialmente por Android Inc., empresa respaldada y posteriormente adquirida por Google en 2005, y presentado oficialmente en noviembre de 2007 junto con la creación de la Open Handset Alliance.',
      'Es el sistema operativo móvil más utilizado a nivel mundial y cuenta con variantes especializadas para relojes inteligentes (Wear OS), televisores (Google TV), automóviles (Android Automotive) y computación espacial (Android XR).',
    ],
    infoboxRows: [
      { label: 'Desarrollador', value: 'Google LLC · Open Handset Alliance' },
      { label: 'Familia', value: 'Unix-like (núcleo Linux)' },
      { label: 'Lanzamiento inicial', value: '23 de septiembre de 2008' },
      { label: 'Lenguajes', value: 'Kotlin, Java, C, C++, Rust' },
      { label: 'Licencia', value: 'Apache 2.0 y GPLv2 (AOSP)' },
    ],
    infoboxImage: IMAGES.devices,
    sections: [
      {
        id: 'arquitectura-android',
        title: 'Arquitectura y ecosistema',
        paragraphs: [
          'El proyecto Android Open Source Project (AOSP) proporciona la base abierta del sistema operativo, sobre la cual fabricantes de todo el mundo integran interfaces personalizadas y servicios de Google Mobile Services (Google Play, Maps, Gmail y Gemini).',
        ],
      },
      {
        id: 'versiones-android',
        title: 'Evolución de versiones',
        paragraphs: [
          'Desde la versión 1.5 Cupcake hasta las generaciones recientes, Android ha incorporado soporte nativo para arquitecturas de 64 bits, controles granulares de privacidad, Material You e inteligencia artificial integrada directamente en el dispositivo.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Android Open Source Project',
        title: 'Android Architecture & Platform Overview',
        publication: 'source.android.com',
        date: '2026',
        url: 'https://source.android.com',
      },
    ],
    lastEdited: 'Última edición hace 4 días por Componedor',
  },
  googleplex: {
    slug: 'googleplex',
    title: 'Googleplex',
    subtitle: 'complejo de edificios que alberga la sede central de Google LLC y Alphabet Inc.',
    hatnotes: [
      'Para la empresa tecnológica, véase Google.',
    ],
    leadParagraphs: [
      'Googleplex es el complejo corporativo que funciona como sede central de Google LLC y de su empresa matriz Alphabet Inc. Está ubicado en el 1600 Amphitheatre Parkway, en Mountain View, condado de Santa Clara, California, Estados Unidos.',
      'Su nombre es un acrónimo formado por las palabras Google y complex («complejo»), y al mismo tiempo hace referencia al gúgolplex, el número equivalente a 10 elevado a la potencia de un gúgol.',
    ],
    infoboxRows: [
      { label: 'Ubicación', value: '1600 Amphitheatre Parkway, Mountain View, California' },
      { label: 'Coordenadas', value: `${INFOBOX_DATA.coordenadas} / ${INFOBOX_DATA.coordenadasDec}` },
      { label: 'Inauguración', value: '1997 (como sede de SGI) · 2004 (ocupación por Google)' },
      { label: 'Propietario', value: 'Alphabet Inc. / Google LLC' },
    ],
    infoboxImage: IMAGES.googleplex,
    sections: [
      {
        id: 'arquitectura-googleplex',
        title: 'Diseño y campus adyacentes',
        paragraphs: [
          'El complejo central se caracteriza por edificios de baja altura con amplios ventanales, patios ajardinados, paneles solares y espacios colaborativos. En años recientes, el campus se amplió con las instalaciones vecinas de Charleston East y Bay View, dotadas de cubiertas fotovoltaicas de tipo escama de dragón y sistemas de energía geotérmica.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Google',
        title: 'Bay View and Charleston East Campus Sustainability',
        publication: 'sustainability.google',
        date: '2024',
        url: 'https://sustainability.google',
      },
    ],
    lastEdited: 'Última edición hace 11 días por Componedor',
  },
  'google-gemini': {
    slug: 'google-gemini',
    title: 'Google Gemini',
    subtitle: 'familia de modelos de inteligencia artificial multimodal y asistente desarrollados por Google',
    hatnotes: [
      'Para la empresa matriz desarrolladora, véase Google.',
    ],
    leadParagraphs: [
      'Google Gemini es una familia de modelos de inteligencia artificial multimodal desarrollada por Google DeepMind, presentada originalmente en diciembre de 2023 como sucesora de LaMDA y PaLM 2.',
      'Diseñada de forma nativa para comprender y generar texto, código fuente, imágenes, audio y vídeo de manera conjunta, la arquitectura Gemini impulsa tanto el asistente conversacional homónimo como funciones integradas en el Buscador de Google, Android, Google Workspace y Google Cloud.',
    ],
    infoboxRows: [
      { label: 'Desarrollador', value: 'Google DeepMind · Google LLC' },
      { label: 'Lanzamiento inicial', value: '6 de diciembre de 2023' },
      { label: 'Tipo', value: 'Modelo multimodal de lenguaje y razonamiento' },
      { label: 'Integraciones', value: 'Android · Workspace · Google Cloud · Search' },
    ],
    infoboxImage: IMAGES.dataCenter,
    sections: [
      {
        id: 'capacidades-gemini',
        title: 'Arquitectura y variantes',
        paragraphs: [
          'La familia Gemini se distribuye en diferentes escalas optimizadas para cada entorno de ejecución, desde modelos ligeros capaces de operar localmente en teléfonos Google Pixel sin conexión hasta versiones de frontera ejecutadas sobre clústeres de TPU en centros de datos.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Google DeepMind',
        title: 'Gemini Technical Report',
        publication: 'deepmind.google',
        date: '2025',
        url: 'https://deepmind.google',
      },
    ],
    lastEdited: 'Última edición hace 2 días por Componedor',
  },
  'sundar-pichai': {
    slug: 'sundar-pichai',
    title: 'Sundar Pichai',
    subtitle: 'ingeniero y ejecutivo tecnológico indio-estadounidense, director ejecutivo de Google y Alphabet',
    hatnotes: [
      'Para la empresa que dirige, véase Google.',
    ],
    leadParagraphs: [
      'Pichai Sundararajan, conocido profesionalmente como Sundar Pichai (Madurai, Tamil Nadu, India; 10 de junio de 1972), es un ingeniero informático y ejecutivo estadounidense de origen indio. Desde agosto de 2015 es director ejecutivo (CEO) de Google LLC y desde diciembre de 2019 ocupa también la dirección ejecutiva de su matriz Alphabet Inc.',
      'Ingresó a Google en 2004, donde lideró la gestión de producto e innovación para la barra de herramientas de Google, el navegador Google Chrome, ChromeOS y Google Drive, antes de asumir la dirección general de Android y posteriormente de toda la compañía.',
    ],
    infoboxRows: [
      { label: 'Nombre completo', value: 'Pichai Sundararajan' },
      { label: 'Nacimiento', value: '10 de junio de 1972 · Madurai, India' },
      { label: 'Educación', value: 'IIT Kharagpur · Universidad Stanford · Escuela Wharton' },
      { label: 'Cargo actual', value: 'CEO de Google LLC (2015–) y Alphabet Inc. (2019–)' },
    ],
    sections: [
      {
        id: 'trayectoria-pichai',
        title: 'Trayectoria profesional',
        paragraphs: [
          'Tras formarse en ingeniería metalúrgica en el IIT Kharagpur y realizar estudios de posgrado en Stanford y Wharton, Pichai trabajó en Applied Materials y McKinsey & Company antes de incorporarse a Google. Bajo su dirección, la compañía orientó su estrategia hacia el enfoque «AI-first» y la expansión de Google Cloud y el hardware Pixel.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Alphabet Inc.',
        title: 'Leadership Profile: Sundar Pichai',
        publication: 'abc.xyz',
        date: '2026',
        url: 'https://abc.xyz',
      },
    ],
    lastEdited: 'Última edición hace 5 días por Componedor',
  },
  unicode: {
    slug: 'unicode',
    title: 'Unicode',
    subtitle: 'estándar internacional de codificación de caracteres mantenido por el Consorcio Unicode',
    hatnotes: [
      'Para la notación numérica en base 16 usada en sus puntos de código, véase Sistema hexadecimal.',
    ],
    leadParagraphs: [
      'Unicode es un estándar de codificación de caracteres diseñado para facilitar el tratamiento informático, transmisión y visualización de textos de múltiples lenguajes y disciplinas técnicas, además de textos históricos de lenguas muertas.',
      'Mantenido por el Consorcio Unicode, el estándar constituye la base de todo el software moderno, sistemas operativos, navegadores web y protocolos de internet como HTML, XML, CSS, JSON y URLs, así como de bibliotecas de internacionalización como CLDR e ICU.',
      'Con la publicación de la versión 14.0 (septiembre de 2021), el estándar incorporó 838 nuevos caracteres alcanzando un total de 144 697 caracteres asignados en 159 sistemas de escritura, incluyendo escrituras como Vithkuqi, Tangsa, Toto, Chipriota-minoico y Uigur antiguo, junto con extensiones del Alfabeto Fonético Internacional (AFI) y 37 nuevos emojis.',
    ],
    infoboxRows: [
      { label: 'Organización', value: 'Consorcio Unicode (Unicode, Inc.)' },
      { label: 'Versión destacada', value: 'Unicode 14.0 (144 697 caracteres · 159 escrituras)' },
      { label: 'Codificaciones', value: 'UTF-8 · UTF-16 · UTF-32' },
      { label: 'Estándares clave', value: 'UAX #14 · UAX #29 · UAX #31 · UTS #10 · UTS #39 · UTS #46' },
    ],
    sections: [
      {
        id: 'unicode-14',
        title: 'Novedades y anexos técnicos (UAX y UTS)',
        paragraphs: [
          'Las propiedades y especificaciones de Unicode determinan el comportamiento del texto en ordenadores y teléfonos móviles. Entre los anexos técnicos fundamentales destacan UAX #14 (algoritmo de salto de línea), UAX #29 (segmentación de texto), UAX #31 (sintaxis de identificadores y patrones), UAX #38 (base de datos Unihan) y UAX #45 (ideogramas U-Source).',
          'En el ámbito de la seguridad y ordenación alfabética se emplean UTS #10 (algoritmo de colación Unicode), UTS #39 (mecanismos de seguridad para mitigar suplantación por homóglifos) y UTS #46 (procesamiento compatible de nombres de dominio internacionalizados IDNA).',
        ],
        table: {
          caption: 'Anexos y especificaciones técnicas principales del estándar Unicode',
          headers: ['Identificador', 'Título técnico', 'Función principal'],
          rows: [
            ['UAX #14', 'Unicode Line Breaking Algorithm', 'Reglas de división y salto de línea en editores y navegadores'],
            ['UAX #29', 'Unicode Text Segmentation', 'Límites de grafemas, palabras y oraciones'],
            ['UTS #10', 'Unicode Collation Algorithm', 'Ordenación lingüística coherente de cadenas de texto'],
            ['UTS #39', 'Unicode Security Mechanisms', 'Prevención de engaños visuales (spoofing) entre escrituras'],
            ['UTS #46', 'Unicode IDNA Compatibility', 'Procesamiento compatible de URLs con caracteres no ASCII'],
          ],
        },
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Unicode Consortium',
        title: 'Announcing The Unicode Standard, Version 14.0',
        publication: 'The Unicode Blog',
        date: '14 de septiembre de 2021',
        url: 'https://blog.unicode.org',
      },
    ],
    lastEdited: 'Última edición hace 8 días por Componedor',
  },
  'sistema-hexadecimal': {
    slug: 'sistema-hexadecimal',
    title: 'Sistema hexadecimal',
    subtitle: 'sistema de numeración posicional que tiene como base el número 16',
    hatnotes: [
      'Para la codificación universal de caracteres basada en puntos hexadecimales, véase Unicode.',
    ],
    leadParagraphs: [
      'El sistema hexadecimal (abreviado frecuentemente como hex) es el sistema de numeración posicional de base 16. Sus dieciséis símbolos posibles son los dígitos del 0 al 9 y las letras A, B, C, D, E y F (equivalentes a los valores decimales del 10 al 15).',
      'Su uso actual está estrechamente vinculado a la informática y a los sistemas digitales, ya que un dígito hexadecimal representa exactamente cuatro bits (un nibble) y dos dígitos hexadecimales conforman un byte completo de 8 bits.',
    ],
    infoboxRows: [
      { label: 'Base', value: '16' },
      { label: 'Dígitos', value: '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, B, C, D, E, F' },
      { label: 'Equivalencia binaria', value: '1 dígito hex = 4 bits (1 nibble)' },
      { label: 'Aplicaciones', value: 'Direcciones de memoria · Colores RGB (#RRGGBB) · Puntos Unicode (U+XXXX)' },
    ],
    sections: [
      {
        id: 'tabla-hex',
        title: 'Conversión binaria y aplicaciones',
        paragraphs: [
          'En arquitectura de software y diseño web, los valores hexadecimales permiten expresar configuraciones binarias extensas de forma compacta y legible. Por ejemplo, el código ASCII o UTF-8 de la palabra «Core» se expresa en hexadecimal como 43 6F 72 65, y la paleta cromática de interfaces web utiliza tripletas de bytes como #3366CC o #38BDF8.',
        ],
        table: {
          caption: 'Equivalencia directa entre nibble binario, decimal y hexadecimal',
          headers: ['Binario (4 bits)', 'Decimal', 'Hexadecimal'],
          rows: [
            ['0000', '0', '0'],
            ['0001', '1', '1'],
            ['1010', '10', 'A'],
            ['1111', '15', 'F'],
          ],
        },
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Knuth, Donald E.',
        title: 'The Art of Computer Programming, Volume 2: Seminumerical Algorithms',
        publication: 'Addison-Wesley',
        date: '1997',
        url: 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html',
      },
    ],
    lastEdited: 'Última edición hace 14 días por Componedor',
  },
  'libreria-bio-adn-cmh-ia': {
    slug: 'libreria-bio-adn-cmh-ia',
    title: 'Librería BIO-ADN-CMH-IA',
    subtitle: 'Librería bio-inspirada de criaturas míticas para uso como herramienta de IA - modelos educativos, no organismos reales',
    hatnotes: [
      'Aviso biomimético/educativo: no síntesis de organismos quiméricos, solo modelos educativos. Fuente científica: UniProtKB.',
    ],
    leadParagraphs: [
      'Librería bio-inspirada de criaturas míticas para uso como herramienta de IA - modelos educativos, no organismos reales. Este entorno reúne modelos conceptuales biomiméticos y referencias estándar para análisis educativo asistido por GIA.',
      'Fuente de referencia proteómica: UniProtKB. Aviso biomimético/educativo: no síntesis de organismos quiméricos, solo modelos educativos. De esta librería bio nacerá Gameta con toda nuestra información.',
    ],
    infoboxRows: [
      { label: 'Nombre', value: 'Librería BIO-ADN-CMH-IA' },
      { label: 'Propósito', value: 'Herramienta de IA · Modelos educativos, no organismos reales' },
      { label: 'Fuente científica', value: 'UniProtKB (uniprot.org)' },
      { label: 'Aviso biomimético', value: 'No síntesis de organismos quiméricos, solo modelos educativos' },
      { label: 'Módulos', value: 'Dragón Escupefuego · Kraken Gigante · Unicornio · Ave Fénix · Genoma Humano GRCh38' },
      { label: 'Proyección', value: 'De esta librería bio nacerá Gameta con toda nuestra información' },
    ],
    sections: [
      {
        id: 'modulos-bio',
        title: 'Módulos y referencias UniProtKB',
        paragraphs: [
          'Incluye cinco módulos educativos de estudio biomimético y genómico: Dragón Escupefuego, Kraken Gigante, Unicornio, Ave Fénix y Genoma Humano GRCh38, documentados con referencia educativa a UniProtKB.',
          'Cada módulo funciona exclusivamente como abstracción educativa para modelado computacional, análisis estructural e inspiración biomimética en inteligencia artificial.',
        ],
      },
      {
        id: 'origen-gameta',
        title: 'Nacimiento de Gameta y enlaces de librería',
        paragraphs: [
          'De esta librería bio nacerá Gameta con toda nuestra información, conectando los modelos educativos de la Librería BIO-ADN-CMH-IA con las fuentes del ecosistema Scaner.',
          'Puedes acceder directamente a las ediciones externas enlazadas: Librería limpia y Librería original.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'The UniProt Consortium',
        title: 'UniProt: the Universal Protein Knowledgebase in 2026',
        publication: 'UniProtKB',
        date: '2026',
        url: 'https://www.uniprot.org/',
      },
      {
        id: 2,
        authors: 'Genome Reference Consortium',
        title: 'Human Genome Assembly GRCh38',
        publication: 'NCBI / GRC',
        date: '2025',
        url: 'https://www.ncbi.nlm.nih.gov/datasets/genome/GCF_000001405.40/',
      },
    ],
    lastEdited: 'Última edición hoy por Scaner GIA',
  },
  'nuestras-investigaciones': {
    slug: 'nuestras-investigaciones',
    title: 'Nuestras investigaciones',
    subtitle: 'Fuentes propias del ecosistema Scaner y génesis de Gameta',
    hatnotes: [
      'De la Librería BIO-ADN-CMH-IA nacerá Gameta con toda nuestra información.',
    ],
    leadParagraphs: [
      'La sección Nuestras investigaciones centraliza las fuentes propias del ecosistema: Sistemobile, Sistemobile DC, GAMETA, SXcaner, MSN Correo Digital, Mobile Store, Xtudio/Gadrael, Bot Táctico CODM y Librería BIO-ADN-CMH-IA.',
      'De la Librería BIO-ADN-CMH-IA nacerá Gameta con toda nuestra información, unificando investigación técnica, documentación digital y herramientas del ecosistema Scaner.',
    ],
    infoboxRows: [
      { label: 'Ecosistema', value: 'scanerbook GIA · Scaner' },
      { label: 'Fuentes activas', value: '9 plataformas y líneas de investigación propias' },
      { label: 'Núcleo bio-IA', value: 'Librería BIO-ADN-CMH-IA' },
      { label: 'Proyección', value: 'De esta librería bio nacerá Gameta con toda nuestra información' },
    ],
    sections: [
      {
        id: 'ecosistema-fuentes',
        title: 'Fuentes propias del ecosistema',
        paragraphs: [
          'El catálogo de investigación abarca Sistemobile, Sistemobile DC, GAMETA, SXcaner, MSN Correo Digital, Mobile Store, Xtudio/Gadrael, Bot Táctico CODM y Librería BIO-ADN-CMH-IA.',
          'Cada fuente aporta conocimiento especializado: infraestructura móvil, centros de datos, mensajería digital, distribución de software, diseño experimental y análisis táctico.',
        ],
      },
      {
        id: 'gameta-proyeccion',
        title: 'Gameta y Librería BIO-ADN-CMH-IA',
        paragraphs: [
          'De esta librería bio nacerá Gameta con toda nuestra información, convirtiendo a la Librería BIO-ADN-CMH-IA en el cimiento estructurado para la siguiente etapa de nuestras investigaciones.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Ecosistema Scaner',
        title: 'Documentación de fuentes propias: Sistemobile, SXcaner, GAMETA y BIO-ADN-CMH-IA',
        publication: 'scanerbook GIA',
        date: '2026',
        url: 'https://www.uniprot.org/',
      },
    ],
    lastEdited: 'Última edición hoy por Scaner GIA',
  },
  'modulos-bio-adn-cmh-ia': {
    slug: 'modulos-bio-adn-cmh-ia',
    title: 'Módulos de la Librería BIO-ADN-CMH-IA',
    subtitle: 'Catálogo interactivo de los 5 módulos bio-inspirados educativos · Fuente UniProtKB',
    hatnotes: [
      'Librería bio-inspirada de criaturas míticas para uso como herramienta de IA - modelos educativos, no organismos reales.',
    ],
    leadParagraphs: [
      'Esta área agrupa de forma directa los cinco módulos educativos de la Librería BIO-ADN-CMH-IA: Dragón Escupefuego, Kraken Gigante, Unicornio, Ave Fénix y Genoma Humano GRCh38.',
      'Aviso biomimético/educativo: no síntesis de organismos quiméricos, solo modelos educativos respaldados por la fuente UniProtKB.',
    ],
    infoboxRows: [
      { label: 'Módulos activos', value: '5 modelos educativos' },
      { label: 'Fuente científica', value: 'UniProtKB · GRCh38' },
      { label: 'Aviso', value: 'No síntesis de organismos quiméricos, solo modelos educativos' },
    ],
    sections: [],
    references: [
      {
        id: 1,
        authors: 'The UniProt Consortium',
        title: 'UniProt: the Universal Protein Knowledgebase in 2026',
        publication: 'UniProtKB',
        date: '2026',
        url: 'https://www.uniprot.org/',
      },
    ],
    lastEdited: 'Última edición hoy por Scaner GIA',
  },
  referencias: {
    slug: 'referencias',
    title: 'Referencias',
    subtitle: 'Fuentes científicas, referencias UniProtKB, GRCh38 y archivo documental de scanerbook GIA',
    hatnotes: [
      'Repositorio ordenado de referencias externas y bibliográficas de la plataforma.',
    ],
    leadParagraphs: [
      'Consulta en esta sección las referencias científicas y documentales verificadas que respaldan los módulos educativos de la Librería BIO-ADN-CMH-IA, el ensamblaje Genoma Humano GRCh38 y las fuentes del archivo técnico.',
    ],
    infoboxRows: [
      { label: 'Base proteómica', value: 'UniProtKB (uniprot.org)' },
      { label: 'Referencia genómica', value: 'Genome Reference Consortium GRCh38' },
      { label: 'Total de fuentes', value: `${REFERENCES.length} referencias verificadas` },
    ],
    sections: [],
    references: REFERENCES,
    lastEdited: 'Última edición hoy por Scaner GIA',
  },
  'taurus-do-brasil': {
    slug: 'taurus-do-brasil',
    title: 'Taurus do Brasil',
    subtitle: 'Milton Motta Pellegrinetti (1925–2009) · Hipnosis teatral, hipnosis clínica, 35 libros y legado en América Latina',
    hatnotes: [
      'Artículo monográfico original de scanerbook GIA. Para regresar a la portada principal, utiliza el botón Atrás o selecciona scanerbook GIA.',
    ],
    leadParagraphs: [
      'Taurus do Brasil fue el nombre artístico de Milton Motta Pellegrinetti (1925–2009), una figura emblemática de la hipnosis en América Latina cuya carrera superó las seis décadas de actividad continua entre escenarios, auditorios, medios de comunicación y consulta.',
      'Reconocido tanto por sus multitudinarias demostraciones públicas como por su enfoque clínico y divulgativo, publicó 35 libros dedicados al estudio de la mente, los traumas emocionales y la sugestión humana, dejando una huella profunda que continúa vigente en nuevas generaciones.',
    ],
    infoboxRows: [
      { label: 'Nombre real', value: 'Milton Motta Pellegrinetti' },
      { label: 'Nombre artístico', value: 'Taurus do Brasil' },
      { label: 'Periodo vital', value: '1925 (Brasil) – 2009 (Tijuana, México)' },
      { label: 'Trayectoria', value: 'Más de 60 años en escenarios y práctica clínica' },
      { label: 'Ámbitos', value: 'Hipnosis teatral · Hipnosis clínica · Divulgación' },
      { label: 'Obra escrita', value: '35 libros publicados sobre hipnosis y comportamiento humano' },
      { label: 'Regiones clave', value: 'Brasil · Argentina · Chile · México' },
      { label: 'Legado familiar', value: 'John Milton (continuador de su escuela hipnótica)' },
    ],
    sections: [
      {
        id: 'quien-fue-taurus-do-brasil',
        title: 'Quién fue Taurus do Brasil: Milton Motta Pellegrinetti (1925-2009)',
        paragraphs: [
          'Nacido en Brasil en 1925 bajo el nombre de Milton Motta Pellegrinetti, construyó desde muy joven una identidad profesional que cruzaría fronteras con el seudónimo escénico de Taurus do Brasil. Su interés temprano por los procesos de atención focalizada y sugestión lo llevó a formarse y recorrer buena parte del continente americano.',
          'A lo largo de su vida radicó y trabajó intensamente en distintos países hispanoamericanos —con temporadas memorables en Argentina, Chile y México, país donde pasó sus últimos años hasta su fallecimiento en Tijuana en febrero de 2009—. Su perfil combinó la presencia escénica de un gran comunicador con una vocación constante por explicar que la hipnosis responde a mecanismos psicológicos naturales y no a fuerzas sobrenaturales.',
        ],
        timeline: [
          { year: '1925', event: 'Nacimiento de Milton Motta Pellegrinetti en Brasil.' },
          { year: '1940s–1960s', event: 'Consolidación artística como Taurus do Brasil en teatros de Sudamérica.' },
          { year: '1970s–1990s', event: 'Expansión de sus presentaciones masivas, consulta clínica y publicación de 35 libros en América Latina y México.' },
          { year: '2009', event: 'Fallecimiento en Tijuana, Baja California, México, tras más de sesenta años de actividad.' },
        ],
      },
      {
        id: 'hipnosis-teatral-y-clinica',
        title: 'Su trabajo en hipnosis teatral y en hipnosis clínica',
        paragraphs: [
          'Uno de los rasgos más distintivos de Milton Motta Pellegrinetti fue su tránsito fluido entre dos facetas que suelen tratarse por separado: la hipnosis teatral y la hipnosis clínica. En el escenario, utilizaba el ritmo dramático, el humor y la dinámica grupal para demostrar cómo la imaginación dirigida puede modificar percepciones, posturas y respuestas automáticas frente a cientos de espectadores.',
          'Paralelamente, en el ámbito clínico y terapéutico orientó sus conocimientos hacia el acompañamiento de personas con bloqueos emocionales, estrés, hábitos arraigados y secuelas de experiencias traumáticas. En su visión práctica, la demostración escénica servía como puerta de entrada para despertar la curiosidad del público, mientras que la aplicación clínica demostraba la utilidad concreta del estado hipnótico como herramienta de bienestar y autoconocimiento.',
        ],
      },
      {
        id: 'trayectoria-editorial-35-libros',
        title: 'Sus 35 libros y su trayectoria como autor y divulgador',
        paragraphs: [
          'Además de su labor presencial, Taurus do Brasil desarrolló una extensa carrera como escritor y divulgador, reuniendo alrededor de 35 libros publicados sobre teoría hipnótica, sugestión, superación de traumas y desarrollo personal. Entre sus títulos recordados figura «Traumas: Flagelo de la Humanidad», obra representativa de su interés por acercar conceptos psicológicos complejos a lectores no especializados.',
          'Gran parte de sus ediciones circularon durante décadas en ferias, librerías latinoamericanas y ventas posteriores a sus conferencias, convirtiéndose con el tiempo en piezas muy buscadas por coleccionistas e investigadores de la historia de la hipnosis en español y portugués. Su estilo directo buscaba desmitificar prejuicios históricos y ofrecer explicaciones comprensibles sobre la relación entre mente consciente, memoria emocional y sugestión.',
        ],
      },
      {
        id: 'demostraciones-publicas',
        title: 'Sus demostraciones públicas de hipnosis',
        paragraphs: [
          'Las demostraciones públicas de Taurus do Brasil destacaron por su escala multitudinaria en una época anterior a las redes sociales digitales. Llenó teatros principales, gimnasios, estadios y foros televisivos en países como Chile, Argentina, Brasil y México, convocando a miles de asistentes atraídos por sus inducciones colectivas en vivo.',
          'Durante estas sesiones invitaba a voluntarios del público a subir al escenario tras breves ejercicios previos de susceptibilidad y relajación. Mediante comandos verbales precisos, pausas medidas y una conducción cuidadosa del entorno, mostraba fenómenos clásicos de catalepsia, amnesia temporal lúdica y respuestas sensoriales sugeridas, manteniendo siempre el enfoque de espectáculo familiar y demostración de las capacidades de concentración humana.',
        ],
      },
      {
        id: 'legado-e-influencia',
        title: 'Su legado e influencia',
        paragraphs: [
          'El legado de Milton Motta Pellegrinetti trasciende las anécdotas de sus giras por América Latina: contribuyó de manera decisiva a normalizar el debate público sobre la hipnosis en el mundo hispanohablante y a diferenciarla de la superstición o el esoterismo. Muchos conferencistas, psicólogos interesados en técnicas sugestivas e hipnotizadores contemporáneos de la región reconocen en su trayectoria un punto de referencia.',
          'En el plano familiar y profesional, su escuela continuó directamente a través de su hijo John Milton, conocido popularmente como «El Caballero de la Hipnosis», quien retomó la tradición escénica y la adaptó a formatos contemporáneos de hipnosis sincrónica, terapia de apoyo y trabajo con deportistas y audiencias masivas en México y el extranjero.',
        ],
      },
      {
        id: 'historia-breve-de-la-hipnosis',
        title: 'Breve historia de la hipnosis en contexto',
        paragraphs: [
          'Para comprender la relevancia de Taurus do Brasil conviene situarlo dentro de la evolución histórica de la hipnosis. Sus antecedentes modernos suelen ubicarse en el siglo XVIII con Franz Anton Mesmer y su teoría del «magnetismo animal», que aunque fue descartada científicamente como fluido físico, dejó al descubierto el enorme poder de la sugestión interpersonal. Más tarde, en el siglo XIX, el médico escocés James Braid acuñó el término «hipnosis» al vincular estos estados con la fijación de la atención y procesos fisiológicos.',
          'Hacia finales del siglo XIX y durante el siglo XX, el estudio sistemático dio un salto desde las escuelas francesas de Jean-Martin Charcot e Hippolyte Bernheim hasta la renovación clínica impulsada por figuras como Milton H. Erickson, consolidando su reconocimiento en ámbitos médicos y psicológicos. En ese mapa histórico, la etapa de Taurus do Brasil representa el puente latinoamericano del siglo XX: heredero de la espectacularidad clara del hipnotismo de teatro clásico y, al mismo tiempo, promotor de su vertiente clínica, educativa y editorial.',
        ],
      },
    ],
    references: [
      {
        id: 1,
        authors: 'Wikidata',
        title: 'Registro biográfico de Taurus do Brasil (Milton Motta Peligrinetti)',
        publication: 'wikidata.org',
        date: 'Consulta documental',
        url: 'https://www.wikidata.org/w/index.php?search=Taurus+do+Brasil',
      },
      {
        id: 2,
        authors: 'Wikipedia en español',
        title: 'Historia y fundamentos de la hipnosis',
        publication: 'es.wikipedia.org',
        date: 'Referencia general',
        url: 'https://es.wikipedia.org/wiki/Hipnosis',
      },
      {
        id: 3,
        authors: 'Periódico Noroeste',
        title: 'Archivo periodístico sobre la trayectoria de Taurus do Brasil y su legado familiar',
        publication: 'noroeste.com.mx',
        date: 'Archivo de prensa',
        url: 'https://www.noroeste.com.mx/',
      },
      {
        id: 4,
        authors: 'Diario El Día',
        title: 'Cobertura sobre la escuela de hipnosis y su continuidad en escenarios',
        publication: 'eldia.com',
        date: 'Archivo de prensa',
        url: 'https://www.eldia.com/',
      },
      {
        id: 5,
        authors: 'American Psychological Association · Division 30',
        title: 'Society of Psychological Hypnosis (Marco clínico y científico de la hipnosis)',
        publication: 'apa.org',
        date: 'Referencia institucional',
        url: 'https://www.apa.org/divisions/div30/',
      },
    ],
    lastEdited: 'Última edición hoy por Scaner GIA',
  },
};
