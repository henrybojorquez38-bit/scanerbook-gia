export interface BioModuleItem {
  id: string;
  name: string;
  code: string;
  category: string;
  uniprotRef: string;
  biomimeticFocus: string;
  aiRole: string;
  summary: string;
  parameters: string[];
}

export interface BioExternalLink {
  id: string;
  label: string;
  description: string;
  url: string;
}

export interface EcosystemResearchSource {
  id: string;
  name: string;
  tag: string;
  description: string;
  targetSlug?: string;
  highlight?: boolean;
}

export const BIO_PRIMARY_NOTICE =
  'Librería bio-inspirada de criaturas míticas para uso como herramienta de IA - modelos educativos, no organismos reales.';

export const BIO_SAFETY_NOTICE =
  'Aviso biomimético/educativo: no síntesis de organismos quiméricos, solo modelos educativos.';

export const BIO_GAMETA_NOTICE =
  'De esta librería bio nacerá Gameta con toda nuestra información, integrando conocimiento bio-inspirado y datos del ecosistema en una arquitectura unificada de IA.';

export const BIO_SOURCE_INFO = {
  name: 'UniProtKB',
  fullName: 'Universal Protein Resource Knowledgebase (UniProtKB)',
  url: 'https://www.uniprot.org/',
  description:
    'Base de conocimiento internacional de secuencias y anotaciones funcionales de proteínas utilizada como referencia científica para el modelado biomimético educativo.',
};

export const BIO_EXTERNAL_LINKS: BioExternalLink[] = [
  {
    id: 'libreria-limpia',
    label: 'Librería limpia',
    description: 'Versión depurada de consulta directa en AI Studio (vista previa).',
    url: 'https://aistudio.google.com/u/0/apps/594e4aef-1573-4d9a-a462-18ca9e102439?showPreview=true',
  },
  {
    id: 'libreria-original',
    label: 'Librería original',
    description: 'Versión completa original con vista previa y panel de asistencia.',
    url: 'https://aistudio.google.com/u/0/apps/c697dd90-2d8d-431a-ba20-c4d1a35d0c83?showPreview=true&showAssistant=true',
  },
];

export const BIO_MODULES: BioModuleItem[] = [
  {
    id: 'dragon-escupefuego',
    name: 'Dragón Escupefuego',
    code: 'BIO-MOD-01',
    category: 'Modelo biomimético térmico y aerodinámico',
    uniprotRef: 'UniProtKB · Referencias educativas de bioluminiscencia, catálisis enzimática y queratinas estructurales',
    biomimeticFocus: 'Disipación térmica, cámaras de reacción dual y aerodinámica de alta sustentación',
    aiRole: 'Simulación educativa de dinámica de fluidos, termorregulación y materiales compuestos bio-inspirados.',
    summary:
      'Módulo conceptual que modela principios físicos de resistencia al calor, estructuras escamosas ligeras y catálisis bioquímica teórica con fines estrictamente educativos en IA.',
    parameters: [
      'Aislamiento térmico multicapa bio-inspirado',
      'Dinámica de vuelo y geometría alar paramétrica',
      'Modelo educativo sin síntesis biológica real',
    ],
  },
  {
    id: 'kraken-gigante',
    name: 'Kraken Gigante',
    code: 'BIO-MOD-02',
    category: 'Modelo biomimético de robótica blanda y redes neurales distribuidas',
    uniprotRef: 'UniProtKB · Referencias educativas de cefalópodos (Architeuthis / Octopus), reflectinas y colágeno marino',
    biomimeticFocus: 'Control motor descentralizado, propulsión a chorro y camuflaje adaptativo',
    aiRole: 'Referente para algoritmos de control multi-brazo, robótica blanda subacuática y procesamiento distribuido.',
    summary:
      'Modelo educativo inspirado en la biomecánica de cefalópodos de aguas profundas para estudiar coordinación distribuida de extremidades flexibles y óptica adaptativa.',
    parameters: [
      'Actuación hidroelástica y agarre suave',
      'Ganglios periféricos como analogía de cómputo distribuido',
      'Modulación cromática bio-inspirada (reflectinas)',
    ],
  },
  {
    id: 'unicornio',
    name: 'Unicornio',
    code: 'BIO-MOD-03',
    category: 'Modelo biomimético de biomineralización y biomecánica equina',
    uniprotRef: 'UniProtKB · Referencias educativas de queratina helicoidal, colágeno tipo I y proteínas de matriz ósea',
    biomimeticFocus: 'Estructuras helicoidales de alta resistencia y locomoción de alta eficiencia energética',
    aiRole: 'Análisis educativo de geometría helicoidal, absorción de impactos y biomateriales fibrosos.',
    summary:
      'Módulo teórico que combina anatomía equina estándar con principios de biomineralización helicoidal para ilustrar diseño estructural y biomecánica en herramientas de IA.',
    parameters: [
      'Microestructura helicoidal de queratina y apatita',
      'Eficiencia cinemática de galope y retorno elástico',
      'Representación puramente simbólica y educativa',
    ],
  },
  {
    id: 'ave-fenix',
    name: 'Ave Fénix',
    code: 'BIO-MOD-04',
    category: 'Modelo biomimético de regeneración celular y resiliencia sistémica',
    uniprotRef: 'UniProtKB · Referencias educativas de proteínas de choque térmico (HSP70/HSP90) y rutas de reparación',
    biomimeticFocus: 'Tolerancia al estrés térmico extremo, autorreparación y ciclos de renovación',
    aiRole: 'Metáfora computacional para sistemas tolerantes a fallos, recuperación automática y protección térmica.',
    summary:
      'Modelo educativo orientado a comprender mecanismos de respuesta al estrés celular (proteínas de choque térmico) aplicados como analogía de resiliencia en software e IA.',
    parameters: [
      'Analogía de proteínas chaperonas HSP ante estrés',
      'Ciclos de reinicio seguro y autorrecuperación sistémica',
      'Diseño bio-inspirado de plumaje reflectante',
    ],
  },
  {
    id: 'genoma-humano-grch38',
    name: 'Genoma Humano GRCh38',
    code: 'BIO-MOD-05',
    category: 'Ensamblaje genómico de referencia estándar (Genome Reference Consortium)',
    uniprotRef: 'UniProtKB / RefSeq · Anotación proteómica de referencia Homo sapiens (GRCh38.p14)',
    biomimeticFocus: 'Estructura cromosómica, ontología génica, lectura bioinformática y anotación proteica',
    aiRole: 'Base educativa de bioinformática para consulta de coordenadas génicas, proteínas y arquitectura del ADN.',
    summary:
      'Módulo de referencia científica basado en el ensamblaje público GRCh38 del Genoma Humano, utilizado como marco comparativo y educativo para lectura de secuencias y anotaciones UniProtKB.',
    parameters: [
      '22 autosomas + cromosomas sexuales X/Y y ADN mitocondrial',
      'Estándar educativo para alineamiento y anotación bioinformática',
      'Integración conceptual con proteoma humano en UniProtKB',
    ],
  },
];

