/**
 * Banco de preguntas, formatos oficiales de la clase (Buyer 10 casillas,
 * Customer Journey 5x6 con marcas $ en etapas de dinero) y cartas de estrategia
 * con las reglas reales de la maestra.
 */

export const QUESTION_CATEGORIES = [
  {
    id: 'demograficos',
    label: 'Demográficos y perfil',
    source: 'HubSpot',
    description: 'Edad, ocupación, estudios, ciudad, familia y situación general.',
    keywords: [
      'edad',
      'años',
      'dedicas',
      'trabajo',
      'trabajas',
      'estudiaste',
      'estudios',
      'vives',
      'ciudad',
      'familia',
      'hijo',
      'hijos',
      'ocupación',
      'quién eres',
      'perfil',
      'profesión',
    ],
  },
  {
    id: 'diaADia',
    label: 'Día a día y rutina',
    source: 'Mailchimp',
    description: 'Cómo transcurre su semana, tiempos libres, pasiones y rituales.',
    keywords: [
      'día',
      'rutina',
      'semana',
      'fin de semana',
      'domingo',
      'sábado',
      'tiempo libre',
      'haces',
      'gustos',
      'intereses',
      'pasatiempo',
      'estadio',
      'partido',
      'ejercicio',
      'comida',
    ],
  },
  {
    id: 'metas',
    label: 'Metas y objetivos',
    source: 'HubSpot',
    description: 'Qué busca lograr a corto y mediano plazo en su vida o con el producto.',
    keywords: [
      'meta',
      'metas',
      'objetivo',
      'objetivos',
      'lograr',
      'quieres',
      'aspiras',
      'buscas',
      'futuro',
      'sueño',
      'motiva',
      'motivación',
      'éxito',
    ],
  },
  {
    id: 'retos',
    label: 'Retos y dolores',
    source: 'IMPACT',
    description: 'Qué le quita tiempo, le frustra o le cuesta trabajo resolver hoy.',
    keywords: [
      'reto',
      'retos',
      'problema',
      'problemas',
      'frustra',
      'frustración',
      'difícil',
      'cuesta',
      'molesta',
      'dolor',
      'batallas',
      'complica',
      'necesidad',
      'necesitas',
    ],
  },
  {
    id: 'miedos',
    label: 'Miedos y frenos',
    source: 'IMPACT',
    description: 'Preocupaciones personales y temores al comprar o usar apps digitales.',
    keywords: [
      'miedo',
      'miedos',
      'temor',
      'preocupa',
      'preocupación',
      'asusta',
      'riesgo',
      'hackeo',
      'hackear',
      'hackeen',
      'hackeada',
      'fraude',
      'estafa',
      'seguridad',
      'desconfianza',
      'desconfías',
      'frena',
    ],
  },
  {
    id: 'habitosCompra',
    label: 'Hábitos de consumo',
    source: 'Mailchimp',
    description: 'Cuánto gasta, cómo paga, dónde compra, si busca puntos o promociones.',
    keywords: [
      'compra',
      'compras',
      'gastas',
      'gasto',
      'presupuesto',
      'dinero',
      'pagas',
      'pago',
      'tarjeta',
      'efectivo',
      'puntos',
      'cupón',
      'cupones',
      'ofertas',
      'promociones',
      'descuento',
      'frecuencia',
      'suscripción',
      'entrega',
    ],
  },
  {
    id: 'procesoDecision',
    label: 'Proceso de decisión',
    source: 'HubSpot',
    description: 'Pasos concretos que sigue antes de confiar y pagar por algo.',
    keywords: [
      'decides',
      'decisión',
      'proceso',
      'comparas',
      'investigas',
      'reseñas',
      'opiniones',
      'pasos',
      'antes de comprar',
      'convence',
      'confiar',
      'confianza',
      'prueba gratis',
      'demo',
      'criterio',
    ],
  },
  {
    id: 'medios',
    label: 'Medios y canales',
    source: 'Mailchimp',
    description: 'Qué redes, apps, buscadores, correos o comunidades consulta.',
    keywords: [
      'redes',
      'canal',
      'canales',
      'medios',
      'instagram',
      'facebook',
      'tiktok',
      'youtube',
      'google',
      'whatsapp',
      'correo',
      'email',
      'celular',
      'noticias',
      'informas',
      'donde ves',
      'dónde ves',
    ],
  },
  {
    id: 'marcas',
    label: 'Marcas y referentes',
    source: 'IMPACT',
    description: 'En qué marcas confía ya, por qué se queda con ellas y qué rechaza.',
    keywords: [
      'marca',
      'marcas',
      'tienda',
      'tiendas',
      'fiel',
      'lealtad',
      'cambias',
      'preferidas',
      'favorita',
      'cosméticos',
      'bbva',
      'sams',
      'vans',
      'referente',
    ],
  },
  {
    id: 'objeciones',
    label: 'Objeciones al producto',
    source: 'IMPACT',
    description: 'Barreras específicas hacia el producto y qué tendría que ver para probarlo.',
    keywords: [
      'producto',
      'apostar',
      'apuestas',
      'sportstech',
      'objeción',
      'objeciones',
      'impediría',
      'detiene',
      'probarías',
      'animarías',
      'límite',
      'precio',
      'pagarías',
      'condición',
      'frenaría',
    ],
  },
];

