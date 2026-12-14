export const CAMPAIGN_META = {
  brand: 'SportsTech',
  title: 'Jornada 90: La Conquista de Gabriela',
  subtitle: 'Campaña integral de Marketing Digital · Caso real de clase · Afición Pumas',
  broadcastTag: 'TRANSMISIÓN ESPECIAL · EMBUDO EN VIVO',
  valueProposition: 'Tus Pumas en datos: entiende, decide y, si quieres, apuesta con control.',
  clientCase: {
    personaName: 'Gabriela Montes de Oca Gómez',
    nickname: 'La aficionada funcional y precavida',
    age: 45,
    personaRole: 'Profesionista, profesora (UPIICSA, IPN) y ama de casa · CDMX',
    education: 'UNAM (Prepa 2) · Maestría en Marketing Digital',
    family: 'Madre de un hijo de 21 años que aún depende de ella',
    coreTension:
      'Nunca ha apostado en apps porque no sabe y le cuesta, pero sí estaría dispuesta si entra gratis por Pumas, aprende sin riesgo con el Modo Aprende y siente seguridad total frente a hackeos.',
    familyHook:
      'Cuando comprueba que la app le ahorra tiempo, respeta su límite de gasto y le da SportsPoints, invita a su hijo de 21 años con el Plan Familia.',
    businessModelHypothetical:
      'Modelo Freemium (hipotético): Gratis ($0 estadísticas básicas de Pumas) · Premium ($49 MXN/mes hipotético con Modo Aprende y alertas) · Plan Familia ($79 MXN/mes hipotético para compartir con su hijo).',
  },
  teamPalette: {
    primaryName: 'Azul Universitario',
    secondaryName: 'Oro Estadio',
    primaryToken: '--st-team-blue',
    secondaryToken: '--st-team-gold',
    accentToken: '--st-electric',
  },
  responsibleGaming: {
    badge: '+18 · Juego Responsable',
    notice:
      'Solo para mayores de 18 años (+18). Juega por entretenimiento y con moderación: SportsTech integra Modo Aprende sin dinero real, límite de gasto configurable y pausa voluntaria.',
    spendLimit: {
      label: 'Límite de gasto mensual/semanal activo desde el registro',
      defaultMonthlyMxn: 200,
      optionsMxn: [100, 200, 350, 500],
      description:
        'Gabriela (buena administradora 80/20 a quien le cuesta calcular su gasto) define su tope en pesos mexicanos y recibe un resumen mensual claro. Al llegar al límite, la app pausa nuevas jugadas automáticamente.',
    },
    securityPromises: [
      'Verificación en 2 pasos y pago directo con su banco (TDC, débito, app bancaria o NFC).',
      'Sin cargos ocultos ni compras sorpresa; resumen de gasto mensual visible en un toque.',
      'Modo Aprende con apuestas simuladas sin dinero real antes de arriesgar un solo peso.',
      'Aviso de privacidad claro sin venta de datos personales, respondiendo a su temor al hackeo.',
    ],
  },
  leadOffer: {
    badge: 'Lead Magnet · Medio Tiempo',
    headline: 'Guía Pumas de la Jornada',
    subheadline:
      'Estadísticas claras con fuente, calendario de Pumas, demo de 30 segundos del Modo Aprende y configuración guiada de límite de gasto (+18).',
    cta: 'Descargar Guía Pumas gratis',
    trialNote:
      'Incluye prueba gratis de 7 días + 500 SportsPoints de bienvenida (+18 · juego responsable · beneficios y cifras hipotéticas).',
  },
  hypotheticalDisclaimer:
    'Todas las cifras, KPIs, precios ($49 / $79 MXN), costos y tasas mostradas en esta campaña son proyecciones hipotéticas con fines académicos para ilustrar el método de la clase.',
  legalNote:
    'Material académico de agencia sobre el caso real de clase. Sin escudos, logotipos ni fotografías oficiales de Pumas, Liga MX ni jugadores; solo texto "Pumas", colores azul y oro y gráficos propios.',
};

