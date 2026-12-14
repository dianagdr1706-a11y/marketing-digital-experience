export const LINEUP_PLAYERS = [
  {
    id: 'portero-seguridad',
    number: 1,
    name: 'Seguridad y Confianza',
    role: 'portero',
    positionLabel: 'Portero · Base +18',
    x: 50,
    y: 88,
    stage: 'Transversal · Confianza y +18',
    stageCode: 'ALL',
    whatIs:
      'Barrera de confianza que detiene el mayor miedo de Gabriela (ser hackeada): verificación en 2 pasos, pago con su banco, aviso +18 y límite de gasto configurable.',
    media: 'Landing de seguridad, app móvil, pasarela bancaria (TDC/débito/NFC) y panel de límite',
    concreteAction:
      'Permitir fijar límite de gasto mensual/semanal desde $100 o $200 MXN, activar Modo Aprende sin dinero real y ver resumen claro de gasto.',
    kpi: {
      label: 'Adopción de límite y 2FA',
      target: '84% de altas con tope activo (hipotético)',
      hypothetical: true,
      assumption: 'Configuración guiada dentro del registro en 3 pasos.',
    },
    gabrielaConnection:
      'Resuelve su desconfianza a marcas nuevas y su dificultad para calcular cuánto gasta al mes.',
  },
  {
    id: 'defensa-remarketing-email',
    number: 2,
    name: 'Remarketing Email',
    role: 'defensa',
    positionLabel: 'Lateral Derecho',
    x: 82,
    y: 68,
    stage: 'Retención ($)',
    stageCode: 'RET',
    whatIs:
      'Recontacto directo a clientas ya suscritas para responder "¿estoy recuperando lo que pago?" y reactivar a quien deja de entrar.',
    media: 'Correo semanal automatizado + alertas post-partido',
    concreteAction:
      'Enviar correo semanal "Tu resumen de Pumas y gasto mensual" junto con el saldo de SportsPoints acumulados.',
    kpi: {
      label: 'Retención a 30 días ($)',
      target: '62% de renovaciones activas (hipotético)',
      hypothetical: true,
      assumption: 'Un correo útil por semana, cero spam, enfocado en ahorro de tiempo.',
    },
    gabrielaConnection:
      'Refuerza su fidelidad por costumbre (como hace con Sam\'s y BBVA) y le ahorra tiempo.',
  },
  {
    id: 'defensa-brandformance',
    number: 4,
    name: 'Brandformance',
    role: 'defensa',
    positionLabel: 'Central Derecho',
    x: 61,
    y: 70,
    stage: 'Retención ($) y Fidelización ($)',
    stageCode: 'RET',
    whatIs:
      'Fusión de Branding + Performance: construye reputación de marca confiable mientras impulsa renovaciones y acciones medibles.',
    media: 'Stories 9:16, reportes de transparencia en app y piezas de jornada con CTA',
    concreteAction:
      'Combinar narrativa sobria azul y oro de Pumas con pruebas verificables, reseñas reales y acceso directo a prueba o renovación.',
    kpi: {
      label: 'Recordación y conversión asistida',
      target: '+28% en confianza percibida (hipotético)',
      hypothetical: true,
      assumption: 'Evaluación comparativa frente a anuncios puramente promocionales.',
    },
    gabrielaConnection:
      'Demuestra que SportsTech tiene criterio serio y no promete dinero fácil como las apps que ella rechaza.',
  },
  {
    id: 'defensa-soporte-privacidad',
    number: 5,
    name: 'Soporte y Privacidad',
    role: 'defensa',
    positionLabel: 'Central Izquierdo',
    x: 39,
    y: 70,
    stage: 'Retención ($)',
    stageCode: 'RET',
    whatIs:
      'Atención rápida desde la app y protección transparente de datos personales para una usuaria funcional que valora resolver todo sin fricción.',
    media: 'Soporte in-app, centro de privacidad y canal verificado de WhatsApp',
    concreteAction:
      'Atender dudas de verificación +18, pagos bancarios o cancelación en menos de 3 minutos sin letras pequeñas.',
    kpi: {
      label: 'Resolución al primer contacto',
      target: '93% CSAT en soporte (hipotético)',
      hypothetical: true,
      assumption: 'Guardia activa durante los horarios de partidos de Liga MX.',
    },
    gabrielaConnection:
      'Asegura que nunca se sienta atrapada ni expuesta a fraudes al operar desde su celular.',
  },
  {
    id: 'defensa-referidos',
    number: 3,
    name: 'Programa Referidos',
    role: 'defensa',
    positionLabel: 'Lateral Izquierdo',
    x: 18,
    y: 68,
    stage: 'Fidelización ($)',
    stageCode: 'RET',
    whatIs:
      'Sistema de recomendación que convierte la satisfacción de Gabriela en crecimiento orgánico a través de su círculo cercano.',
    media: 'App (sección SportsPoints / Plan Familia), WhatsApp y enlace personal',
    concreteAction:
      'Ofrecer 1 mes gratis por cada invitado (+18) y Plan Familia ($79 MXN hipotético) para que comparta la app con su hijo de 21 años.',
    kpi: {
      label: 'Tasa de referidos efectivos ($)',
      target: '19% de clientas activas invitan (hipotético)',
      hypothetical: true,
      assumption: 'Palanca natural: le compra todo a su hijo y comparte el gusto por Pumas.',
    },
    gabrielaConnection:
      'Conecta su vínculo con su hijo de 21 años con su gusto por acumular beneficios útiles.',
  },
  {
    id: 'medio-sem',
    number: 6,
    name: 'SEM Búsqueda',
    role: 'medio',
    positionLabel: 'Contención',
    x: 38,
    y: 46,
    stage: 'TOFU / MOFU (Reconocimiento y Consideración)',
    stageCode: 'MOF',
    whatIs:
      'Anuncios pagados en Google Ads para aparecer arriba tanto cuando busca resultados de Pumas como cuando investiga si SportsTech es segura.',
    media: 'Google Search Ads con extensiones de seguridad, guía y reseñas',
    concreteAction:
      'Pujar por búsquedas como "resultado Pumas", "próximo partido Pumas" y "app segura para entender apuestas Liga MX".',
    kpi: {
      label: 'CTR en búsqueda (SEM)',
      target: '4.8% CTR · CPC $11 MXN (hipotético)',
      hypothetical: true,
      assumption: 'Campañas separadas por intención informativa vs validación de confianza.',
    },
    gabrielaConnection:
      'Captura el momento exacto en que busca noticias de la jornada o valida reputación en Google.',
  },
  {
    id: 'medio-landing-guia',
    number: 8,
    name: 'Landing Guía Pumas',
    role: 'medio',
    positionLabel: 'Interior Derecho',
    x: 62,
    y: 46,
    stage: 'MOFU · Consideración (Captar Leads)',
    stageCode: 'MOF',
    whatIs:
      'Página con un solo objetivo: ganar confianza y convertir visitas en Leads entregando la "Guía Pumas de la jornada" gratis.',
    media: 'Landing page móvil optimizada + demo de 30 s del Modo Aprende',
    concreteAction:
      'Pedir solo nombre y correo/WhatsApp, mostrar candado de seguridad, fuentes de datos y reseñas verificadas antes de hablar de pago.',
    kpi: {
      label: 'Tasa de registro a Lead',
      target: '18.5% de visitas dejan datos (hipotético)',
      hypothetical: true,
      assumption: 'Tráfico calificado desde SEM y anuncios de Pumas.',
    },
    gabrielaConnection:
      'Le da utilidad inmediata sin pedirle tarjeta en frío y calma su escepticismo.',
  },
  {
    id: 'medio-email-nurturing',
    number: 7,
    name: 'Email Nurturing',
    role: 'medio',
    positionLabel: 'Volante Derecho',
    x: 82,
    y: 42,
    stage: 'MOFU · Maduración de Leads',
    stageCode: 'MOF',
    whatIs:
      'Secuencia breve de correos que calienta el lead frío explicando cómo funciona el Modo Aprende, el límite de gasto y los 500 SportsPoints.',
    media: 'Email marketing automatizado (3 envíos de lectura rápida)',
    concreteAction:
      'Entregar la Guía Pumas al instante, mostrar tutorial de 30 s del Modo Aprende y recordar los 7 días de prueba gratis antes del partido.',
    kpi: {
      label: 'Apertura y clic a prueba',
      target: '42% apertura · 14% CTR (hipotético)',
      hypothetical: true,
      assumption: 'Textos breves pensados para una profesionista con poco tiempo.',
    },
    gabrielaConnection:
      'Respeta su ritmo racional y le explica lo que "le cuesta" de las apuestas sin abrumarla.',
  },
  {
    id: 'medio-organico',
    number: 11,
    name: 'Contenido Orgánico',
    role: 'medio',
    positionLabel: 'Volante Izquierdo',
    x: 18,
    y: 42,
    stage: 'TOFU · Branding (Apoyo)',
    stageCode: 'TOF',
    whatIs:
      'Piezas editoriales de Pumas y Liga MX que acompañan a Branding y Prospecting para generar autoridad y recuerdo de marca.',
    media: 'Instagram Reels, Facebook, YouTube Shorts y carruseles de jornada',
    concreteAction:
      'Publicar cápsulas semanales "¿Pumas gana el sábado? Esto dicen los datos" con fuentes claras y sin promesas exageradas.',
    kpi: {
      label: 'Interacción y guardados',
      target: '6.4% engagement orgánico (hipotético)',
      hypothetical: true,
      assumption: 'Contenido útil para consultar rápido antes de ir al estadio o ver el partido.',
    },
    gabrielaConnection:
      'Alineado con su hábito de mantenerse "bastante" informada de la jornada sin perder tiempo.',
  },
  {
    id: 'delantero-performance',
    number: 9,
    name: 'Performance Conversión',
    role: 'delantero',
    positionLabel: 'Centro Delantero',
    x: 36,
    y: 20,
    stage: 'BOFU · Decisión ($)',
    stageCode: 'BOF',
    whatIs:
      'Publicidad medida estrictamente por resultados y pagos ($): convierte leads calientes en suscriptoras/usuarias activas.',
    media: 'App móvil, Paid Social conversión, Google Ads y landing de pago',
    concreteAction:
      'Cerrar con registro en 3 pasos desde el celular, prueba gratis de 7 días, pago con app del banco/NFC y 500 SportsPoints de bienvenida.',
    kpi: {
      label: 'Conversión y CAC ($)',
      target: '24% lead a alta · CAC $310 MXN (hipotético)',
      hypothetical: true,
      assumption: 'Optimización a eventos de prueba activada y suscripción verificada (+18).',
    },
    gabrielaConnection:
      'Compras rápidas desde app móvil + pago con su banco + puntos de bienvenida.',
  },
  {
    id: 'delantero-retargeting',
    number: 10,
    name: 'Retargeting Dinámico',
    role: 'delantero',
    positionLabel: 'Segundo Punta',
    x: 64,
    y: 20,
    stage: 'BOFU · Decisión ($) y Cierre',
    stageCode: 'BOF',
    whatIs:
      'Reimpacto inteligente a quienes ya visitaron la landing o descargaron la Guía Pumas pero aún no activan su prueba gratis.',
    media: 'Display, Meta Retargeting y recordatorios previos al partido',
    concreteAction:
      'Mostrar anuncio específico: "Tu prueba gratis de 7 días te espera + 500 SportsPoints · Paga con tu banco y pon tu límite (+18)".',
    kpi: {
      label: 'Tasa de cierre Retargeting ($)',
      target: '32% de leads reimpactados convierten (hipotético)',
      hypothetical: true,
      assumption: 'Ventana de 7 días con tope máximo de 3 impresiones por persona.',
    },
    gabrielaConnection:
      'Le recuerda los beneficios concretos (prueba gratis + puntos) justo antes de la jornada de Pumas.',
  },
];