export const BUYER_FIELDS = [
  {
    id: 'perfil',
    label: 'Perfil',
    block: 'Bloque A · Quién es',
    category: 'demograficos',
    hint: 'Quién es en una línea: rol + tipo de consumidor + pasión principal.',
  },
  {
    id: 'demograficos',
    label: 'Datos demográficos',
    block: 'Bloque A · Quién es',
    category: 'demograficos',
    hint: 'Edad, ciudad, ocupación, estudios, con quién vive y gasto mensual aproximado.',
  },
  {
    id: 'caracteristicas',
    label: 'Características personales',
    block: 'Bloque A · Quién es',
    category: 'diaADia',
    hint: 'Forma de ser (adjetivos reales), intereses, gustos y lo que no le gusta.',
  },
  {
    id: 'habitosCompra',
    label: 'Hábitos de consumo',
    block: 'Bloque B · Cómo compra',
    category: 'habitosCompra',
    hint: 'Qué compra, dónde, cómo paga (TDC, débito, NFC, apps) y si busca puntos o promos.',
  },
  {
    id: 'procesoDecision',
    label: 'Proceso de compra',
    block: 'Bloque B · Cómo compra',
    category: 'procesoDecision',
    hint: 'Pasos reales antes de pagar: necesidad -> investiga -> valida seguridad -> compara -> compra.',
  },
  {
    id: 'marcas',
    label: 'Marcas preferidas',
    block: 'Bloque B · Cómo compra',
    category: 'marcas',
    hint: 'Marcas reales en las que ya confía y por qué se queda con ellas.',
  },
  {
    id: 'retos',
    label: 'Retos y necesidades',
    block: 'Bloque C · Qué siente',
    category: 'retos',
    hint: 'Qué necesita resolver sin perder tiempo, dinero ni tranquilidad.',
  },
  {
    id: 'miedos',
    label: 'Frustraciones y miedos',
    block: 'Bloque C · Qué siente',
    category: 'miedos',
    hint: 'Divide entre miedos personales y miedos al comprar en digital (ej. hackeo, marcas nuevas).',
  },
  {
    id: 'metas',
    label: 'Objetivos',
    block: 'Bloque C · Qué siente',
    category: 'metas',
    hint: 'Metas de vida y de corto plazo que guían sus decisiones.',
  },
  {
    id: 'objeciones',
    label: 'Objeciones y cómo le ayuda el producto',
    block: 'Cierre estratégico',
    category: 'objeciones',
    hint: 'Qué le frena del producto y qué funcionalidad concreta resuelve esa barrera.',
  },
];