export const MATCH_CHAPTERS = [
  {
    id: 'primer-tiempo',
    code: 'TOF',
    stage: 'TOFU',
    journeyStages: ['Reconocimiento'],
    periodLabel: '1T · Primer Tiempo',
    minuteRange: "00' - 45'",
    startMinute: 0,
    endMinute: 45,
    anchorMinute: 12,
    title: 'Salir del túnel: interrumpir en frío y que descubra la marca',
    subtitle: 'Branding + Prospecting + SEM con contenido de Pumas y Liga MX',
    objective:
      'Lograr que Gabriela descubra SportsTech en frío (no "reconocer su necesidad") mientras revisa noticias o busca resultados de Pumas, atrayendo tráfico calificado.',
    strategies: ['Branding', 'Prospecting (Paid Social)', 'SEM (Google Ads)'],
    supportStrategies: ['Inbound', 'Marketing de contenidos'],
    media: [
      'Facebook e Instagram Reels 9:16 (mujeres 40-50, CDMX, interés Pumas/Liga MX)',
      'YouTube Shorts',
      'Google Ads (búsquedas: "resultado Pumas", "próximo partido Pumas")',
    ],
    actions: [
      'Pautar videos cortos de 15 s: "¿Pumas gana el sábado? Esto dicen los datos", sin venta agresiva.',
      'Publicar carrusel con la tabla y calendario de la jornada de Liga MX en tonos azul y oro.',
      'Activar anuncios SEM en búsquedas de resultados de Pumas con enlace a la landing y sello "+18 · Juego responsable".',
    ],
    teacherCorrection:
      'Corrección de la maestra aplicada: Reconocimiento = "Descubres marcas, NO es RN (reconocer necesidad)". Se agrega SEM junto a Branding y Prospecting para abrir tráfico en frío.',
    scorebugKpis: {
      alcance: {
        label: 'Alcance',
        value: 185000,
        formatted: '185,000',
        unit: 'personas',
        hypothetical: true,
        assumption: 'Hipotético · CPM estimado $48 MXN en Paid Social + Shorts',
      },
      leads: {
        label: 'Leads',
        value: 1420,
        formatted: '1,420',
        unit: 'contactos',
        hypothetical: true,
        assumption: 'Hipotético · tráfico inicial hacia la landing Guía Pumas',
      },
      conversiones: {
        label: 'Conversiones ($)',
        value: 110,
        formatted: '110',
        unit: 'altas',
        hypothetical: true,
        assumption: 'Hipotético · primeras activaciones de prueba gratuita 7 días',
      },
      renovaciones: {
        label: 'Renovaciones ($)',
        value: 38,
        formatted: '38',
        unit: 'activas',
        hypothetical: true,
        assumption: 'Hipotético · recurrencia temprana de aficionadas',
      },
    },
    accentToken: '--st-team-gold',
  },
  {
    id: 'medio-tiempo',
    code: 'MOF',
    stage: 'MOFU',
    journeyStages: ['Consideración'],
    periodLabel: 'MT · Medio Tiempo',
    minuteRange: "45'",
    startMinute: 45,
    endMinute: 45,
    anchorMinute: 45,
    title: 'Vestidor de confianza: vencer el miedo al hackeo y captar el Lead',
    subtitle: 'Branding + SEM + Landing page para captar leads con prueba social y demo',
    objective:
      'Ganar la confianza de una consumidora cautelosa que nunca compra marcas sin reputación, respondiendo dudas de seguridad y captando su correo/WhatsApp como lead.',
    strategies: ['Branding', 'SEM (Búsqueda)', 'Landing page (captar leads)'],
    supportStrategies: ['Prueba social', 'Demo de 30 s', 'Inbound'],
    media: [
      'Google Search (SEM)',
      'Landing page Guía Pumas',
      'Tienda de apps (reseñas verificadas)',
      'YouTube (demo de 30 s del Modo Aprende)',
      'Instagram Stories 9:16',
    ],
    actions: [
      'Captar el lead regalando la "Guía Pumas de la jornada" en la landing a cambio de correo o WhatsApp.',
      'Mostrar candado de seguridad visible: verificación en 2 pasos, pago con su banco, datos con fuente y reseñas reales.',
      'Incluir demo de 30 segundos del Modo Aprende (apuestas simuladas sin dinero real) y límite de gasto configurable.',
    ],
    teacherCorrection:
      'Corrección de la maestra aplicada: en Consideración escribió "confianza" y tachó lo genérico ("contenido educativo y SEO"); el foco es Branding + SEM + Landing page para captar leads.',
    scorebugKpis: {
      alcance: {
        label: 'Alcance',
        value: 240000,
        formatted: '240,000',
        unit: 'personas',
        hypothetical: true,
        assumption: 'Hipotético · acumulado TOFU + búsquedas de reputación en SEM',
      },
      leads: {
        label: 'Leads',
        value: 4650,
        formatted: '4,650',
        unit: 'contactos',
        hypothetical: true,
        assumption: 'Hipotético · 18.5% de registro en la landing Guía Pumas',
      },
      conversiones: {
        label: 'Conversiones ($)',
        value: 420,
        formatted: '420',
        unit: 'altas',
        hypothetical: true,
        assumption: 'Hipotético · leads que inician prueba gratis de 7 días',
      },
      renovaciones: {
        label: 'Renovaciones ($)',
        value: 165,
        formatted: '165',
        unit: 'activas',
        hypothetical: true,
        assumption: 'Hipotético · usuarias que confirman uso semanal',
      },
    },
    accentToken: '--st-team-blue-bright',
  },
  {
    id: 'segundo-tiempo',
    code: 'BOF',
    stage: 'BOFU · Decisión ($)',
    journeyStages: ['Decisión ($)'],
    periodLabel: '2T · Segundo Tiempo ($)',
    minuteRange: "46' - 90'",
    startMinute: 46,
    endMinute: 90,
    anchorMinute: 76,
    title: 'Minuto decisivo ($): Performance, Retargeting y primera conversión',
    subtitle: 'Performance + Retargeting con prueba gratis 7 días, pago con su banco y 500 puntos',
    objective:
      'Convertir los leads tibios en altas pagadas/activas con registro en 3 pasos desde el celular, pago con su app bancaria y control total del presupuesto.',
    strategies: ['Performance marketing', 'Retargeting'],
    supportStrategies: ['Promoción de ventas', 'SportsPoints de bienvenida'],
    media: ['App móvil', 'Display / Social Retargeting', 'Landing de pago seguro', 'Correo', 'WhatsApp'],
    actions: [
      'Reimpactar con Retargeting únicamente a quien descargó la Guía Pumas y no activó prueba: "Tu prueba gratis de 7 días te espera + 500 SportsPoints".',
      'Ofrecer registro en 3 pasos desde la app móvil, verificación +18, límite de gasto elegido por ella y pago con TDC, débito, app del banco o NFC.',
      'Mantener precio claro y transparente ($49 MXN/mes hipotético tras prueba gratis) sin cargos sorpresa.',
    ],
    teacherCorrection:
      'Corrección de la maestra aplicada: desde Decisión ya hay "$" (dinero en juego); se circula "Leads" y se cierra con Performance + Retargeting.',
    scorebugKpis: {
      alcance: {
        label: 'Alcance',
        value: 295000,
        formatted: '295,000',
        unit: 'personas',
        hypothetical: true,
        assumption: 'Hipotético · cobertura acumulada con tope de frecuencia en Retargeting',
      },
      leads: {
        label: 'Leads',
        value: 6840,
        formatted: '6,840',
        unit: 'contactos',
        hypothetical: true,
        assumption: 'Hipotético · base acumulada de leads calificados de la jornada',
      },
      conversiones: {
        label: 'Conversiones ($)',
        value: 1180,
        formatted: '1,180',
        unit: 'altas',
        hypothetical: true,
        assumption: 'Hipotético · 24% de leads calificados activan cuenta/plan ($)',
      },
      renovaciones: {
        label: 'Renovaciones ($)',
        value: 490,
        formatted: '490',
        unit: 'activas',
        hypothetical: true,
        assumption: 'Hipotético · continuidad en la siguiente jornada de Liga MX',
      },
    },
    accentToken: '--st-electric',
  },
  {
    id: 'post-partido',
    code: 'RET',
    stage: 'Post-partido · Retención ($) y Fidelización ($)',
    journeyStages: ['Retención ($)', 'Fidelización ($)'],
    periodLabel: 'POST · Tiempo Agregado ($)',
    minuteRange: "90'+",
    startMinute: 90,
    endMinute: 95,
    anchorMinute: 92,
    title: 'Post-partido ($): recuperar valor, SportsPoints y referido a su hijo',
    subtitle: 'Brandformance + Remarketing + Retargeting + Programa de Referidos (Plan Familia)',
    objective:
      'Responder la pregunta clave de Retención ("¿estoy recuperando lo que pagué?") mediante alertas de Pumas y resumen de gasto, y activar la recomendación hacia su hijo de 21 años.',
    strategies: ['Brandformance', 'Remarketing', 'Retargeting', 'Programa de Referidos'],
    supportStrategies: ['Email marketing', 'SportsPoints (lealtad)', 'Plan Familia'],
    media: ['App móvil (push y puntos)', 'Email post-partido', 'WhatsApp Opt-in', 'Enlace de referidos'],
    actions: [
      'Enviar alertas personalizadas antes de cada partido de Pumas y correo semanal "Tu resumen de jornada y gasto mensual" para validar que ahorra tiempo y controla su 80/20.',
      'Reactivar con Remarketing por correo/WhatsApp a usuarias que dejen de entrar y premiar permanencia con SportsPoints canjeables por meses premium.',
      'Activar Plan Familia y Referidos: "Invita a tu hijo (+18) y gana 1 mes gratis por cada invitado".',
    ],
    teacherCorrection:
      'Corrección de la maestra aplicada: Retención ($) responde "¿estoy recuperando lo que pagué?" con Brandformance + Remarketing + Retargeting; Fidelización ($) corona con Brandformance + Retargeting + Referidos.',
    scorebugKpis: {
      alcance: {
        label: 'Alcance',
        value: 320000,
        formatted: '320,000',
        unit: 'personas',
        hypothetical: true,
        assumption: 'Hipotético · alcance total incluyendo expansión por referidos',
      },
      leads: {
        label: 'Leads',
        value: 7450,
        formatted: '7,450',
        unit: 'contactos',
        hypothetical: true,
        assumption: 'Hipotético · incluye contactos generados por Plan Familia',
      },
      conversiones: {
        label: 'Conversiones ($)',
        value: 1520,
        formatted: '1,520',
        unit: 'altas',
        hypothetical: true,
        assumption: 'Hipotético · acumulado final de suscripciones/altas activas',
      },
      renovaciones: {
        label: 'Renovaciones ($)',
        value: 940,
        formatted: '940',
        unit: 'activas',
        hypothetical: true,
        assumption: 'Hipotético · 62% de retención a 30 días + referidos efectivos',
      },
    },
    accentToken: '--st-team-gold-bright',
  },
];

