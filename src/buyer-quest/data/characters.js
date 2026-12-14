/**
 * Catálogo de 6 personajes jugables para Buyer Quest.
 * Español de México, fiel a los apuntes reales de clase (Caso Gabriela, Axel y Claudia/Vans).
 * Regla SportsTech: aviso +18, juego responsable y límite de gasto siempre presentes.
 * Sin escudos, logos ni fotos oficiales de Pumas, Liga MX o jugadores.
 */

export const CHARACTERS = [
  {
    id: 'gabriela',
    name: 'Gabriela Montes de Oca Gómez',
    nickname: 'La aficionada funcional y precavida',
    role: 'Profesora universitaria de Marketing Digital (UPIICSA, IPN) y ama de casa',
    age: 45,
    product: 'SportsTech (app de análisis deportivo y Modo Aprende para pronósticos +18)',
    tag: 'Modo Maestra · Caso Real',
    brief:
      'Profesora de Marketing Digital (45 años, egresada de la UNAM Prepa 2 y con maestría en Marketing Digital), "mujer funcional" que resuelve todo rápido. Aficionada de corazón a Pumas, sigue la Liga MX y vive con su hijo de 21 años, a quien podría referir en un Plan Familia. Gasta aprox. $20,000 MXN al mes (80% lo decide ella, 20% para su familia), paga con TDC, débito, app bancaria y NFC, y ama los puntos (Sam\'s, BBVA). Nunca ha apostado en apps porque no sabe y le teme al hackeo, pero sí lo intentaría con Modo Aprende, seguridad verificable y límite de gasto. Aviso: SportsTech es exclusivo +18, promueve juego responsable y permite fijar un límite de gasto mensual.',
    responsibleGamingNotice:
      'Plataforma exclusiva +18 · Juego responsable: SportsTech incluye Modo Aprende sin dinero real y límite de gasto mensual configurable.',
    avatarPalette: {
      skin: '#d9a98b',
      hair: '#3a2920',
      outfit: '#0f3466',
      accent: '#d4a437',
      accessory: 'lentes-editorial',
    },
    secrets: [
      {
        id: 'gab-sec-1',
        title: 'Nunca ha apostado porque no sabe, pero sí estaría dispuesta',
        clue: 'Indaga en sus objeciones al producto sin presionarla ni juzgarla.',
        category: 'objeciones',
        points: 15,
        unlockedText:
          'Nunca he apostado en apps porque no sé cómo funciona y me cuesta entenderlo, pero sí estaría dispuesta a probar en un partido de Pumas si hubiera un Modo Aprende sin arriesgar dinero al principio y con límite de gasto mensual.',
      },
      {
        id: 'gab-sec-2',
        title: 'Hijo de 21 años: su mayor motivación y potencial referido',
        clue: 'Pregunta por su familia, sus miedos personales o con quién comparte el fútbol.',
        category: 'diaADia',
        points: 15,
        unlockedText:
          'Vivo con mi hijo de 21 años, que todavía depende de mí (le compro su comida y sus playeras). Mi mayor miedo personal es que le pase algo o no dejarlo listo para el mundo; si una app me funciona y es segura, se la paso a él en un Plan Familia.',
      },
      {
        id: 'gab-sec-3',
        title: 'Miedo real a ser hackeada y desconfianza a marcas nuevas',
        clue: 'Repregunta "¿por qué?" cuando hable de seguridad o marcas nuevas.',
        category: 'miedos',
        points: 15,
        unlockedText:
          'Es muy difícil que una marca nueva me genere confianza porque me da pavor ser hackeada y que me roben mis datos bancarios. Solo entro si veo verificación en dos pasos, pago directo con mi banco y reseñas reales.',
      },
      {
        id: 'gab-sec-4',
        title: 'Administra bien su dinero (80/20) y ama los puntos tipo BBVA y Sam\'s',
        clue: 'Explora sus hábitos de compra, pagos y programas de lealtad.',
        category: 'habitosCompra',
        points: 15,
        unlockedText:
          'Gasto alrededor de $20,000 MXN al mes —aunque me cuesta calcularlo exacto—; dispongo del 80% y el 20% va a mi familia. Casi nunca traigo efectivo: pago con tarjeta, app bancaria y NFC, y me encantan los puntos de BBVA, Sam\'s y los cupones.',
      },
    ],
    contradiction: {
      id: 'gab-contra-1',
      claimA:
        'En una parte dice que casi no le importan las marcas ni los cosméticos y que desconfía de probar marcas nuevas.',
      claimB:
        'En realidad difícilmente cambia de marca (compra siempre lo mismo en los mismos sitios por costumbre y confianza) y sí cuida su piel con lo básico como Bissú.',
      resolution:
        'No es fiel por amor a la marca, sino por confianza y costumbre; y en cuidado personal usa lo básico sin ser fan del maquillaje. Si SportsTech logra cruzar la barrera de confianza inicial, se vuelve usuaria recurrente fiel.',
      category: 'marcas',
    },
    buyerTarget: {
      perfil:
        'Profesionista, profesora (UPIICSA, IPN) y ama de casa. Mujer funcional que resuelve todo rápido, aficionada de Pumas y usuaria intensiva de apps y banca digital.',
      demograficos:
        '45 años · CDMX · egresada de la UNAM (Prepa 2) con maestría en Marketing Digital · madre de un hijo de 21 años que depende de ella · gasto mensual aprox. $20,000 MXN (80% propio, 20% familia).',
      caracteristicas:
        'Práctica, selectiva, responsable, cautelosa y buena administradora; bebedora social moderada, no le gustan multitudes, conciertos ni alacranes. Intereses: Pumas, Liga MX, estadio, ejercicio, pan, pozole de Toño House y La Arrolladora.',
      habitosCompra:
        'Compras rápidas y repetidas en los mismos lugares; busca ofertas, cupones y puntos (Sam\'s, BBVA); paga con 1 TDC, 1 débito, app bancaria y NFC casi sin efectivo; compra proteína constantemente; prefiere apps móviles a web.',
      procesoDecision:
        'Detecta necesidad -> investiga -> revisa reputación y seguridad -> compara beneficios, promociones y fecha de entrega -> compra solo si confía -> repite con la misma marca.',
      marcas:
        'Pumas UNAM, BBVA (puntos), Sam\'s Club, Bissú (skincare básico), Pozolería Toño House; fiel por confianza y costumbre a comercios conocidos.',
      retos:
        'Estar informada de la jornada sin perder tiempo, entender las apuestas antes de arriesgar dinero, usar herramientas digitales seguras y equilibrar trabajo, casa e hijo.',
      miedos:
        'Personales: que le pase algo a su hijo, enfermarse y no poder trabajar, depender de él o no dejarlo listo para el mundo. De compra: ser hackeada, marcas nuevas sin reputación, fechas de entrega difíciles y "no saber" apostar.',
      metas:
        'Mantener su independencia y salud, asegurar el futuro y libertad de su hijo, disfrutar a Pumas y los partidos, comer bien sin engordar y que su dinero rinda.',
      objeciones:
        'Nunca ha apostado porque no sabe y le teme al hackeo. SportsTech le ayuda con datos de Pumas en app, Modo Aprende sin dinero real, verificación en 2 pasos, pago con su banco, límite de gasto (+18 juego responsable) y SportsPoints.',
    },
    idealInsight:
      'Quiero vivir los partidos de mis Pumas con más emoción y aprender de esto de las apuestas, pero sin poner en riesgo mi dinero ni mis datos, y sin perder tiempo.',
    idealStrategies: {
      reconocimiento: ['branding', 'prospecting', 'sem'],
      consideracion: ['branding', 'sem', 'leads'],
      decision: ['performance', 'retargeting'],
      retencion: ['brandformance', 'remarketing', 'retargeting'],
      fidelizacion: ['brandformance', 'retargeting', 'referidos'],
    },
    idealFunnel: {
      tofu: {
        strategies: ['Branding', 'Prospecting', 'SEM'],
        media: ['Instagram Reels', 'Facebook', 'YouTube Shorts', 'Google Ads'],
        actions: [
          'Videos cortos de 15 s: "¿Pumas gana el sábado? Esto dicen los datos" segmentados a mujeres 40-50 en CDMX (+18 juego responsable).',
          'Anuncios SEM para búsquedas de resultados y próximo partido de Pumas.',
        ],
        kpi: 'Alcance, impresiones, CTR y tráfico a la landing',
      },
      mofu: {
        strategies: ['Branding', 'SEM', 'Leads'],
        media: ['Google Ads', 'Landing page', 'Tienda de apps (reseñas)', 'YouTube'],
        actions: [
          'Captar lead regalando "La guía Pumas de la jornada" en landing con candado de seguridad, verificación en 2 pasos y demo de 30 s del Modo Aprende.',
          'Mostrar reseñas reales y pago protegido con su banco.',
        ],
        kpi: 'Leads captados, costo por lead (CPL) y tasa de registro',
      },
      bofu: {
        strategies: ['Performance', 'Retargeting', 'Brandformance', 'Remarketing', 'Referidos'],
        media: ['App móvil', 'Meta Retargeting', 'Correo electrónico', 'WhatsApp'],
        actions: [
          'Retargeting a leads: "Tu prueba gratis de 7 días te espera + 500 SportsPoints" con límite de gasto mensual configurable.',
          'Remarketing semanal "Tu resumen de Pumas y gasto" + Plan Familia de referidos (1 mes gratis al invitar a su hijo +18).',
        ],
        kpi: 'Conversiones ($), renovaciones, usuarios activos y referidos',
      },
    },
    responses: {
      demograficos: {
        surface:
          'Soy Gabriela Montes de Oca, tengo 45 años y soy profesora de Marketing Digital en UPIICSA (IPN), además de llevar mi casa.',
        deep:
          'Estudié desde Prepa 2 en la UNAM —de ahí mi amor por Pumas— e hice mi maestría en Marketing Digital. Vivo en CDMX con mi hijo de 21 años, que todavía depende de mí, y me considero una mujer funcional que resuelve todo rápido.',
        followUpTrigger: ['hijo', 'unam', 'pumas', 'prepa', 'familia'],
        expression: 'comoda',
      },
      diaADia: {
        surface:
          'Entre clases, la casa y el ejercicio ando corriendo; hago mis compras rápidas y casi todo desde el celular.',
        deep:
          'Me mantengo bastante informada de la Liga MX y las fechas de Pumas, voy al estadio cuando puedo y los fines de semana comparto tiempo con mi hijo de 21 años —hasta su comida y sus playeras le veo—. Eso sí, odio las multitudes y los conciertos.',
        followUpTrigger: ['hijo', 'estadio', 'pumas', 'rutina', 'celular'],
        expression: 'entusiasmada',
      },
      metas: {
        surface:
          'Quiero mantener mi salud, mi independencia y disfrutar a mis Pumas sin perder tiempo.',
        deep:
          'Lo que más quiero en la vida es dejar listo y libre a mi hijo, que mi dinero rinda bien, hacer ejercicio —y comer pan y pozole de Toño House sin engordar— y vivir los partidos con más análisis sin arriesgar mi patrimonio.',
        followUpTrigger: ['hijo', 'independencia', 'dinero', 'pumas', 'salud'],
        expression: 'entusiasmada',
      },
      retos: {
        surface:
          'El tiempo nunca sobra y muchas apps deportivas se sienten confusas o poco claras.',
        deep:
          'Necesito consultar la jornada y estadísticas rápido desde una app móvil, sin perder tiempo en páginas web lentas, y entender cómo funcionan las apuestas antes de arriesgar un solo peso.',
        followUpTrigger: ['app', 'tiempo', 'jornada', 'entender', 'apuestas'],
        expression: 'dudosa',
      },
      miedos: {
        surface:
          'En compras digitales me frena mucho la inseguridad; es muy difícil que una marca nueva me genere confianza.',
        deep:
          'Me da pavor ser hackeada y que me roben mis datos bancarios. Y en lo personal, lo que pienso antes de dormir es que le pase algo a mi hijo, enfermarme y no poder trabajar o volverme vieja y dependiente de él.',
        followUpTrigger: ['hackeo', 'hijo', 'enfermarme', 'confianza', 'datos'],
        expression: 'evasiva',
      },
      habitosCompra: {
        surface:
          'Hago compras rápidas, pago con tarjeta o app bancaria y casi nunca traigo efectivo.',
        deep:
          'Gasto alrededor de $20,000 MXN al mes —aunque me cuesta calcularlo exacto—; dispongo del 80% y el 20% va a mi familia. Tengo una tarjeta de crédito, una de débito y uso NFC, nada de tarjetas departamentales. Compro proteína seguido, amo los puntos de BBVA, Sam\'s y cupones, y en compras en línea siempre reviso la fecha de entrega porque trabajando cuesta recoger paquetes.',
        followUpTrigger: ['dinero', 'puntos', 'tarjeta', 'entrega', 'proteína'],
        expression: 'comoda',
      },
      procesoDecision: {
        surface:
          'Investigo primero en Google, reviso reputación y comparo beneficios antes de decidir.',
        deep:
          'Si no reconozco la marca, necesito ver reseñas reales, seguridad visible, pago con mi banco y una prueba gratis o guía previa; si cumple y me ahorra tiempo, entonces sí me quedo.',
        followUpTrigger: ['google', 'reseñas', 'prueba', 'banco', 'seguridad'],
        expression: 'comoda',
      },
      medios: {
        surface:
          'Prefiero apps móviles sobre la web; reviso noticias, Google, Facebook, Instagram y YouTube.',
        deep:
          'Veo reels y videos cortos cuando sigo la jornada de Pumas, busco resultados en Google y para seguimiento serio sí reviso mi correo electrónico y WhatsApp.',
        followUpTrigger: ['reels', 'google', 'apps', 'correo', 'whatsapp'],
        expression: 'comoda',
      },
      marcas: {
        surface:
          'La verdad no soy fan obsesiva de marcas ni de maquillaje; voy a lo práctico.',
        deep:
          'Aunque pensándolo bien, difícilmente cambio de marca: compro siempre en los mismos sitios por confianza y costumbre —BBVA por puntos, Sam\'s Club, Pozolería Toño House, Pumas UNAM— y en skincare uso lo básico de Bissú porque ya lo conozco.',
        followUpTrigger: ['cosméticos', 'bissú', 'bbva', 'sams', 'costumbre'],
        expression: 'dudosa',
      },
      objeciones: {
        surface:
          'Nunca he apostado en aplicaciones porque no sé cómo hacerlo y siento que me cuesta.',
        deep:
          'No estoy cerrada: sí estaría dispuesta a apostar en un partido de Pumas si la app es +18 con juego responsable, tiene un Modo Aprende sin dinero real para entender con datos, seguridad bancaria y un límite de gasto mensual que yo ponga.',
        followUpTrigger: ['apostar', 'aprende', 'límite', 'seguridad', 'pumas'],
        expression: 'dudosa',
      },
    },
  },

  {
    id: 'axel',
    name: 'Axel',
    nickname: 'El apostador analítico',
    role: 'Analista financiero y usuario recurrente de apps deportivas',
    age: 29,
    product: 'SportsTech (app de análisis deportivo y pronósticos +18)',
    tag: 'Contraste SportsTech · Caso Clase',
    brief:
      'El perfil contraste de Gabriela en el caso SportsTech de clase: analista financiero de 29 años que ya usa dos apps tipo Caliente los fines de semana. Busca momios competitivos, estadísticas avanzadas en vivo y velocidad; su principal objeción son los límites bajos de retiro y la latencia en partidos en directo. Aviso: SportsTech es exclusivo +18, promueve juego responsable y permite fijar límite de gasto personal.',
    responsibleGamingNotice:
      'Plataforma exclusiva +18 · Juego responsable: incluye tablero de control de bankroll y límite de gasto configurable.',
    avatarPalette: {
      skin: '#c99776',
      hair: '#1f2329',
      outfit: '#1b4f96',
      accent: '#39e58c',
      accessory: 'audifonos-estudio',
    },
    secrets: [
      {
        id: 'axel-sec-1',
        title: 'Abandona apps por latencia de 3 segundos en vivo',
        clue: 'Pregunta qué lo frustra o lo hace cambiar de app en medio de un partido.',
        category: 'retos',
        points: 15,
        unlockedText:
          'Si la app tarda más de tres segundos en actualizar el momio en vivo o se traba al minuto 70, la cierro y me paso a la competencia en ese instante.',
      },
      {
        id: 'axel-sec-2',
        title: 'Lleva su bankroll y límite de gasto en Excel',
        clue: 'Profundiza en sus hábitos de consumo y control de presupuesto.',
        category: 'habitosCompra',
        points: 15,
        unlockedText:
          'Registro cada jugada en Excel con mi límite mensual estricto. Si SportsTech me diera dashboard de rendimiento y alerta de bankroll, ahorraría horas cada jornada.',
      },
      {
        id: 'axel-sec-3',
        title: 'Administra un grupo de 40 amigos en Telegram',
        clue: 'Explora los medios y comunidades donde comparte datos.',
        category: 'medios',
        points: 15,
        unlockedText:
          'Administro un grupo de Telegram con 40 amigos de la oficina y la facultad. Cuando una app paga rápido vía SPEI y trae buenos datos, les paso mi código de referido.',
      },
    ],
    contradiction: {
      id: 'axel-contra-1',
      claimA:
        'Asegura que sus decisiones son 100% frías, matemáticas y basadas únicamente en estadística esperada.',
      claimB:
        'Reconoce que cuando juega su equipo favorito en clásicos nocturnos, entra por corazonada y luego se arrepiente si no activó su límite de gasto.',
      resolution:
        'Incluso el perfil más analítico necesita herramientas visibles de autocontrol (+18 juego responsable), comunicadas como gestión profesional de bankroll.',
      category: 'procesoDecision',
    },
    buyerTarget: {
      perfil:
        'Analista financiero de 29 años, usuario digital avanzado y apostador deportivo recurrente que compara momios y estadísticas.',
      demograficos:
        '29 años · CDMX/Monterrey · soltero · analista financiero en fintech · alto manejo digital e ingreso medio-alto.',
      caracteristicas:
        'Analítico, impaciente con apps lentas, competitivo y disciplinado con datos. Intereses: Liga MX, Premier League, NFL, estadística deportiva y finanzas.',
      habitosCompra:
        'Compara cuotas entre 2 o 3 apps antes de cada jornada, paga y retira por SPEI y controla su bankroll con límite mensual en Excel.',
      procesoDecision:
        'Descubre comparativa en X/YouTube -> busca en Google -> verifica velocidad de la app y tiempos de retiro SPEI -> prueba con bono claro -> compara rendimiento.',
      marcas:
        'Apps fintech con SPEI inmediato, Sofascore, FBref y casas con buena liquidez y cero spam.',
      retos:
        'Latencia en partidos en vivo, apps saturadas de banners y tener que brincar entre 3 plataformas para ver datos y cuotas.',
      miedos:
        'Que le congelen retiros, límites bajos arbitrarios sin aviso y perder disciplina en partidos emocionales.',
      metas:
        'Optimizar tiempo de análisis, encontrar mejores cuotas y gestionar su presupuesto deportivo de forma responsable y medible.',
      objeciones:
        'Teme que SportsTech sea demasiado básica para usuarios avanzados o que ponga límites bajos de retiro; se convence con velocidad, datos en vivo y reglas transparentes (+18).',
    },
    idealInsight:
      'Quiero analizar estadísticas en vivo y aprovechar mejores cuotas en segundos, pero me frustra que las apps se traben o pongan límites bajos sin explicación.',
    idealStrategies: {
      reconocimiento: ['branding', 'prospecting', 'sem'],
      consideracion: ['branding', 'sem', 'leads'],
      decision: ['performance', 'retargeting'],
      retencion: ['brandformance', 'remarketing', 'retargeting'],
      fidelizacion: ['brandformance', 'retargeting', 'referidos'],
    },
    idealFunnel: {
      tofu: {
        strategies: ['Branding', 'Prospecting', 'SEM'],
        media: ['X Ads', 'YouTube', 'Google Ads'],
        actions: [
          'Clips comparativos de velocidad de actualización de datos y xG en vivo (+18 juego responsable).',
          'SEM para búsquedas de estadísticas en vivo y comparador de momios.',
        ],
        kpi: 'Alcance en audiencias lookalike, CTR y tráfico',
      },
      mofu: {
        strategies: ['Branding', 'SEM', 'Leads'],
        media: ['Google Search', 'Landing comparativa', 'YouTube'],
        actions: [
          'Landing con demo interactiva del tablero de métricas y calculadora de límite de gasto a cambio de correo/WhatsApp (lead).',
          'Transparencia en tiempos de retiro SPEI y reglas de cuenta.',
        ],
        kpi: 'Leads verificados +18 y CPL',
      },
      bofu: {
        strategies: ['Performance', 'Retargeting', 'Brandformance', 'Remarketing', 'Referidos'],
        media: ['App Retargeting', 'Correo electrónico', 'Telegram/WhatsApp'],
        actions: [
          'Retargeting destacando retiros SPEI sin fricción y baja latencia.',
          'Remarketing con reporte semanal de bankroll y referidos para su grupo de Telegram.',
        ],
        kpi: 'Conversiones ($), recurrencia semanal y referidos',
      },
    },
    responses: {
      demograficos: {
        surface: 'Soy Axel, tengo 29 años y trabajo como analista financiero en una fintech.',
        deep:
          'Entre semana armo modelos de riesgo y los fines de semana aplico esa misma disciplina estadística a la Liga MX y la NFL.',
        followUpTrigger: ['fintech', 'datos', 'modelos', 'nfl'],
        expression: 'comoda',
      },
      diaADia: {
        surface:
          'Trabajo frente a tres monitores y los sábados preparo mis notas de la jornada desde temprano.',
        deep:
          'Mientras veo el partido tengo el celular con estadísticas en vivo y mi hoja de cálculo abierta para no salirme de mi límite mensual.',
        followUpTrigger: ['monitores', 'celular', 'excel', 'límite'],
        expression: 'entusiasmada',
      },
      metas: {
        surface: 'Busco una app rápida con buenas cuotas y estadísticas avanzadas en un solo lugar.',
        deep:
          'Quiero dejar de saltar entre tres plataformas: ver datos en vivo, detectar valor y tener historial claro de mi bankroll sin perder segundos.',
        followUpTrigger: ['estadísticas', 'bankroll', 'cuotas', 'rápida'],
        expression: 'entusiasmada',
      },
      retos: {
        surface: 'Casi todas las apps deportivas se congelan justo cuando hay un penal o un gol.',
        deep:
          'Si la app tarda más de tres segundos en actualizar el momio en vivo, la cierro y me voy a la competencia. Además odio los menús llenos de banners.',
        followUpTrigger: ['segundos', 'latencia', 'vivo', 'banners'],
        expression: 'dudosa',
      },
      miedos: {
        surface: 'Me frena que pongan trabas para retirar o cambien límites sin avisar.',
        deep:
          'He visto apps que congelan retiros por días con excusas absurdas. Necesito retiros SPEI rápidos, reglas públicas y control real.',
        followUpTrigger: ['spei', 'retiros', 'límites', 'reglas'],
        expression: 'evasiva',
      },
      habitosCompra: {
        surface: 'Siempre comparo entre dos apps antes de participar en cada jornada.',
        deep:
          'Llevo mi bankroll en Excel con un límite mensual fijo de juego responsable. Si la plataforma me diera ese dashboard automático, me ahorraría horas.',
        followUpTrigger: ['excel', 'bankroll', 'límite', 'comparo'],
        expression: 'comoda',
      },
      procesoDecision: {
        surface: 'Decido totalmente con números fríos y valor esperado, cero corazonadas.',
        deep:
          'Bueno, te confieso que en clásicos nocturnos de mi equipo a veces me gana la emoción y entro sin calcular bien. Por eso agradezco un límite de gasto automático.',
        followUpTrigger: ['emoción', 'clásicos', 'números', 'tope'],
        expression: 'dudosa',
      },
      medios: {
        surface: 'Uso mucho X, YouTube de estadística y podcasts deportivos.',
        deep:
          'También administro un grupo de Telegram con 40 amigos de la oficina y la facultad; si una plataforma paga rápido y trae buenos datos, ahí paso mi link de referido.',
        followUpTrigger: ['telegram', 'amigos', 'twitter', 'referido'],
        expression: 'entusiasmada',
      },
      marcas: {
        surface: 'Prefiero apps limpias tipo fintech y plataformas serias de estadística.',
        deep:
          'Uso Sofascore para alertas, bancos con SPEI inmediato y odio las marcas que me llenan el correo de spam.',
        followUpTrigger: ['sofascore', 'fintech', 'spei', 'spam'],
        expression: 'comoda',
      },
      objeciones: {
        surface: 'Siento que muchas apps nuevas son muy básicas y ponen límites de retiro muy bajos.',
        deep:
          'Si SportsTech demuestra baja latencia, estadísticas avanzadas y retiros transparentes manteniendo el enfoque +18 de juego responsable, le doy una prueba.',
        followUpTrigger: ['límites', 'velocidad', 'avanzadas', 'prueba'],
        expression: 'dudosa',
      },
    },
  },

  {
    id: 'claudia',
    name: 'Claudia',
    nickname: 'La creativa urbana del caso Vans',
    role: 'Estudiante universitaria de Diseño y Comunicación',
    age: 21,
    product: 'Vans (calzado urbano y ediciones limitadas)',
    tag: 'Caso de Clase · Vans',
    brief:
      'El caso Vans que ya conocen en clase: estudiante universitaria creativa, fan de la música indie, conciertos y diseño urbano. Busca identidad auténtica y pertenencia a una comunidad sin sentirse "uniformada", aunque cae en contradicción con las ediciones limitadas que descubre en Reels y TikTok.',
    avatarPalette: {
      skin: '#e0b394',
      hair: '#2b1e1a',
      outfit: '#262422',
      accent: '#b8242a',
      accessory: 'tote-canvas',
    },
    secrets: [
      {
        id: 'cla-sec-1',
        title: 'Compra ediciones limitadas el mismo día por miedo a quedarse sin talla',
        clue: 'Indaga cómo decide cuando sale una colaboración artística.',
        category: 'procesoDecision',
        points: 15,
        unlockedText:
          'Cuando sale una colaboración con una banda o ilustrador que admiro y dicen que hay pocas piezas, la aparto ese mismo día aunque no planeaba gastar.',
      },
      {
        id: 'cla-sec-2',
        title: 'Usa sus tenis como carta de identidad en la facultad',
        clue: 'Repregunta por qué le importa tanto qué trae puesto en el día a día.',
        category: 'metas',
        points: 15,
        unlockedText:
          'Mis tenis son mi carta de presentación en el patio de la facultad y en tocadas: quiero reflejar criterio creativo y pertenecer a mi escena sin parecer anuncio.',
      },
      {
        id: 'cla-sec-3',
        title: 'Se prueba talla en plaza y compra en línea con cupón estudiantil',
        clue: 'Pregunta cómo combina tienda física y compras digitales.',
        category: 'habitosCompra',
        points: 15,
        unlockedText:
          'Casi siempre me mido el modelo en tienda física para confirmar número y luego compro en la tienda oficial en línea cuando hay envío gratis o descuento universitario.',
      },
    ],
    contradiction: {
      id: 'cla-contra-1',
      claimA:
        'Afirma que no sigue tendencias ni se deja influenciar por publicidad o creadores en redes.',
      claimB:
        'Admite que sus últimos dos pares de edición limitada los descubrió justamente en Instagram Reels y TikTok de bandas e ilustradores.',
      resolution:
        'Rechaza la publicidad corporativa obvia, pero responde con fuerza al contenido cultural auténtico, colaboraciones artísticas y acceso anticipado.',
      category: 'medios',
    },
    buyerTarget: {
      perfil:
        'Estudiante universitaria creativa (21 años), caminante urbana y fan de música indie que busca identidad y comunidad.',
      demograficos:
        '21 años · CDMX/Guadalajara · estudiante de Diseño y Comunicación · ingresos limitados complementados con ilustraciones freelance.',
      caracteristicas:
        'Auténtica, visual, social en su escena, sensible al diseño y al precio. Intereses: música indie, conciertos, ilustración, skate y moda vintage.',
      habitosCompra:
        'Ahorra de trabajos freelance, se mide tallas en plaza física y compra en línea con envío gratis o cupón estudiantil; 2 pares al año.',
      procesoDecision:
        'Descubre edición en Reels/TikTok -> revisa fotos de uso real -> pregunta a sus amigas -> confirma talla -> compra en línea oficial.',
      marcas:
        'Vans, marcas locales de ilustración, tiendas vintage y plataformas musicales independientes.',
      retos:
        'Las ediciones especiales se agotan en horas y la reventa duplica precios; duda si la talla en línea viene exacta.',
      miedos:
        'Verse igual a todo mundo, caer en páginas con clones pirata o gastar su ahorro en un par incómodo para caminar diario.',
      metas:
        'Expresar estilo propio, pertenecer a una comunidad creativa y tener tenis duraderos para la facultad y conciertos.',
      objeciones:
        'Que el modelo esté demasiado masificado o que la suela no justifique el precio; Vans responde con drops exclusivos, guía de tallas y comunidad artística.',
    },
    idealInsight:
      'Quiero tenis originales que expresen mi estilo creativo sin gastar de más, pero me da miedo que se agote mi talla o caer en imitaciones.',
    idealStrategies: {
      reconocimiento: ['branding', 'prospecting', 'sem'],
      consideracion: ['branding', 'sem', 'leads'],
      decision: ['performance', 'retargeting'],
      retencion: ['brandformance', 'remarketing', 'retargeting'],
      fidelizacion: ['brandformance', 'retargeting', 'referidos'],
    },
    idealFunnel: {
      tofu: {
        strategies: ['Branding', 'Prospecting', 'SEM'],
        media: ['Instagram Reels', 'TikTok', 'Google Ads'],
        actions: [
          'Mini-documentales de bandas e ilustradores locales usando la colección.',
          'Prospecting a intereses de diseño, música indie y cultura skate.',
        ],
        kpi: 'Alcance, guardados, compartidos y CTR',
      },
      mofu: {
        strategies: ['Branding', 'SEM', 'Leads'],
        media: ['Landing de acceso anticipado', 'Google Search', 'Pinterest'],
        actions: [
          'Lista VIP de acceso anticipado a drops con correo universitario (captación de lead) + guía verificada de tallas.',
          'SEM para búsquedas de modelos clásicos y tienda oficial.',
        ],
        kpi: 'Leads en lista VIP y costo por lead',
      },
      bofu: {
        strategies: ['Performance', 'Retargeting', 'Brandformance', 'Remarketing', 'Referidos'],
        media: ['Meta Retargeting', 'Correo electrónico', 'Tienda oficial'],
        actions: [
          'Retargeting dinámico con alerta de pocas piezas en su talla y envío gratis.',
          'Remarketing de cuidado de calzado y programa de referidos con cupón para amigas.',
        ],
        kpi: 'Conversiones ($), recompra y referidos',
      },
    },
    responses: {
      demograficos: {
        surface: 'Soy Claudia, tengo 21 años y estudio Diseño y Comunicación Visual.',
        deep:
          'También hago ilustraciones freelance los fines de semana para pagar mis tocadas y darme mis gustos sin depender todo de mis papás.',
        followUpTrigger: ['freelance', 'diseño', 'tocadas', 'papás'],
        expression: 'comoda',
      },
      diaADia: {
        surface: 'Camino muchísimo entre la facultad, el transporte, cafés y talleres con mis amigas.',
        deep:
          'Necesito tenis que aguanten caminar kilómetros toda la semana y rematar en un concierto el viernes sin destrozarse.',
        followUpTrigger: ['caminar', 'concierto', 'amigas', 'aguanten'],
        expression: 'entusiasmada',
      },
      metas: {
        surface: 'Busco ropa y tenis cómodos que de verdad reflejen quién soy.',
        deep:
          'Mis tenis son como mi firma visual en la facultad: quiero conectar con gente de mi misma vibra creativa sin sentirme un anuncio caminando.',
        followUpTrigger: ['firma', 'facultad', 'creativa', 'comunidad'],
        expression: 'entusiasmada',
      },
      retos: {
        surface: 'Las ediciones que me gustan se acaban rapidísimo o suben demasiado.',
        deep:
          'Me frustra llegar tarde a un lanzamiento y verlo al doble en reventa, o no estar segura si mi número viene amplio al pedir en línea.',
        followUpTrigger: ['reventa', 'talla', 'lanzamiento', 'precio'],
        expression: 'dudosa',
      },
      miedos: {
        surface: 'No quiero gastar mi quincena en algo que salga corriente o que todos traigan igual.',
        deep:
          'También me da mucho miedo caer en páginas falsas que venden clones idénticos en foto pero de pésima calidad.',
        followUpTrigger: ['clones', 'falsas', 'ahorro', 'pirata'],
        expression: 'evasiva',
      },
      habitosCompra: {
        surface: 'Compro tenis unas dos veces al año cuando ahorro de mis proyectos.',
        deep:
          'Casi siempre me mido el par en plaza física para confirmar mi talla y luego lo pido en la tienda oficial en línea con envío gratis o descuento universitario.',
        followUpTrigger: ['plaza', 'talla', 'envío', 'descuento'],
        expression: 'comoda',
      },
      procesoDecision: {
        surface: 'Lo pienso con calma y veo que combine con lo que ya tengo.',
        deep:
          'Bueno, menos cuando sale una colaboración limitada con un artista que admiro: ahí sí me entra el miedo de quedarme sin mi número y lo aparto el mismo día.',
        followUpTrigger: ['colaboración', 'artista', 'limitada', 'mismo día'],
        expression: 'entusiasmada',
      },
      medios: {
        surface: 'Uso Instagram y TikTok, pero yo no sigo tendencias ni hago caso a publicidad.',
        deep:
          'Aunque pensándolo bien, mis últimos dos pares de edición especial los descubrí justamente en Reels y TikTok de ilustradores y bandas que sigo.',
        followUpTrigger: ['reels', 'tiktok', 'tendencias', 'bandas'],
        expression: 'dudosa',
      },
      marcas: {
        surface: 'Me late Vans de toda la vida y proyectos locales independientes.',
        deep:
          'Confío en marcas que apoyan música en vivo y arte urbano de verdad, no las que solo pegan un logo gigante.',
        followUpTrigger: ['música', 'arte', 'vans', 'locales'],
        expression: 'entusiasmada',
      },
      objeciones: {
        surface: 'Si un modelo se vuelve súper masivo o carísimo, prefiero buscar otra cosa.',
        deep:
          'También dudo si la suela va a aguantar el uso rudo diario; necesito ver fotos y reseñas reales de gente que sí los camina.',
        followUpTrigger: ['suela', 'reseñas', 'masivo', 'precio'],
        expression: 'dudosa',
      },
    },
  },

  {
    id: 'mateo',
    name: 'Mateo',
    nickname: 'El arquitecto del ritual matutino',
    role: 'Arquitecto independiente en trabajo híbrido',
    age: 34,
    product: 'Bruma Café (suscripción flexible de café mexicano de especialidad)',
    tag: 'Práctica Libre · Suscripción',
    brief:
      'Arquitecto independiente que diseña desde casa y visita obras. Toma tres tazas al día y aprecia granos mexicanos de Chiapas, Veracruz y Oaxaca, pero pospone suscribirse por miedo a cobros automáticos difíciles de cancelar.',
    avatarPalette: {
      skin: '#cf9e7c',
      hair: '#3b2c24',
      outfit: '#4c5b4a',
      accent: '#b57b3c',
      accessory: 'taza-ceramica',
    },
    secrets: [
      {
        id: 'mat-sec-1',
        title: 'Se queda sin café justo los lunes a las 7 am',
        clue: 'Pregunta por su rutina laboral y cómo resuelve el abasto de café.',
        category: 'retos',
        points: 15,
        unlockedText:
          'Cada quince días se me olvida pasar a la cafetería por grano y el lunes a las 7 am termino tomando soluble de emergencia, cosa que odio.',
      },
      {
        id: 'mat-sec-2',
        title: 'Le conquista conocer la finca mexicana y la fecha de tueste',
        clue: 'Explora qué busca en las marcas que elige.',
        category: 'marcas',
        points: 15,
        unlockedText:
          'Si la bolsa trae fecha exacta de tueste reciente, nombre de la finca de Chiapas u Oaxaca y receta para prensa francesa, siento que vale cada peso.',
      },
      {
        id: 'mat-sec-3',
        title: 'Tuvo mala experiencia cancelando una suscripción por teléfono',
        clue: 'Profundiza en sus miedos sobre cargos recurrentes.',
        category: 'miedos',
        points: 15,
        unlockedText:
          'Tardé dos meses en cancelar un servicio por teléfono. Si no veo un botón claro de "pausar o cancelar en un clic", ni meto mi tarjeta.',
      },
    ],
    contradiction: {
      id: 'mat-contra-1',
      claimA:
        'Dice que jamás contrataría una suscripción mensual porque prefiere comprar en persona.',
      claimB:
        'Acepta que ya tiene entrega programada de croquetas para su perro y agua de garrafón porque le evitan olvidos.',
      resolution:
        'No rechaza las suscripciones; rechaza perder el control. Mostrar pausa en 1 clic y aviso por WhatsApp 48 h antes desbloquea la compra.',
      category: 'habitosCompra',
    },
    buyerTarget: {
      perfil:
        'Arquitecto independiente de 34 años en esquema híbrido, amante del diseño y el café mexicano de especialidad.',
      demograficos:
        '34 años · Puebla/CDMX · despacho propio de arquitectura · trabajo entre home office y obras · ingreso medio-alto.',
      caracteristicas:
        'Detallista, estético, práctico con sus tiempos y fiel a rituales diarios. Intereses: arquitectura, métodos de extracción, gastronomía mexicana y diseño.',
      habitosCompra:
        'Compra bolsas en barras locales, pero usa entregas programadas para básicos del hogar cuando puede pausarlas por WhatsApp.',
      procesoDecision:
        'Descubre historia del tostador -> busca reseñas y origen -> prueba caja chica sin compromiso -> valida botón de pausa -> se suscribe.',
      marcas:
        'Tostadores locales independientes, marcas mexicanas con origen transparente y servicios con atención por WhatsApp.',
      retos:
        'Olvida comprar grano y amanece sin café los lunes; le cuesta comparar perfiles de tueste en tiendas genéricas.',
      miedos:
        'Cargos automáticos imposibles de cancelar, recibir café viejo o acumular bolsas cuando viaja a una obra.',
      metas:
        'Tener café recién tostado todos los lunes sin perder tiempo y descubrir productores mexicanos de temporada.',
      objeciones:
        'Teme amarrarse a un cobro fijo; Bruma Café resuelve con caja de prueba, tueste bajo pedido, pausa en 1 clic y aviso previo por WhatsApp.',
    },
    idealInsight:
      'Quiero tener café mexicano recién tostado cada lunes sin perder tiempo, pero me da miedo quedar amarrado a cobros automáticos imposibles de cancelar.',
    idealStrategies: {
      reconocimiento: ['branding', 'prospecting', 'sem'],
      consideracion: ['branding', 'sem', 'leads'],
      decision: ['performance', 'retargeting'],
      retencion: ['brandformance', 'remarketing', 'retargeting'],
      fidelizacion: ['brandformance', 'retargeting', 'referidos'],
    },
    idealFunnel: {
      tofu: {
        strategies: ['Branding', 'Prospecting', 'SEM'],
        media: ['Instagram Reels', 'YouTube', 'Google Ads'],
        actions: [
          'Videos del tueste fresco en finca mexicana y ritual de prensa francesa a las 7 am.',
          'Prospecting a públicos de arquitectura, diseño y café de especialidad.',
        ],
        kpi: 'Alcance, reproducciones completas y CTR',
      },
      mofu: {
        strategies: ['Branding', 'SEM', 'Leads'],
        media: ['Landing con quiz', 'Google Search', 'Correo electrónico'],
        actions: [
          'Quiz de 30 s "Tu perfil de grano mexicano" a cambio de correo (lead) + guía de extracción.',
          'SEM para búsquedas de café de especialidad a domicilio en México.',
        ],
        kpi: 'Leads del quiz y costo por lead',
      },
      bofu: {
        strategies: ['Performance', 'Retargeting', 'Brandformance', 'Remarketing', 'Referidos'],
        media: ['Meta Retargeting', 'WhatsApp', 'Correo electrónico'],
        actions: [
          'Retargeting con caja de prueba sin compromiso y mensaje "Pausa o salta mes en 1 clic".',
          'Remarketing 48 h antes del envío por WhatsApp y código de referido para colegas.',
        ],
        kpi: 'Suscripciones activas ($), retención al mes 3 y referidos',
      },
    },
    responses: {
      demograficos: {
        surface: 'Soy Mateo, tengo 34 años y dirijo un despacho chico de arquitectura.',
        deep:
          'Mitad de la semana diseño en casa y la otra mitad recorro obras, así que mis horarios cambian mucho.',
        followUpTrigger: ['obras', 'despacho', 'casa', 'horarios'],
        expression: 'comoda',
      },
      diaADia: {
        surface: 'Arranco temprano con café antes de abrir planos y juntas.',
        deep:
          'Mi ritual de las 7 am con prensa francesa es sagrado; si empiezo con mal café siento que el día sale chueco.',
        followUpTrigger: ['prensa', 'ritual', '7 am', 'planos'],
        expression: 'entusiasmada',
      },
      metas: {
        surface: 'Quiero tomar buen café diario sin complicarme la logística.',
        deep:
          'Me encantaría probar lotes mexicanos recién tostados y no volver a amanecer un lunes sin grano en la alacena.',
        followUpTrigger: ['lotes', 'lunes', 'tostados', 'alacena'],
        expression: 'entusiasmada',
      },
      retos: {
        surface: 'El grano se me acaba antes de lo que calculo.',
        deep:
          'Por andar en entregas de obra se me pasa ir a la cafetería y el lunes a las 7 am termino tomando soluble de emergencia.',
        followUpTrigger: ['soluble', 'lunes', 'olvida', 'cafetería'],
        expression: 'dudosa',
      },
      miedos: {
        surface: 'Desconfío de las suscripciones que te amarran con cargos automáticos.',
        deep:
          'Una vez tardé dos meses en cancelar un servicio por teléfono. Si no hay botón visible de pausar o cancelar en un clic, no entro.',
        followUpTrigger: ['cancelar', 'pausar', 'teléfono', 'cargos'],
        expression: 'evasiva',
      },
      habitosCompra: {
        surface: 'Prefiero comprar en persona cada vez; yo no uso suscripciones.',
        deep:
          'Bueno, si soy sincero, las croquetas de mi perro y el agua sí las tengo en entrega programada porque me quitan olvidos y las ajusto por WhatsApp.',
        followUpTrigger: ['perro', 'programada', 'whatsapp', 'olvidos'],
        expression: 'dudosa',
      },
      procesoDecision: {
        surface: 'Primero pruebo una bolsa chica antes de comprometerme.',
        deep:
          'Reviso fecha de tueste, región productora y que el primer envío sea de prueba sin letras chiquitas.',
        followUpTrigger: ['tueste', 'prueba', 'región', 'compromiso'],
        expression: 'comoda',
      },
      medios: {
        surface: 'Veo Instagram, YouTube de diseño/café y un par de newsletters.',
        deep:
          'En Instagram guardo tostadores mexicanos y en YouTube veo recetas de V60 y prensa francesa.',
        followUpTrigger: ['youtube', 'instagram', 'recetas', 'tostadores'],
        expression: 'comoda',
      },
      marcas: {
        surface: 'Busco marcas mexicanas transparentes y con buen diseño.',
        deep:
          'Me conquista saber qué finca de Chiapas u Oaxaca cultivó el lote y recibir una tarjeta corta con receta.',
        followUpTrigger: ['finca', 'chiapas', 'oaxaca', 'receta'],
        expression: 'entusiasmada',
      },
      objeciones: {
        surface: '¿Y si salgo de viaje a una obra y se me juntan tres bolsas?',
        deep:
          'Si me avisan antes de cobrar por WhatsApp y puedo saltar un mes en un clic, ahí sí le veo todo el sentido.',
        followUpTrigger: ['viaje', 'saltar', 'clic', 'whatsapp'],
        expression: 'dudosa',
      },
    },
  },

  {
    id: 'valeria',
    name: 'Valeria',
    nickname: 'La novia práctica en videollamada',
    role: 'Coordinadora de Recursos Humanos',
    age: 31,
    product: 'Clínica Aura Dental (alineadores transparentes y estética dental)',
    tag: 'Práctica Libre · Salud y Estética',
    brief:
      'Coordinadora de RH que hace entrevistas por videollamada seis horas al día y se casa en ocho meses. Quiere mejorar su sonrisa con alineadores transparentes, pero pospone agendar por miedo a dolor y precios ocultos ("info por inbox").',
    avatarPalette: {
      skin: '#e3b89b',
      hair: '#4a3326',
      outfit: '#6b8070',
      accent: '#d9a48c',
      accessory: 'aretes-perla',
    },
    secrets: [
      {
        id: 'val-sec-1',
        title: 'Su fecha límite emocional es su boda en 8 meses',
        clue: 'Pregunta por sus metas personales o por qué investiga justo ahora.',
        category: 'metas',
        points: 15,
        unlockedText:
          'Me caso en ocho meses y quiero sonreír en las fotos sin taparme la boca. Ese es el motivo real por el que empecé a buscar.',
      },
      {
        id: 'val-sec-2',
        title: 'Se siente incómoda con su sonrisa en 6 horas diarias de Zoom',
        clue: 'Profundiza en cómo afecta su rutina laboral.',
        category: 'diaADia',
        points: 15,
        unlockedText:
          'Hago entrevistas por Zoom seis horas al día y verme en la pantallita chica me hace apretar los labios cuando hablo.',
      },
      {
        id: 'val-sec-3',
        title: 'Cierra cualquier anuncio que diga "precio solo por inbox"',
        clue: 'Pregunta qué la frena al cotizar en línea.',
        category: 'objeciones',
        points: 15,
        unlockedText:
          'Cuando una clínica pone "info por inbox" asumo que me van a presionar en persona con un costo impagable y cierro la página.',
      },
    ],
    contradiction: {
      id: 'val-contra-1',
      claimA:
        'Dice que el precio más bajo es su único filtro y que nunca pagaría un tratamiento estético caro.',
      claimB:
        'Cuenta que eligió a su dermatóloga más cara porque tenía excelentes reseñas, cédula visible y meses sin intereses.',
      resolution:
        'No busca lo más barato; busca certeza clínica y mensualidades claras. Publicar rango de inversión, cédula profesional y plan a meses cierra la valoración.',
      category: 'habitosCompra',
    },
    buyerTarget: {
      perfil:
        'Coordinadora de RH de 31 años, comprometida (boda en 8 meses), que busca alinear su sonrisa de forma discreta y transparente.',
      demograficos:
        '31 años · Querétaro/CDMX · coordinadora de RH en empresa tech · comprometida · ingreso medio.',
      caracteristicas:
        'Organizada, cautelosa con temas médicos, orientada a reseñas y practicidad. Intereses: bienestar, planeación de boda y desarrollo profesional.',
      habitosCompra:
        'Investiga credenciales en Google Maps, lee comentarios negativos primero y valora meses sin intereses en servicios de salud.',
      procesoDecision:
        'Descubre caso real en Reels -> busca clínica en Google Maps -> revisa rango de precios y cédula -> agenda valoración por WhatsApp.',
      marcas:
        'Consultorios dermatológicos con especialistas visibles, apps de agenda digital y marcas de bienestar transparentes.',
      retos:
        'Poco tiempo para citas largas, incertidumbre de cuánto avanza en 8 meses y clínicas que ocultan precios.',
      miedos:
        'Dolor dental, diagnósticos apresurados por vender y costos sorpresa a mitad del tratamiento.',
      metas:
        'Sonreír con seguridad en las fotos de su boda y en entrevistas de trabajo sin brackets metálicos.',
      objeciones:
        'Desconfía de "info por inbox" y duda del tiempo real; Aura Dental responde con rango público, escaneo 3D, cédula visible y meses sin intereses.',
    },
    idealInsight:
      'Quiero sonreír con confianza en las fotos de mi boda en ocho meses, pero me frena el miedo al dolor y a clínicas que esconden sus precios.',
    idealStrategies: {
      reconocimiento: ['branding', 'prospecting', 'sem'],
      consideracion: ['branding', 'sem', 'leads'],
      decision: ['performance', 'retargeting'],
      retencion: ['brandformance', 'remarketing', 'retargeting'],
      fidelizacion: ['brandformance', 'retargeting', 'referidos'],
    },
    idealFunnel: {
      tofu: {
        strategies: ['Branding', 'Prospecting', 'SEM'],
        media: ['Instagram Reels', 'TikTok', 'Google Ads'],
        actions: [
          'Videos de la especialista explicando qué logra un alineador en 6 a 8 meses con casos reales.',
          'Prospecting local a mujeres 26-38 con interés en bodas y cuidado personal.',
        ],
        kpi: 'Alcance local, guardados y CTR',
      },
      mofu: {
        strategies: ['Branding', 'SEM', 'Leads'],
        media: ['Google Search', 'Google Maps', 'Landing con simulador'],
        actions: [
          'SEM local para "alineadores transparentes precio y duración".',
          'Landing con rango transparente, meses sin intereses y formulario de valoración 3D (lead).',
        ],
        kpi: 'Leads de valoración agendada y CPL',
      },
      bofu: {
        strategies: ['Performance', 'Retargeting', 'Brandformance', 'Remarketing', 'Referidos'],
        media: ['Meta Retargeting', 'WhatsApp', 'Correo electrónico'],
        actions: [
          'Retargeting con testimonios reales y confirmación rápida por WhatsApp.',
          'Remarketing de controles mensuales y referidos para pareja o amigas.',
        ],
        kpi: 'Asistencia a cita, tratamientos iniciados ($) y referidos',
      },
    },
    responses: {
      demograficos: {
        surface: 'Soy Valeria, tengo 31 años y coordino Recursos Humanos en una empresa de tecnología.',
        deep:
          'Ando corriendo porque además del trabajo estoy organizando mi boda para dentro de ocho meses.',
        followUpTrigger: ['boda', 'ocho meses', 'rh', 'tecnología'],
        expression: 'entusiasmada',
      },
      diaADia: {
        surface: 'Paso casi toda la jornada laboral en entrevistas y juntas por computadora.',
        deep:
          'Verme seis horas al día en la cámara de Zoom me hizo muy consciente de mi sonrisa; a veces termino apretando los labios al hablar.',
        followUpTrigger: ['zoom', 'cámara', 'sonrisa', 'labios'],
        expression: 'dudosa',
      },
      metas: {
        surface: 'Quiero alinear mis dientes de manera discreta sin brackets metálicos.',
        deep:
          'Me caso en ocho meses y mi sueño es ver las fotos de mi boda riéndome con toda confianza, sin taparme la boca.',
        followUpTrigger: ['fotos', 'boda', 'confianza', 'ocho meses'],
        expression: 'entusiasmada',
      },
      retos: {
        surface: 'Tengo poco tiempo libre y cada clínica dice algo diferente.',
        deep:
          'Nadie te dice cuánto dura ni un estimado de costo sin obligarte a pedir cita primero, y así pierdo demasiado tiempo.',
        followUpTrigger: ['tiempo', 'costo', 'clínica', 'cita'],
        expression: 'dudosa',
      },
      miedos: {
        surface: 'Me da nervio el dolor y que el presupuesto crezca a medio tratamiento.',
        deep:
          'Temo que me vendan rápido sin diagnóstico serio o que después aparezcan estudios extras que nunca mencionaron.',
        followUpTrigger: ['dolor', 'extras', 'diagnóstico', 'presupuesto'],
        expression: 'evasiva',
      },
      habitosCompra: {
        surface: 'Siempre busco el precio más bajo; no me gusta pagar de más en estética.',
        deep:
          'Aunque siendo honesta, con mi dermatóloga elegí la más cara porque tenía cédula visible, reseñas reales y plan a meses sin intereses.',
        followUpTrigger: ['dermatóloga', 'reseñas', 'meses', 'cara'],
        expression: 'dudosa',
      },
      procesoDecision: {
        surface: 'Primero busco en Google Maps y reviso calificaciones antes de escribir.',
        deep:
          'Leo los comentarios negativos, verifico el nombre del especialista y confirmo si tienen escaneo 3D y costos claros.',
        followUpTrigger: ['maps', 'negativos', 'especialista', '3d'],
        expression: 'comoda',
      },
      medios: {
        surface: 'Uso Instagram, Google y WhatsApp para agendar todo rápido.',
        deep:
          'En Reels sigo doctoras que explican casos reales, pero para cotizar o agendar prefiero WhatsApp directo sin llamadas.',
        followUpTrigger: ['reels', 'whatsapp', 'llamadas', 'doctoras'],
        expression: 'comoda',
      },
      marcas: {
        surface: 'Confío en consultorios modernos donde se ve quién te atiende.',
        deep:
          'Me dan paz las marcas de salud que educan con empatía en vez de usar fotos de stock súper retocadas.',
        followUpTrigger: ['stock', 'salud', 'empatía', 'atiende'],
        expression: 'comoda',
      },
      objeciones: {
        surface: 'Odio cuando ponen "info por inbox" y no muestran ni un rango.',
        deep:
          'Si publican un rango transparente, meses sin intereses y me dicen con honestidad cuánto avanzaría antes de mi boda, agendo esa misma semana.',
        followUpTrigger: ['inbox', 'rango', 'meses', 'boda'],
        expression: 'dudosa',
      },
    },
  },

  {
    id: 'rodrigo',
    name: 'Rodrigo',
    nickname: 'El dueño de PyME sin domingos libres',
    role: 'Dueño de distribuidora familiar de ferretería (14 empleados)',
    age: 48,
    product: 'FacturaClara (software de facturación CFDI 4.0 y cobranza para PyMEs)',
    tag: 'Práctica Libre · B2B PyME',
    brief:
      'Empresario ferretero de segunda generación con 14 empleados. Lleva facturas y cobranza en hojas sueltas, ya pagó una multa del SAT por CFDI 4.0 y depende de su contador al cierre. Su sobrina opera mostrador y sería quien pruebe el sistema.',
    avatarPalette: {
      skin: '#c69372',
      hair: '#4f4a45',
      outfit: '#34495e',
      accent: '#c28b2c',
      accessory: 'camisa-cuello',
    },
    secrets: [
      {
        id: 'rod-sec-1',
        title: 'Ya pagó una multa del SAT por cancelar mal CFDI 4.0',
        clue: 'Pregunta qué le ha pasado en cierres fiscales recientes.',
        category: 'miedos',
        points: 15,
        unlockedText:
          'El año pasado cancelamos mal unas facturas 4.0 y nos cayó requerimiento y multa del SAT. Desde ahí no duermo tranquilo al cierre de mes.',
      },
      {
        id: 'rod-sec-2',
        title: 'Clientes buenos se atrasan 45 días por falta de recordatorios',
        clue: 'Profundiza en sus retos diarios de liquidez y cobranza.',
        category: 'retos',
        points: 15,
        unlockedText:
          'Tengo clientes buenos que se atrasan 45 días solo porque nadie les manda recordatorio a tiempo, y eso me ahorca para pagar nómina.',
      },
      {
        id: 'rod-sec-3',
        title: 'Su sobrina en caja es quien realmente valida si el software sirve',
        clue: 'Explora quién participa en su proceso de compra.',
        category: 'procesoDecision',
        points: 15,
        unlockedText:
          'Yo firmo el pago, pero quien factura diario es mi sobrina en mostrador. Si ella no lo entiende en una tarde, el sistema se queda tirado.',
      },
    ],
    contradiction: {
      id: 'rod-contra-1',
      claimA:
        'Sostiene que no tiene tiempo ni paciencia para adoptar tecnología nueva en su ferretería.',
      claimB:
        'Admite que implementó terminal de cobro digital y WhatsApp Business en una semana cuando el proveedor le migró todo.',
      resolution:
        'No rechaza la tecnología; rechaza quedarse solo en la migración. Ofrecer carga asistida del catálogo en 24 h y soporte humano por WhatsApp cierra la venta.',
      category: 'objeciones',
    },
    buyerTarget: {
      perfil:
        'Dueño de distribuidora ferretera PyME (48 años, 14 empleados) que busca orden fiscal, cobrar a tiempo y recuperar sus domingos.',
      demograficos:
        '48 años · León/Guadalajara · empresario de segunda generación · 14 empleados · decisión compartida con contador y caja.',
      caracteristicas:
        'Práctico, desconfiado de robots de soporte, leal a proveedores que responden y protector del negocio familiar. Intereses: operación comercial, finanzas PyME y familia.',
      habitosCompra:
        'Pide recomendaciones a colegas empresarios y a su contador; exige demo real en pantalla y asesor humano por WhatsApp.',
      procesoDecision:
        'Ve caso de error SAT -> busca en Google -> agenda demo con su sobrina y contador -> confirma migración asistida -> contrata.',
      marcas:
        'Bancos empresariales con ejecutivo asignado, terminales de cobro confiables y proveedores que contestan por WhatsApp.',
      retos:
        'Errores en CFDI 4.0, cobranza manual con atrasos de 45 días y pasar domingos cuadrando facturas.',
      miedos:
        'Nuevas multas del SAT, perder su historial de clientes al migrar y pagar un sistema que su equipo no use.',
      metas:
        'Dormir tranquilo con el SAT, mejorar flujo de efectivo para nómina y recuperar fines de semana con su familia.',
      objeciones:
        'Teme perder semanas migrando y quedar con un bot; FacturaClara ofrece migración asistida en 24 h, prueba con su sobrina y soporte humano.',
    },
    idealInsight:
      'Quiero evitar multas del SAT y cobrar a tiempo para recuperar mis domingos, pero me da miedo perder días migrando a un sistema complicado sin soporte real.',
    idealStrategies: {
      reconocimiento: ['branding', 'prospecting', 'sem'],
      consideracion: ['branding', 'sem', 'leads'],
      decision: ['performance', 'retargeting'],
      retencion: ['brandformance', 'remarketing', 'retargeting'],
      fidelizacion: ['brandformance', 'retargeting', 'referidos'],
    },
    idealFunnel: {
      tofu: {
        strategies: ['Branding', 'Prospecting', 'SEM'],
        media: ['YouTube', 'Meta Ads B2B', 'Google Ads'],
        actions: [
          'Videos cortos de 3 errores de CFDI 4.0 que generan multas a distribuidoras.',
          'Prospecting a dueños de PyMEs y ferreterías en Bajío y Occidente.',
        ],
        kpi: 'Alcance B2B, reproducciones y CTR',
      },
      mofu: {
        strategies: ['Branding', 'SEM', 'Leads'],
        media: ['Google Search', 'Landing con demo', 'Correo electrónico'],
        actions: [
          'SEM para "sistema de facturación CFDI 4.0 fácil para PyME".',
          'Landing con checklist SAT gratuito + agenda de demo de 15 min con su sobrina (lead).',
        ],
        kpi: 'Demos agendadas (leads) y CPL',
      },
      bofu: {
        strategies: ['Performance', 'Retargeting', 'Brandformance', 'Remarketing', 'Referidos'],
        media: ['Google/Meta Retargeting', 'WhatsApp', 'Correo electrónico'],
        actions: [
          'Retargeting destacando migración asistida en 24 h y soporte humano por WhatsApp.',
          'Remarketing con calendario fiscal y programa de referidos con contadores y colegas.',
        ],
        kpi: 'Cuentas pagadas ($), renovación anual y referidos',
      },
    },
    responses: {
      demograficos: {
        surface: 'Soy Rodrigo, tengo 48 años y dirijo la distribuidora ferretera que inició mi papá.',
        deep:
          'Ya somos 14 personas entre mostrador, bodega y reparto; el negocio creció, pero nuestra administración se quedó en hojas sueltas.',
        followUpTrigger: ['empleados', 'administración', 'ferretería', 'creció'],
        expression: 'comoda',
      },
      diaADia: {
        surface: 'Todo el día apago fuegos entre proveedores, bodega y entregas.',
        deep:
          'Lo que más me pesa son los viernes y domingos persiguiendo facturas y revisando quién pagó para mandarlo al contador.',
        followUpTrigger: ['domingos', 'contador', 'facturas', 'pagó'],
        expression: 'dudosa',
      },
      metas: {
        surface: 'Quiero poner orden en la facturación y estar tranquilo con el fisco.',
        deep:
          'Busco cobrar a tiempo sin pelearme con clientes buenos y recuperar mis domingos con la familia.',
        followUpTrigger: ['cobrar', 'domingos', 'familia', 'fisco'],
        expression: 'entusiasmada',
      },
      retos: {
        surface: 'Llevar cobranza y facturas por separado nos quita horas.',
        deep:
          'Tengo clientes buenos que se atrasan 45 días solo porque nadie les recuerda su factura vencida, y luego ando apretado para la nómina.',
        followUpTrigger: ['45 días', 'nómina', 'cobranza', 'recordatorio'],
        expression: 'dudosa',
      },
      miedos: {
        surface: 'Lo que más respeto me da son los errores con el SAT.',
        deep:
          'El año pasado cancelamos mal unas facturas 4.0 y nos costó multa y semanas de estrés. No quiero volver a pasar por eso.',
        followUpTrigger: ['sat', 'multa', '4.0', 'cancelamos'],
        expression: 'evasiva',
      },
      habitosCompra: {
        surface: 'Antes de contratar algo para el negocio pregunto a colegas y a mi contador.',
        deep:
          'No compro por folletos bonitos: quiero ver en pantalla cómo se timbra una factura real y saber que alguien contesta si algo se traba.',
        followUpTrigger: ['contador', 'pantalla', 'soporte', 'colegas'],
        expression: 'comoda',
      },
      procesoDecision: {
        surface: 'Yo autorizo el gasto, pero no decido sin probarlo primero.',
        deep:
          'La prueba real la hace mi sobrina en mostrador: si ella ve que factura en la mitad de tiempo y sin enredos, lo contratamos.',
        followUpTrigger: ['sobrina', 'mostrador', 'caja', 'probarlo'],
        expression: 'comoda',
      },
      medios: {
        surface: 'Uso WhatsApp todo el día, busco dudas en Google y veo tutoriales en YouTube.',
        deep:
          'También estoy en grupos de WhatsApp y Facebook de distribuidores locales donde nos recomendamos proveedores y herramientas.',
        followUpTrigger: ['whatsapp', 'grupos', 'youtube', 'google'],
        expression: 'comoda',
      },
      marcas: {
        surface: 'Valoro proveedores serios que dan la cara cuando hay problemas.',
        deep:
          'Prefiero pagar un poco más por un asesor humano en WhatsApp que lidiar con un bot que no resuelve nada en pleno cierre de mes.',
        followUpTrigger: ['asesor', 'bot', 'whatsapp', 'cierre'],
        expression: 'comoda',
      },
      objeciones: {
        surface: 'La verdad no tengo tiempo ni paciencia para meterme en sistemas complicados.',
        deep:
          'Aunque bueno, cuando pusimos terminal digital y WhatsApp Business lo hicimos en una semana porque el proveedor nos migró todo. Si ustedes cargan el catálogo, cambia la historia.',
        followUpTrigger: ['migrar', 'catálogo', 'terminal', 'semana'],
        expression: 'dudosa',
      },
    },
  },
];

export function getCharacterById(characterId) {
  return CHARACTERS.find((c) => c.id === characterId) || CHARACTERS[0];
}