export const JOURNEY_STAGES = [
  {
    id: 'reconocimiento',
    label: 'Reconocimiento',
    shortLabel: 'REC',
    moneyStage: false,
    funnelStage: 'tofu',
    subtitle: 'Descubre la marca (NO es reconocer necesidad)',
    colorToken: '--bq-stage-reconocimiento',
    colorVar: 'var(--bq-stage-reconocimiento)',
  },
  {
    id: 'consideracion',
    label: 'Consideración',
    shortLabel: 'CON',
    moneyStage: false,
    funnelStage: 'mofu',
    subtitle: 'Gana confianza y deja sus datos (Lead)',
    colorToken: '--bq-stage-consideracion',
    colorVar: 'var(--bq-stage-consideracion)',
  },
  {
    id: 'decision',
    label: 'Decisión ($)',
    shortLabel: 'DEC $',
    moneyStage: true,
    funnelStage: 'bofu',
    subtitle: 'Dinero en juego: prueba y paga ($)',
    colorToken: '--bq-stage-decision',
    colorVar: 'var(--bq-stage-decision)',
  },
  {
    id: 'retencion',
    label: 'Retención ($)',
    shortLabel: 'RET $',
    moneyStage: true,
    funnelStage: 'bofu',
    subtitle: '¿Estoy recuperando lo que pagué? ($)',
    colorToken: '--bq-stage-retencion',
    colorVar: 'var(--bq-stage-retencion)',
  },
  {
    id: 'fidelizacion',
    label: 'Fidelización ($)',
    shortLabel: 'FID $',
    moneyStage: true,
    funnelStage: 'bofu',
    subtitle: 'Recompra y recomienda a otros ($)',
    colorToken: '--bq-stage-fidelizacion',
    colorVar: 'var(--bq-stage-fidelizacion)',
  },
];

export const JOURNEY_ROWS = [
  {
    id: 'pensamiento',
    label: 'Pensamientos del cliente',
    shortLabel: 'Piensa',
    side: 'cliente',
    isStrategyRow: false,
    placeholder: 'Frase entre comillas en primera persona con su forma real de hablar...',
  },
  {
    id: 'accionesCliente',
    label: 'Acciones del cliente',
    shortLabel: 'Hace',
    side: 'cliente',
    isStrategyRow: false,
    placeholder: 'Verbos concretos: ve anuncio, busca en Google, deja correo, paga, recomienda...',
  },
  {
    id: 'puntoContacto',
    label: 'Medios con los que interactúa',
    shortLabel: 'Dónde',
    side: 'cliente',
    isStrategyRow: false,
    placeholder: 'Canales exactos: Instagram Reels, Google Search, landing, app, correo, WhatsApp...',
  },
  {
    id: 'diferenciador',
    label: 'En qué nos destacamos',
    shortLabel: 'Destaco',
    side: 'empresa',
    isStrategyRow: false,
    placeholder: 'Ventaja propia para ESTA persona (evita "contenido educativo y SEO" genérico)...',
  },
  {
    id: 'accion',
    label: 'Qué podemos hacer',
    shortLabel: 'Hago',
    side: 'empresa',
    isStrategyRow: false,
    placeholder: 'Acción concreta en ese medio: video de 15 s, guía descargable, alerta...',
  },
  {
    id: 'estrategia',
    label: 'Estrategia a usar',
    shortLabel: 'Estrategia',
    side: 'empresa',
    isStrategyRow: true,
    placeholder: 'Selecciona cartas: Branding, Prospecting, SEM, Leads, Performance, Retargeting...',
  },
];

