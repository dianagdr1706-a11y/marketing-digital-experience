export const VAR_REPLAYS = [
  {
    id: 'var-min-12',
    minute: "12'",
    stage: 'Reconocimiento',
    stageCode: 'TOF',
    hasMoney: false,
    title: 'Impacto en frío: descubre la marca con Pumas',
    strategy: 'Branding + Prospecting + SEM',
    channel: 'Facebook / Instagram Reel 9:16 + Google',
    verdict: 'JUGADA VÁLIDA · DESCUBRE LA MARCA (NO ES RN)',
    gabrielaQuote:
      '"¡Eso es de mis Pumas! ¿Qué app es esa? Siempre he querido entender las apuestas."',
    teacherCorrection:
      'Corrección de la maestra aplicada: "Descubres marcas, NO es RN". Reconocimiento es impacto en frío con Branding + Prospecting + SEM, no esperar a que reconozca su necesidad.',
    kpiNote: 'Alcance 185,000 · ThruPlay 38% · CTR 1.6% (hipotético)',
    schematicCapture: {
      surfaceTitle: 'Feed móvil · Video 15 s "¿Pumas gana el sábado?"',
      badge: 'TOFU · BRANDING + PROSPECTING + SEM',
      elements: [
        'Segmentación: mujeres 40-50, CDMX, afinidad Pumas y Liga MX',
        'Estética nocturna azul y oro sin venta agresiva',
        'Sello visible desde el cuadro 1: +18 · Juego responsable · Límite de gasto',
      ],
    },
    telestrator: {
      viewBox: '0 0 400 240',
      arrows: [
        { x1: 68, y1: 188, x2: 164, y2: 112, colorToken: '--st-team-gold', label: 'Gancho Pumas' },
        { x1: 210, y1: 112, x2: 312, y2: 72, colorToken: '--st-electric', label: 'Sello +18' },
      ],
      circles: [
        { cx: 176, cy: 106, r: 28, colorToken: '--st-team-gold' },
        { cx: 322, cy: 68, r: 22, colorToken: '--st-electric' },
      ],
      callout: {
        x: 196,
        y: 176,
        title: 'Interrupción en frío',
        detail: 'Gabriela no buscaba app de apuestas; entra por Pumas y datos claros.',
      },
    },
  },
  {
    id: 'var-min-38',
    minute: "38'",
    stage: 'Consideración',
    stageCode: 'MOF',
    hasMoney: false,
    title: 'Vestidor de confianza: validación en Google y captura de Lead',
    strategy: 'Branding + SEM + Landing page (captar leads)',
    channel: 'Google Search (SEM) + Landing Guía Pumas + Tienda de apps',
    verdict: 'JUGADA VÁLIDA · CONFIANZA Y LEAD CAPTADO',
    gabrielaQuote:
      '"¿Es segura? ¿No me van a hackear? ¿De verdad me enseña sin perder dinero?"',
    teacherCorrection:
      'Corrección de la maestra aplicada: en Consideración anotó "confianza" y tachó lo genérico; se usa Branding + SEM + Landing page con candado de seguridad y reseñas para captar el Lead.',
    kpiNote: 'CTR SEM 4.8% · Conversión a Lead 18.5% · CPL $39 MXN (hipotético)',
    schematicCapture: {
      surfaceTitle: 'Google SEM -> Landing "Guía Pumas de la jornada"',
      badge: 'MOFU · SEM + LANDING LEAD',
      elements: [
        'Demo de 30 s del Modo Aprende (apuestas simuladas sin dinero real)',
        'Seguridad visible: verificación en 2 pasos, pago con su banco y reseñas',
        'Formulario breve de Lead: correo o WhatsApp a cambio de la Guía Pumas',
      ],
    },
    telestrator: {
      viewBox: '0 0 400 240',
      arrows: [
        { x1: 58, y1: 68, x2: 178, y2: 68, colorToken: '--st-team-gold', label: 'Valida en Google' },
        { x1: 196, y1: 86, x2: 286, y2: 156, colorToken: '--st-electric', label: 'Deja Lead' },
      ],
      circles: [
        { cx: 188, cy: 68, r: 24, colorToken: '--st-team-gold' },
        { cx: 298, cy: 162, r: 26, colorToken: '--st-electric' },
      ],
      callout: {
        x: 68,
        y: 168,
        title: 'Barrera de hackeo resuelta',
        detail: 'Prueba social + Modo Aprende sin dinero convierten la duda en Lead.',
      },
    },
  },
  {
    id: 'var-min-54',
    minute: "54'",
    stage: 'Decisión ($)',
    stageCode: 'BOF',
    hasMoney: true,
    title: 'Remate al ángulo ($): prueba gratis, su banco y 500 SportsPoints',
    strategy: 'Performance + Retargeting',
    channel: 'Banner Retargeting + App móvil (registro en 3 pasos)',
    verdict: 'GOL CONFIRMADO ($) · CONVERSIÓN SEGURA',
    gabrielaQuote:
      '"Me da prueba gratis, pago con mi banco y me regala puntos. La pruebo."',
    teacherCorrection:
      'Corrección de la maestra aplicada: desde Decisión aparece "$" (dinero en juego); se reimpacta al lead con Retargeting y se cierra con Performance medible.',
    kpiNote: 'Conversión lead a alta 24% · CAC $310 MXN (hipotético)',
    schematicCapture: {
      surfaceTitle: 'Retargeting -> App móvil · Registro en 3 pasos ($)',
      badge: 'BOFU ($) · PERFORMANCE + RETARGETING',
      elements: [
        'Oferta directa al lead: prueba gratis 7 días + 500 SportsPoints',
        'Pago con TDC, débito, app del banco o NFC y precio claro ($49 MXN hipotético)',
        'Configuración obligatoria de límite de gasto + verificación +18',
      ],
    },
    telestrator: {
      viewBox: '0 0 400 240',
      arrows: [
        { x1: 64, y1: 158, x2: 188, y2: 102, colorToken: '--st-team-gold', label: 'Retargeting' },
        { x1: 210, y1: 96, x2: 326, y2: 64, colorToken: '--st-electric', label: 'Pago banco + 500 pts' },
      ],
      circles: [
        { cx: 198, cy: 98, r: 22, colorToken: '--st-team-gold' },
        { cx: 336, cy: 62, r: 28, colorToken: '--st-electric' },
      ],
      callout: {
        x: 148,
        y: 182,
        title: 'Dinero en juego ($)',
        detail: 'Rapidez en app + puntos + control presupuestal cierran la conversión.',
      },
    },
  },
  {
    id: 'var-min-76',
    minute: "76'",
    stage: 'Retención ($)',
    stageCode: 'RET',
    hasMoney: true,
    title: 'Control del partido ($): ahorrar tiempo y validar el gasto mensual',
    strategy: 'Brandformance + Remarketing + Retargeting',
    channel: 'App (push de Pumas) + Correo semanal + WhatsApp + Soporte',
    verdict: 'JUGADA VÁLIDA ($) · RECUPERA LO QUE PAGA',
    gabrielaQuote:
      '"¿Estoy recuperando lo que pago? Me ahorra tiempo y ya entiendo la jornada."',
    teacherCorrection:
      'Corrección de la maestra aplicada: Retención lleva "$" porque el cliente evalúa si recupera su pago; se sostiene con Brandformance + Remarketing + Retargeting.',
    kpiNote: 'Apertura email 42% · Retención 30 días 62% (hipotético)',
    schematicCapture: {
      surfaceTitle: 'Correo semanal "Tu resumen" + Alertas de Pumas ($)',
      badge: 'RETENCIÓN ($) · BRANDFORMANCE + REMARKETING',
      elements: [
        'Alertas personalizadas antes de cada partido de Pumas',
        'Resumen mensual de gasto vs límite definido por Gabriela (80/20)',
        'Remarketing por correo para reactivar si baja la frecuencia de uso',
      ],
    },
    telestrator: {
      viewBox: '0 0 400 240',
      arrows: [
        { x1: 86, y1: 84, x2: 204, y2: 120, colorToken: '--st-team-gold', label: 'Alertas Pumas' },
        { x1: 224, y1: 126, x2: 326, y2: 126, colorToken: '--st-electric', label: 'Resumen gasto' },
      ],
      circles: [
        { cx: 210, cy: 122, r: 24, colorToken: '--st-team-gold' },
        { cx: 338, cy: 126, r: 24, colorToken: '--st-electric' },
      ],
      callout: {
        x: 68,
        y: 184,
        title: 'Fiel por costumbre',
        detail: 'Si la app le ahorra tiempo y cuida su gasto, no cambia de marca.',
      },
    },
  },
  {
    id: 'var-min-90',
    minute: "90'+",
    stage: 'Fidelización ($)',
    stageCode: 'RET',
    hasMoney: true,
    title: 'Tiempo agregado ($): canje de SportsPoints y referido a su hijo',
    strategy: 'Brandformance + Retargeting + Referidos',
    channel: 'App (SportsPoints) + WhatsApp + Programa Plan Familia',
    verdict: 'CAMPEONATO ($) · RECOMENDACIÓN FAMILIAR',
    gabrielaQuote:
      '"Nunca me ha fallado. Se la paso a mi hijo y me quedo con mis puntos."',
    teacherCorrection:
      'Corrección de la maestra aplicada: Fidelización lleva "$" (recompra + LTV) y combina Brandformance + Retargeting + Referidos.',
    kpiNote: 'Tasa de referido 19% · 1 mes gratis por invitado (hipotético)',
    schematicCapture: {
      surfaceTitle: 'Plan Familia + SportsPoints canjeables ($)',
      badge: 'FIDELIZACIÓN ($) · REFERIDOS + LEALTAD',
      elements: [
        'Canje de SportsPoints por meses premium (misma lógica que Sam\'s y BBVA)',
        'Enlace de referido enviado por WhatsApp a su hijo de 21 años (+18)',
        'Recompensa por permanencia + acceso a Plan Familia ($79 MXN hipotético)',
      ],
    },
    telestrator: {
      viewBox: '0 0 400 240',
      arrows: [
        { x1: 72, y1: 112, x2: 192, y2: 112, colorToken: '--st-team-gold', label: 'SportsPoints' },
        { x1: 214, y1: 112, x2: 322, y2: 166, colorToken: '--st-electric', label: 'Invita a su hijo' },
      ],
      circles: [
        { cx: 202, cy: 112, r: 24, colorToken: '--st-team-gold' },
        { cx: 332, cy: 170, r: 26, colorToken: '--st-electric' },
      ],
      callout: {
        x: 68,
        y: 184,
        title: 'Embajadora orgánica',
        detail: 'Puntos + Plan Familia convierten confianza sostenida en referidos.',
      },
    },
  },
];