export const RESEARCH_SOURCES: EcosystemResearchSource[] = [
  {
    id: 'sistemobile',
    name: 'Sistemobile',
    tag: 'Ecosistema Móvil',
    description:
      'Plataforma base de arquitectura móvil y servicios conectados del ecosistema Scaner orientada a operatividad multi-dispositivo.',
  },
  {
    id: 'sistemobile-dc',
    name: 'Sistemobile DC',
    tag: 'Centro de Datos',
    description:
      'Núcleo de infraestructura distribuida, sincronización y respaldo de datos para aplicaciones y nodos de cómputo del ecosistema.',
  },
  {
    id: 'gameta',
    name: 'GAMETA',
    tag: 'Proyecto Emergente · Génesis Bio-IA',
    description:
      'Sistema integrador de próxima generación: de la Librería BIO-ADN-CMH-IA nacerá Gameta con toda nuestra información estructurada.',
    highlight: true,
  },
  {
    id: 'sxcaner',
    name: 'SXcaner',
    tag: 'Núcleo Scaner',
    description:
      'Motor de análisis, lectura e indexación inteligente que da origen a scanerbook GIA como libro oficial de la IA de Scaner.',
  },
  {
    id: 'msn-correo-digital',
    name: 'MSN Correo Digital',
    tag: 'Mensajería Digital',
    description:
      'Fuente de comunicación, intercambio documental y trazabilidad de notificaciones digitales dentro de nuestras investigaciones.',
  },
  {
    id: 'mobile-store',
    name: 'Mobile Store',
    tag: 'Distribución',
    description:
      'Catálogo y canal de distribución de utilidades, paquetes móviles y módulos de software del ecosistema.',
  },
  {
    id: 'xtudio-gadrael',
    name: 'Xtudio/Gadrael',
    tag: 'Laboratorio Creativo y Técnico',
    description:
      'Entorno de diseño experimental, prototipado visual, interfaces cibernéticas y arquitectura de sistemas interactivos.',
  },
  {
    id: 'bot-tactico-codm',
    name: 'Bot Táctico CODM',
    tag: 'Investigación Táctica',
    description:
      'Módulo de análisis estratégico, telemetría de partidas y asistencia táctica automatizada desarrollado en el ecosistema.',
  },
  {
    id: 'libreria-bio-adn-cmh-ia',
    name: 'Librería BIO-ADN-CMH-IA',
    tag: 'Semilla de Gameta',
    description:
      'Librería bio-inspirada de criaturas míticas y referencia GRCh38/UniProtKB como herramienta educativa de IA; base directa desde la cual nacerá Gameta con toda nuestra información.',
    targetSlug: 'libreria-bio-adn-cmh-ia',
    highlight: true,
  },
];