export const STRATEGY_CARDS = [
  {
    id: 'branding',
    name: 'Branding',
    shortDesc: 'Construir imagen, reconocimiento y recuerdo claro de la marca.',
    bestStages: ['reconocimiento', 'consideracion'],
    funnelStages: ['tofu', 'mofu'],
    teacherRule:
      'Clave en Reconocimiento y Consideración: ayuda a que descubran la marca y confíen en su reputación.',
  },
  {
    id: 'prospecting',
    name: 'Prospecting',
    shortDesc: 'Anuncios pagados a público frío que todavía no conoce la marca, segmentado por intereses.',
    bestStages: ['reconocimiento'],
    funnelStages: ['tofu'],
    teacherRule:
      'Reconocimiento NO es "reconocer necesidad" (RN): es impacto en frío con Prospecting para que descubra tu marca.',
  },
  {
    id: 'sem',
    name: 'SEM',
    shortDesc: 'Anuncios pagados en buscadores (Google Ads) cuando la persona busca activamente.',
    bestStages: ['reconocimiento', 'consideracion'],
    funnelStages: ['tofu', 'mofu'],
    teacherRule:
      'La maestra pidió agregar SEM en Reconocimiento y Consideración para captar búsquedas con intención.',
  },
  {
    id: 'leads',
    name: 'Leads (Landing page)',
    shortDesc: 'Captar datos de contacto (correo o WhatsApp) en una landing de un solo objetivo a cambio de valor.',
    bestStages: ['consideracion'],
    funnelStages: ['mofu'],
    teacherRule:
      'En Consideración el objetivo es ganar confianza y convertir tráfico en contactos (Leads) para calentarlos.',
  },
  {
    id: 'performance',
    name: 'Performance',
    shortDesc: 'Publicidad medida y optimizada directamente por resultados de pago y conversiones ($).',
    bestStages: ['decision'],
    funnelStages: ['bofu'],
    teacherRule:
      'Desde Decisión ya hay dinero en juego ($): se cierra la venta con Performance y Retargeting.',
  },
  {
    id: 'retargeting',
    name: 'Retargeting',
    shortDesc: 'Volver a mostrar anuncios a quien ya visitó o dejó datos pero aún no ha pagado o renovado.',
    bestStages: ['decision', 'retencion', 'fidelizacion'],
    funnelStages: ['bofu'],
    teacherRule:
      'No confundir con Prospecting: Retargeting impacta público caliente que ya interactuó contigo.',
  },
  {
    id: 'remarketing',
    name: 'Remarketing',
    shortDesc: 'Recontactar a clientes actuales (sobre todo por correo o WhatsApp) para renovar o recomprar.',
    bestStages: ['retencion'],
    funnelStages: ['bofu'],
    teacherRule:
      'Diferencia clave de examen: Retargeting son anuncios a quien no compró; Remarketing recontacta clientes por correo/mensajería para retener.',
  },
  {
    id: 'brandformance',
    name: 'Brandformance',
    shortDesc: 'Combinación de Branding + Performance: construye afinidad de marca y genera conversión a la vez.',
    bestStages: ['retencion', 'fidelizacion'],
    funnelStages: ['bofu'],
    teacherRule:
      'Ideal en Retención ($) y Fidelización ($) para reforzar la relación y mantener activo el pago.',
  },
  {
    id: 'referidos',
    name: 'Referidos',
    shortDesc: 'Programa que premia al cliente satisfecho por invitar a familiares, amigos o colegas.',
    bestStages: ['fidelizacion'],
    funnelStages: ['bofu'],
    teacherRule:
      'Corona la etapa de Fidelización ($): convierte la confianza en recomendación (ej. Gabriela invitando a su hijo de 21 años).',
  },
  {
    id: 'contenido-organico',
    name: 'Contenido Orgánico',
    shortDesc: 'Contenido útil o cultural que educa y acompaña al usuario sin venta agresiva.',
    bestStages: ['reconocimiento', 'consideracion'],
    funnelStages: ['tofu', 'mofu'],
    teacherRule:
      'Regla de oro de la maestra: nunca lo pongas solo ni genérico ("marketing educativo"); acompáñalo siempre de Branding, Prospecting o SEM.',
  },
];