export const CLASS_FORMATS = {
  buyerPersona: {
    title: 'Buyer Persona · Formato de Clase (10 casillas)',
    subject: 'Gabriela Montes de Oca Gómez · "La aficionada funcional y precavida"',
    insight:
      'Quiero vivir los partidos de mis Pumas con más emoción y aprender de esto de las apuestas, pero sin poner en riesgo mi dinero ni mis datos, y sin perder tiempo.',
    boxes: [
      {
        id: 'perfil',
        number: 1,
        block: 'Quién es',
        label: 'Perfil',
        value:
          'Profesionista, profesora (UPIICSA, IPN) y ama de casa. Mujer funcional (resuelve todo rápido), aficionada de Pumas y usuaria intensiva de apps y banca digital.',
      },
      {
        id: 'datosDemograficos',
        number: 2,
        block: 'Quién es',
        label: 'Datos demográficos',
        value:
          '45 años (rango 40-50) · CDMX · egresada de la UNAM (Prepa 2) con maestría en marketing digital · madre de un hijo de 21 años que depende de ella · gasto mensual aprox. $20,000 MXN (80% lo decide ella, 20% familia; no es ingreso).',
      },
      {
        id: 'habitosConsumo',
        number: 3,
        block: 'Cómo compra',
        label: 'Hábitos de consumo',
        value:
          'Compras rápidas y repetidas en los mismos lugares · busca ofertas, cupones y puntos (Sam\'s Club, puntos BBVA) · paga con 1 TDC, 1 débito, app del banco y NFC (casi sin efectivo) · compra proteína seguido · prefiere app móvil sobre web.',
      },
      {
        id: 'procesoCompra',
        number: 4,
        block: 'Cómo compra',
        label: 'Proceso de compra',
        value:
          'Detecta necesidad -> investiga -> revisa reputación y seguridad -> compara beneficios, promociones y fecha de entrega -> compra solo si confía -> repite con la misma marca por costumbre.',
      },
      {
        id: 'caracteristicasPersonales',
        number: 5,
        block: 'Quién es',
        label: 'Características personales',
        value:
          'Práctica, selectiva, responsable, cautelosa, buena administradora, bebedora social moderada, poco amiga de multitudes · Intereses: Pumas, Liga MX, ir al estadio, ejercicio, noticias, pan, pozole (Toño House), La Arrolladora.',
      },
      {
        id: 'retosNecesidades',
        number: 6,
        block: 'Qué siente',
        label: 'Retos y necesidades',
        value:
          'Estar informada de la jornada de Pumas sin perder tiempo · entender las apuestas antes de arriesgar dinero (nunca ha apostado porque no sabe y le cuesta) · usar herramientas digitales seguras · equilibrar trabajo, casa e hijo.',
      },
      {
        id: 'frustracionesMiedos',
        number: 7,
        block: 'Qué siente',
        label: 'Frustraciones y miedos',
        value:
          'Personales: que le pase algo a su hijo (pain point principal), enfermarse y no poder trabajar, depender de su hijo, no dejarlo listo para el mundo. En compras: ser hackeada, marcas nuevas sin reputación, no poder recibir entregas, "no saber" apostar.',
      },
      {
        id: 'objetivos',
        number: 8,
        block: 'Qué siente',
        label: 'Objetivos',
        value:
          'Mantener su independencia y salud · asegurar el futuro y libertad de su hijo · disfrutar a Pumas y los partidos · que su dinero rinda bien.',
      },
      {
        id: 'marcasPreferidas',
        number: 9,
        block: 'Cómo compra',
        label: 'Marcas preferidas',
        value:
          'Pumas UNAM, BBVA (puntos), Sam\'s Club, Bissú (cuidado básico de piel), Pozolería Toño House; no es fiel por amor ciego, sino por confianza y costumbre en comercios conocidos.',
      },
      {
        id: 'insight',
        number: 10,
        block: 'Cierre clave',
        label: 'Insight',
        value:
          '"Quiero vivir los partidos de mis Pumas con más emoción y aprender de esto de las apuestas, pero sin poner en riesgo mi dinero ni mis datos, y sin perder tiempo."',
      },
    ],
    dataToDecision: [
      {
        dato: 'Le va a Pumas desde Prepa 2 (UNAM) y va al estadio',
        decision: 'Contenido, alertas y Guía Pumas antes de cada partido.',
      },
      {
        dato: 'Nunca ha apostado porque no sabe y "le cuesta", pero sí lo intentaría',
        decision: 'Modo Aprende con picks explicados y apuestas simuladas sin dinero real.',
      },
      {
        dato: 'Teme ser hackeada y desconfía de marcas nuevas',
        decision: 'Verificación en 2 pasos, pago con su banco, reseñas reales y prueba gratis de 7 días.',
      },
      {
        dato: 'Buena administradora (80/20), pero le cuesta calcular cuánto gasta',
        decision: 'Límite de gasto mensual/semanal que ella decide + resumen de gasto.',
      },
      {
        dato: 'Ama los puntos y promociones (Sam\'s, BBVA)',
        decision: 'SportsPoints: 500 puntos de bienvenida canjeables por meses premium.',
      },
      {
        dato: 'Hijo de 21 años al que le compra todo',
        decision: 'Plan Familia y programa de referidos "Invita a tu hijo (+18)".',
      },
    ],
  },
  customerJourney: {
    title: 'Customer Journey · Matriz 5 × 6 (Formato Exacto de la Maestra)',
    hypotheticalNote:
      'Las 3 primeras filas son del cliente (Piensa · Hace · Dónde) y las 3 últimas de la empresa (Destaco · Hago · Estrategia). Las etapas con "$" indican dinero en juego.',
    journeyInsight:
      'Gabriela no busca una app de apuestas; la descubre porque le hablamos de Pumas. Lo que convierte su interés en pago es la confianza (seguridad y prueba gratis) y lo que la retiene es la costumbre + puntos, igual que hace con Sam\'s y BBVA.',
    stages: [
      {
        id: 'reconocimiento',
        label: '1. Reconocimiento',
        shortNote: 'Descubre la marca (NO es RN)',
        hasMoney: false,
        code: 'TOF',
        matchMinute: "12'",
      },
      {
        id: 'consideracion',
        label: '2. Consideración',
        shortNote: 'Confía y deja lead',
        hasMoney: false,
        code: 'MOF',
        matchMinute: "38'",
      },
      {
        id: 'decision',
        label: '3. Decisión ($)',
        shortNote: 'Paga · Dinero en juego',
        hasMoney: true,
        code: 'BOF',
        matchMinute: "76'",
      },
      {
        id: 'retencion',
        label: '4. Retención ($)',
        shortNote: '¿Recupero lo que pago?',
        hasMoney: true,
        code: 'RET',
        matchMinute: "90'",
      },
      {
        id: 'fidelizacion',
        label: '5. Fidelización ($)',
        shortNote: 'Recomienda y recompra',
        hasMoney: true,
        code: 'FID',
        matchMinute: "90'+",
      },
    ],
    rows: [
      { id: 'piensa', label: 'Pensamientos del cliente', shortKey: 'Piensa', owner: 'cliente' },
      { id: 'hace', label: 'Acciones del cliente', shortKey: 'Hace', owner: 'cliente' },
      { id: 'donde', label: 'Medios con los que interactúa', shortKey: 'Dónde', owner: 'cliente' },
      { id: 'destaco', label: 'En qué nos destacamos', shortKey: 'Destaco', owner: 'empresa' },
      { id: 'hago', label: 'Qué podemos hacer', shortKey: 'Hago', owner: 'empresa' },
      { id: 'estrategia', label: 'Estrategia a usar', shortKey: 'Estrategia', owner: 'empresa' },
    ],
    matrix: {
      reconocimiento: {
        piensa:
          '"¡Eso es de mis Pumas! ¿Qué app es esa? Siempre he querido entender las apuestas."',
        hace: 'Ve un reel o anuncio de Pumas mientras revisa noticias; da clic o lo ignora.',
        donde: 'Facebook, Instagram, YouTube Shorts, Google (búsqueda de resultados de Pumas).',
        destaco: 'La única app que pone a Pumas al centro y enseña a apostar desde cero con control.',
        hago: 'Pautar videos cortos: "¿Pumas gana el sábado? Esto dicen los datos" segmentados a mujeres 40-50, CDMX, fans de Pumas/Liga MX.',
        estrategia: 'Branding + Prospecting (pauta en frío en Paid Social) + SEM',
      },
      consideracion: {
        piensa:
          '"¿Es segura? ¿No me van a hackear? ¿De verdad me enseña sin perder dinero?"',
        hace: 'Busca la app en Google y en la tienda; lee reseñas; ve un demo de 30 s; deja su correo/WhatsApp en la landing.',
        donde: 'Google (SEM), landing page, tienda de apps (reseñas), YouTube (demo).',
        destaco: 'Seguridad visible (2 pasos, pago con su banco), datos con fuente, reseñas reales, demo de 30 s.',
        hago: 'Captar el lead regalando la "Guía Pumas de la jornada" en la landing; mostrar candado de seguridad y reseñas.',
        estrategia: 'Branding + SEM + Landing page (captar leads)',
      },
      decision: {
        piensa:
          '"Me da prueba gratis, pago con mi banco y me regala puntos. La pruebo."',
        hace: 'Descarga, se registra en 3 pasos, activa la prueba de 7 días y paga con su tarjeta o app del banco.',
        donde: 'App móvil, landing de pago, correo, WhatsApp.',
        destaco: 'Prueba gratis 7 días, precio claro, pago con su banco, 500 SportsPoints de bienvenida.',
        hago: 'Reimpactar a quien dejó datos y no pagó: "Tu prueba gratis te espera" + 500 puntos.',
        estrategia: 'Performance + Retargeting',
      },
      retencion: {
        piensa:
          '"¿Estoy recuperando lo que pago? Me ahorra tiempo y ya entiendo la jornada."',
        hace: 'Consulta la jornada, recibe alertas de Pumas, usa el Modo Aprende; renueva o cancela.',
        donde: 'App, notificaciones push, correo, WhatsApp, soporte.',
        destaco: 'Alertas de Pumas a tiempo, resumen de gasto mensual, límite que ella pone.',
        hago: 'Alertas personalizadas de Pumas, correo semanal "tu resumen", reactivar a quien deja de entrar.',
        estrategia: 'Brandformance + Remarketing + Retargeting',
      },
      fidelizacion: {
        piensa:
          '"Nunca me ha fallado. Se la paso a mi hijo y me quedo con mis puntos."',
        hace: 'Renueva, canjea SportsPoints, invita a su hijo de 21 años y comparte resultados.',
        donde: 'App (puntos), correo, WhatsApp, programa de referidos.',
        destaco: 'SportsPoints canjeables, Plan Familia, 1 mes gratis por referido (+18).',
        hago: 'Programa de referidos (1 mes gratis por invitado), recompensas por permanencia, ofertas exclusivas de partido.',
        estrategia: 'Brandformance + Retargeting + Referidos',
      },
    },
  },
  funnel: {
    title: 'Embudo TOFU / MOFU / BOFU (Formato E · M · A + KPI)',
    logicLine: 'Tráfico -> Contactos (Leads) -> Conversiones ($)',
    hypotheticalNote: 'Volúmenes, costos y tasas marcados como hipotéticos para ejercicio de clase.',
    stages: [
      {
        code: 'TOFU',
        name: 'Top of Funnel · Atracción (Reconocimiento)',
        matchPeriod: "1T (00' - 45')",
        objective: 'Interrumpir en frío y que descubra la marca: generar mucho tráfico calificado.',
        strategies: ['Branding', 'Prospecting (pauta en frío)', 'SEM'],
        media: [
          'Facebook e Instagram (Reels a mujeres 40-50, CDMX, Pumas/Liga MX)',
          'YouTube Shorts',
          'Google Ads ("resultado Pumas", "próximo partido Pumas")',
        ],
        actions: [
          'Videos de 15 s: "¿Pumas gana el sábado? Esto dicen los datos".',
          'Carrusel con tabla de la jornada y anuncio en Google hacia la landing.',
        ],
        kpis: [
          'Alcance: 185,000 personas (hipotético)',
          'Impresiones y ThruPlay: 38% (hipotético)',
          'CTR en frío: 1.6% (hipotético)',
        ],
      },
      {
        code: 'MOFU',
        name: 'Middle of Funnel · Confianza y Leads (Consideración)',
        matchPeriod: "Medio Tiempo (45')",
        objective: 'Ganar confianza frente al miedo al hackeo y captar datos de contacto (leads).',
        strategies: ['Branding', 'SEM', 'Landing page para captar leads'],
        media: ['Landing page Guía Pumas', 'Google Search', 'Tienda de apps (reseñas)', 'YouTube (demo 30 s)', 'Correo'],
        actions: [
          'Regalar la "Guía Pumas de la jornada" a cambio de correo o WhatsApp.',
          'Mostrar candado de seguridad (2 pasos, pago con banco), reseñas y demo del Modo Aprende.',
        ],
        kpis: [
          'Leads captados: 4,650 contactos (hipotético)',
          'Costo por lead (CPL): $39 MXN (hipotético)',
          'Tasa de registro en landing: 18.5% (hipotético)',
        ],
      },
      {
        code: 'BOFU',
        name: 'Bottom of Funnel · Pagar, quedarse y recomendar (Decisión $, Retención $, Fidelización $)',
        matchPeriod: "2T (46' - 90') + Post-partido (90'+)",
        objective: 'Cerrar el pago ($), demostrar que recupera lo que paga y activar referidos con su hijo.',
        strategies: [
          'Performance + Retargeting (Decisión $)',
          'Brandformance + Remarketing + Retargeting (Retención $)',
          'Brandformance + Retargeting + Referidos (Fidelización $)',
        ],
        media: ['App móvil', 'Anuncios de Retargeting', 'Correo semanal', 'WhatsApp Opt-in', 'Programa de referidos'],
        actions: [
          'Prueba gratis 7 días + 500 SportsPoints + registro en 3 pasos con su banco y límite de gasto.',
          'Alertas de Pumas, resumen mensual de gasto y Plan Familia con 1 mes gratis por referido (+18).',
        ],
        kpis: [
          'Conversiones ($): 1,520 altas activas (hipotético)',
          'Renovaciones ($): 62% retención a 30 días (hipotético)',
          'Referidos ($): 19% de clientas invitan · ROAS 2.8x (hipotético)',
        ],
      },
    ],
  },
};