const SUGGESTION_TEMPLATES = {
  demograficos: {
    excelente: {
      text: 'Cuéntame un poco sobre tu contexto actual: a qué te dedicas, con quién vives y cómo organizas tu semana.',
      why: 'Abierta y neutral: invita a revelar ocupación, familia y estilo de vida en sus propias palabras.',
    },
    regular: {
      text: '¿Cuántos años tienes y en qué trabajas?',
      why: 'Directa pero muy acotada: obtiene datos duros sin abrir conversación sobre su entorno.',
    },
    mala: {
      text: '¿Verdad que eres profesionista de clase media-alta con poco tiempo?',
      why: 'Cerrada e inductiva: asume la respuesta y limita lo que el entrevistado te contaría.',
    },
  },
  diaADia: {
    excelente: {
      text: '¿Cómo es un día normal entre semana para ti y qué haces para desconectar el fin de semana?',
      why: 'Abierta y concreta: revela rituales, momentos de consumo y personas clave en su vida.',
    },
    regular: {
      text: '¿Qué te gusta hacer los fines de semana?',
      why: 'Útil pero parcial: deja fuera la presión y el ritmo de su jornada laboral.',
    },
    mala: {
      text: '¿Te la pasas pegado al celular viendo deportes todo el domingo, cierto?',
      why: 'Inductiva y cerrada: induce un hábito que quizá no ocurre así.',
    },
  },
  metas: {
    excelente: {
      text: 'Pensando en los próximos meses, ¿qué es lo que más te gustaría lograr y por qué es importante para ti?',
      why: 'Abierta y profunda: conecta el objetivo práctico con la motivación emocional real.',
    },
    regular: {
      text: '¿Qué esperas conseguir con una solución como esta?',
      why: 'Aceptable, pero centrada solo en el producto en vez de entender sus metas de vida.',
    },
    mala: {
      text: '¿Tu meta principal es ahorrar dinero, sí o no?',
      why: 'Cerrada e inductiva: fuerza una respuesta binaria y asume su prioridad.',
    },
  },
  retos: {
    excelente: {
      text: '¿Cuál es el momento más frustrante o donde más tiempo pierdes hoy cuando intentas resolver esto?',
      why: 'Abierta y enfocada en hechos: destapa dolores reales que luego justifican el diferenciador.',
    },
    regular: {
      text: '¿Has tenido problemas con las opciones que existen hoy?',
      why: 'Demasiado general y casi cerrada: suele provocar un "sí" corto sin detalles.',
    },
    mala: {
      text: '¿A poco no todas las apps de hoy son súper complicadas y lentas?',
      why: 'Muy inductiva: pone tus palabras en boca del entrevistado (sesgo de confirmación).',
    },
  },
  miedos: {
    excelente: {
      text: 'Cuando ves una marca o plataforma digital que no conoces, ¿qué es lo primero que te hace dudar o detenerte?',
      why: 'Abierta y empática: permite que exprese miedos reales sin sentirse juzgado.',
    },
    regular: {
      text: '¿Te da miedo comprar o registrarte en internet?',
      why: 'Cerrada: puede quedarse en un "un poco" si no preguntas el porqué.',
    },
    mala: {
      text: '¿Tienes miedo de que te hackeen la tarjeta si metes tus datos?',
      why: 'Inductiva: sugiere exactamente el miedo en vez de dejar que surja naturalmente.',
    },
  },
  habitosCompra: {
    excelente: {
      text: 'Platícame de las últimas compras que hiciste este mes: dónde compraste, cómo pagaste y qué valoraste más.',
      why: 'Basada en comportamiento pasado real (guía HubSpot/Mailchimp), no en suposiciones.',
    },
    regular: {
      text: '¿Cuánto gastas al mes y qué método de pago prefieres?',
      why: 'Recoge datos útiles, pero puede sentirse como cuestionario si no indagas el contexto.',
    },
    mala: {
      text: '¿Siempre compras con cupones y tarjeta de crédito, verdad?',
      why: 'Inductiva y cerrada: asume sus hábitos antes de escucharlos.',
    },
  },
  procesoDecision: {
    excelente: {
      text: 'Recuerda la última vez que contrataste un servicio nuevo: ¿qué pasos seguiste desde que lo viste hasta que pagaste?',
      why: 'Excelente pregunta de recorrido: te da los insumos exactos para el Customer Journey.',
    },
    regular: {
      text: '¿Revisas reseñas antes de decidir una compra?',
      why: 'Cerrada: solo confirma un paso y te pierdes el resto del proceso.',
    },
    mala: {
      text: '¿Verdad que si te dan una prueba gratis compras de inmediato?',
      why: 'Inductiva: presupone que un incentivo basta para cerrar la venta.',
    },
  },
  medios: {
    excelente: {
      text: '¿Dónde te enteras normalmente de noticias o novedades sobre tus intereses y en qué momentos del día revisas esos canales?',
      why: 'Abierta y accionable: revela medios exactos (Instagram, Google, correo, WhatsApp) para el embudo.',
    },
    regular: {
      text: '¿Qué redes sociales usas más?',
      why: 'Básica: se limita a redes y olvida buscadores, apps, correo o grupos privados.',
    },
    mala: {
      text: '¿Ves anuncios en TikTok e Instagram todos los días?',
      why: 'Cerrada y sesgada hacia dos canales sin validar dónde realmente presta atención.',
    },
  },
  marcas: {
    excelente: {
      text: '¿Qué marcas o comercios repites casi en automático y qué tendrían que hacer para que dejaras de usarlos?',
      why: 'Abierta y reveladora: destapa si la lealtad es por costumbre, confianza o puntos.',
    },
    regular: {
      text: '¿Cuáles son tus marcas favoritas?',
      why: 'Demasiado superficial si no exploras el motivo detrás de esa preferencia.',
    },
    mala: {
      text: '¿Eres súper fiel a las marcas grandes aunque sean más caras, no?',
      why: 'Inductiva: empuja una respuesta y puede ocultar contradicciones valiosas.',
    },
  },
  objeciones: {
    excelente: {
      text: 'Si hoy te invitara a probar este producto, ¿qué tendría que pasar o qué garantías necesitarías para animarte?',
      why: 'Abierta y constructiva: convierte la barrera en requisitos concretos de producto y campaña.',
    },
    regular: {
      text: '¿Qué es lo que menos te convence de esta opción?',
      why: 'Útil para detectar un freno, aunque se queda corta en qué sí desbloquearía la prueba.',
    },
    mala: {
      text: '¿No crees que esta app te resolvería la vida desde el primer día?',
      why: 'Pregunta de venta inductiva: en una entrevista de Buyer nunca vendes, escuchas.',
    },
  },
};

export function getQuestionSuggestions(characterId, askedCategories = []) {
  const askedSet = new Set(askedCategories || []);
  const pending = QUESTION_CATEGORIES.filter((cat) => !askedSet.has(cat.id));

  // If all categories were covered, suggest a deep follow-up ("¿por qué?")
  if (pending.length === 0) {
    return [
      {
        text: 'Me llamó la atención lo que mencionaste hace un momento; ¿por qué es tan importante para ti y qué experiencia previa te hizo pensar así?',
        quality: 'excelente',
        category: 'miedos',
        why: 'Repregunta profunda ("¿por qué?"): destapa secretos ocultos y contradicciones reales.',
      },
      {
        text: '¿Me puedes contar un poco más de ese punto?',
        quality: 'regular',
        category: 'procesoDecision',
        why: 'Sirve como seguimiento, aunque es menos específica para profundizar en una causa concreta.',
      },
      {
        text: 'Entonces ya quedó claro que sí comprarías, ¿verdad?',
        quality: 'mala',
        category: 'objeciones',
        why: 'Cerrada e inductiva: fuerza una conclusión sin validar objeciones reales.',
      },
    ];
  }

  // Deterministic character-aware pick from pending categories
  const seed = String(characterId || 'gabriela').length + askedSet.size;
  const targetCategory = pending[seed % pending.length] || pending[0];
  const tpl = SUGGESTION_TEMPLATES[targetCategory.id] || SUGGESTION_TEMPLATES.demograficos;

  return [
    {
      text: tpl.excelente.text,
      quality: 'excelente',
      category: targetCategory.id,
      why: tpl.excelente.why,
    },
    {
      text: tpl.regular.text,
      quality: 'regular',
      category: targetCategory.id,
      why: tpl.regular.why,
    },
    {
      text: tpl.mala.text,
      quality: 'mala',
      category: targetCategory.id,
      why: tpl.mala.why,
    },
  ];
}
