# Propuestas de trabajo extra — Buyer Quest y SportsTech Campaign Experience

&#32;

## Las dos propuestas en un vistazo

Son dos piezas que se presentan juntas como un sistema: **Buyer Quest** enseña el método de la clase jugando, y **SportsTech Campaign Experience** muestra ese método aplicado a una campaña real. La primera demuestra que entiendes el marketing; la segunda, que sabes ejecutarlo.

|  | Proyecto 1 · Buyer Quest | Proyecto 2 · SportsTech Campaign Experience |
| --- | --- | --- |
| Qué es | Juego de aprendizaje con IA: entrevistas a un personaje, armas su Buyer, el Journey y el embudo, y la IA te corrige como la maestra ("pluma roja") | Sitio de campaña con estética de transmisión deportiva: landing, anuncios, embudo vivo y tablero de KPIs de SportsTech para Gabriela |
| Para quién | La maestra y cualquier alumno de Marketing Digital | La maestra como cliente (es la Buyer Persona) |
| Sensación | Elegante, pastel, editorial, calmada, de "libreta premium" | Estadio de noche, marcador en vivo, energía de transmisión |
| Fundamento | Retroalimentación inmediata + narrativa + reto, lo que más funciona en aprendizaje gamificado | Lenguaje gráfico de las transmisiones deportivas (marcador, tipografía grande, movimiento) aplicado al embudo de la clase |
| Lo que la impresiona | Usa sus propias correcciones (Branding, Prospecting, SEM, Leads, Performance, Retargeting) como reglas del juego | Ve su propio caso convertido en una campaña que parece de agencia |

Cómo leer este documento: no fija cada elemento de la pantalla. Fija **lo que es obligatorio** (secciones, mecánicas, tipos de animación, formatos, estándares), y deja libre el detalle creativo para cuando se genere.

## Anti-genérico: cómo se ve algo hecho con IA "sin esfuerzo"

Un diseño hecho con IA sin dirección se reconoce en dos segundos porque usa los valores por defecto más comunes. Ninguno de los dos proyectos puede tener una sola de estas señales.

### Las señales del diseño "mínimo esfuerzo"

| Señal | Cómo se ve | Qué hacer en su lugar |
| --- | --- | --- |
| Degradado morado-azul | Fondo o botón de violeta a índigo; también texto con degradado | Paleta propia con nombre y significado; color sólido o degradado de dos tonos de la marca |
| Fuente por defecto | Inter, Roboto u Open Sans para todo, la misma fuente en títulos y texto | Pareja tipográfica elegida: una con carácter para títulos y otra legible para texto |
| Escala de tamaños de plantilla | 12/14/16/18/24/30/36/48/60/72 | Escala modular con una proporción (1.2, 1.25, 1.333) y títulos fluidos que crecen con la pantalla |
| La plantilla de siempre | Héroe centrado → 3 tarjetas con ícono → testimonios → botón → pie | Composición asimétrica, una idea por pantalla, ritmos distintos entre secciones |
| Tarjetas idénticas | Esquinas muy redondeadas, sombra suave, todas iguales | Jerarquía: una pieza protagonista y piezas de apoyo de otro tamaño y forma |
| Vidrio esmerilado en todo | Tarjetas translúcidas flotando sobre manchas de color | Superficies con textura de la marca (papel, césped, pantalla de estadio) |
| Manchas 3D y emojis | Blobs, íconos emoji, ilustraciones de stock | Ilustración o gráfico propio, íconos de un solo set dibujados con el mismo trazo |
| Tableros falsos | Gráficas inventadas que no dicen nada | Cada número con etiqueta, unidad y la nota "hipotético" cuando lo sea |
| Texto de relleno | "Potencia tu experiencia", "Soluciones innovadoras" | Texto específico: Pumas, la jornada, el lead, el retargeting; con la voz de la marca |
| Animación de plantilla | Todo aparece con el mismo fade-up al hacer scroll | Cada animación tiene un trabajo (explicar, guiar, celebrar) y su propio ritmo |

### Prueba de los 2 segundos (checklist antes de entregar)

- [ ] Si tapo el logo, ¿se sabe de qué marca es por el color, la letra y el tono?
- [ ] ¿Hay cero degradados morado-azul y cero fuentes por defecto?
- [ ] ¿Alguna sección rompe la cuadrícula a propósito?
- [ ] ¿Cada texto menciona algo concreto del caso (Gabriela, Pumas, la clase)?
- [ ] ¿Cada animación tiene un motivo que puedo explicar en una frase?
- [ ] ¿Hay al menos un detalle "de autor" que nadie pondría por defecto (textura, cursor, sonido, transición firma)?
- [ ] ¿Se ve como hecho por un estudio de diseño y no por una plantilla?

## Lo que importa en el front-end

El front es lo primero que juzga la maestra, y se juzga en este orden: primera impresión, claridad, sensación al tocar y detalles. Estos 12 principios aplican a los dos proyectos.

1. **Dirección de arte antes que componentes.** Primero se define el concepto ("libreta premium", "estadio de noche"); después, botones y tarjetas.
2. **Tipografía como protagonista.** Títulos grandes y con carácter, contraste de tamaño fuerte entre título y texto, y números tabulares en datos y marcadores.
3. **Sistema de color con significado.** Cada color tiene un trabajo (acción, éxito, alerta, etapa del embudo) y se usa siempre igual.
4. **Jerarquía en cada pantalla.** Una sola cosa principal por vista; el ojo sabe dónde empezar.
5. **Ritmo y espacio.** Una escala de espaciado fija (múltiplos de 4 u 8) y secciones con densidades distintas para que no todo se sienta igual.
6. **Movimiento con propósito.** Toda animación explica, guía o celebra; nunca adorna por adornar.
7. **Microinteracciones.** Cada botón, opción y tarjeta responde al pasar el cursor, al presionar y al terminar (estado hover, activo, cargando, hecho, error).
8. **Estados completos.** Vacío, cargando, error y éxito diseñados, no por defecto; la IA "pensando" tiene su propia animación.
9. **Responsivo de verdad.** Diseñado primero para celular y después para proyector del salón; en ambos debe verse intencional.
10. **Accesible.** Contraste suficiente, navegación con teclado, foco visible, texto alternativo, y movimiento reducido para quien lo pida.
11. **Rápido.** Carga en menos de 2.5 s, responde al toque en menos de 200 ms y nada salta de lugar mientras carga.
12. **Contenido real.** Datos del caso, textos escritos para la marca y cero relleno.

Catálogo de animaciones que deben conocerse y usarse con criterio:

| Tipo | Para qué sirve | Dónde |
| --- | --- | --- |
| Entrada orquestada (stagger) | Presentar una pantalla en orden de lectura | Inicio de cada nivel o sección |
| Scroll-telling | Contar una historia al bajar (la página avanza como relato) | Recorrido del Customer Journey |
| Transición compartida (shared element) | Que un elemento "viaje" de una vista a otra y dé continuidad | Tarjeta de pregunta → casilla del Buyer |
| Conteo animado de números | Dar vida a KPIs y marcadores | Tablero, marcador, puntajes |
| Dibujo de trazo SVG | Que una línea o gráfica se "dibuje" | Embudo, líneas de conexión, firma de la pluma roja |
| Texto cinético | Tipografía que se mueve, se parte o se arma | Portadas y títulos de etapa |
| Microinteracción con resorte | Respuesta física al tocar (rebote suave) | Botones, opciones, tarjetas |
| Parallax por capas | Profundidad con varias capas a distinta velocidad | Fondos y portadas |
| Revelado con máscara | Mostrar contenido como si se descubriera | Resultados, insight, retroalimentación |
| Celebración | Premiar un logro (confeti, destello, sello) | Nivel completado, gol, calificación |
| Cursor y hover magnético | Que la interfaz "siga" al usuario | Botones principales y CTA |

## Proyecto 1 · Buyer Quest

Buyer Quest es un juego en el que el alumno entrevista a un cliente simulado por IA, construye con sus respuestas el Buyer Persona, el Customer Journey y el embudo, y al final recibe la corrección "pluma roja" con los criterios de la maestra. Se aprende haciendo el ejercicio del examen, no leyendo sobre él.

**Por qué funciona (fundamento):** en aprendizaje gamificado, la retroalimentación inmediata es el elemento que más pesa; sin ella, los puntos y las insignias casi no motivan. También ayudan la narrativa (una "ficción" de juego) y combinar reto con colaboración. Por eso el juego da retroalimentación en cada paso, tiene historia y permite jugar en equipo.

### Estructura obligatoria: 5 niveles

1. **Nivel 0 · El caso.** Se elige un personaje (o se crea uno con la maestra como "modo real"). Cada personaje trae su producto, sus secretos y sus contradicciones.
2. **Nivel 1 · La entrevista.** El alumno hace preguntas; el personaje responde como persona real, con evasivas y detalles que hay que pedir. Hay un límite de preguntas (ej. 12) para obligar a preguntar bien.
3. **Nivel 2 · El Buyer.** Las respuestas se convierten en fichas que el alumno arrastra a las 10 casillas del formato. El insight lo escribe él.
4. **Nivel 3 · El Journey.** 5 etapas × 6 filas. En la fila de estrategia elige entre cartas (Branding, Prospecting, SEM, Performance, Retargeting, Remarketing, Brandformance, Referidos…).
5. **Nivel 4 · El embudo.** TOFU/MOFU/BOFU con Estrategia + Medios + Acciones + KPI.
6. **Final · Pluma roja.** La IA corrige como la maestra: tacha lo genérico, marca lo que falta, explica por qué y da calificación por rúbrica.

### Motor de preguntas (el corazón del juego)

Las preguntas son lo que hace bueno o malo al juego. El motor debe cumplir esto:

- **Banco de preguntas por categoría** basado en las guías profesionales de entrevistas de buyer persona (HubSpot, Mailchimp, IMPACT): demográficos, día a día, metas, retos, miedos, hábitos de compra, proceso de decisión, medios, marcas, objeciones al producto.
- **Calificación de cada pregunta** que hace el alumno: abierta vs cerrada, inductiva vs neutral, superficial vs profunda. Una pregunta que lleva a la respuesta esperada pierde puntos, porque eso es lo que las buenas prácticas piden evitar.
- **Repreguntas ("¿por qué?")**: el personaje da respuestas cortas a propósito y solo revela lo profundo si el alumno insiste. Premia explorar el porqué detrás de las respuestas.
- **Secretos por desbloquear:** cada personaje esconde 3 a 5 datos clave (ej. "nunca ha apostado pero sí lo intentaría"). Encontrarlos da puntos y desbloquea mejores estrategias.
- **Contradicciones a propósito** (como los cosméticos en los apuntes reales) para enseñar a detectarlas y resolverlas.
- **Sugerencias de pregunta** en modo fácil: 3 opciones de pregunta, una excelente, una regular y una mala; el juego explica la diferencia.
- **Medidor de cobertura:** un indicador muestra qué categorías del Buyer ya tienen información y cuáles faltan.

### Personajes mínimos

| Personaje | Producto | Para qué sirve |
| --- | --- | --- |
| Gabriela (modo maestra) | SportsTech | El caso real de la clase; la maestra se ve a sí misma |
| Axel, apostador analítico | SportsTech | Contraste: mismo producto, estrategia distinta |
| Claudia, la del caso Vans | Vans | El ejemplo que ya conocen |
| 2 a 3 personajes nuevos | Productos variados | Práctica libre |

### Modos de juego

- **Práctica** (con pistas), **Examen** (sin pistas, con tiempo), **Duelo** (dos equipos entrevistan al mismo personaje y compiten por la mejor estrategia) y **Modo profesora** (la maestra ve el progreso y las calificaciones del grupo).

### Lo que el juego genera al final

- Buyer, Journey y embudo en los formatos de la maestra, descargables en PDF.
- La hoja corregida con pluma roja: tachones, comentarios al margen y sello de calificación.
- Un resumen "lo que aprendiste" con las 3 mejores y las 3 peores preguntas que hizo el alumno.

## Proyecto 1 · Dirección visual y movimiento

Concepto de arte: **"Libreta de estrategia premium"**. Se siente como un cuaderno de papel grueso, tarjetas de cartulina pastel y la pluma roja de la maestra, todo con acabado de revista. Elegante y calmado, nunca infantil.

### Color

- Fondo de papel cálido (marfil o crema), no blanco puro.
- Una familia pastel con significado fijo: un tono por etapa del Journey (Reconocimiento, Consideración, Decisión, Retención, Fidelización) y un tono por etapa del embudo. Pastel empolvado (salvia, durazno, lavanda gris, cielo, mantequilla), nunca neón.
- **Pastel solo para superficies, nunca para texto.** Los tonos claros no alcanzan el contraste mínimo para leer; el texto va en tinta oscura (casi negro cálido) para cumplir 4.5:1.
- Un rojo de pluma como único color intenso, reservado para la corrección.
- Prohibido: degradado morado-azul, glassmorphism, fondo con manchas.

### Tipografía

- Títulos en una serif editorial con personalidad (estilo revista); texto en una sans humanista legible.
- Una tercera letra **manuscrita** solo para la pluma roja y notas al margen.
- Números tabulares para puntajes.

### Elementos obligatorios

- **Tarjetas de cartulina** con borde fino y textura de papel, de tamaños distintos (no una cuadrícula de tarjetas iguales).
- **Retrato del personaje** ilustrado (no foto de stock), con expresiones que cambian según la entrevista (cómoda, dudosa, entusiasmada).
- **Chat de entrevista** con burbujas tipo nota, indicador de "está pensando" propio y reacciones del personaje.
- **Tablero del Buyer** con las 10 casillas del formato de la clase, que se van llenando.
- **Mapa del Journey** horizontal con las 5 etapas como camino, no solo una tabla.
- **Embudo** dibujado que se llena de color por etapa.
- **Barra de progreso** de cobertura del Buyer y **marcador de puntos**.
- **Sello y pluma roja** para la corrección final.

### Animaciones obligatorias

| Momento | Animación | Sensación |
| --- | --- | --- |
| Entrada al juego | Portada con título cinético que se escribe como tinta + parallax suave de papeles | Abrir un cuaderno nuevo |
| Cambio de nivel | Transición de página (pasar hoja o deslizar cartulina) | Avanzar en la historia |
| Pregunta enviada | La burbuja "vuela" al personaje; el personaje reacciona | Conversación viva |
| Secreto desbloqueado | Revelado con máscara + destello dorado + sonido corto opcional | Descubrimiento |
| Respuesta → casilla | Transición compartida: la frase subrayada viaja a la casilla del Buyer | Continuidad, entender de dónde sale cada dato |
| Elegir carta de estrategia | Carta que se voltea con resorte y se "encaja" en su casilla | Juego de cartas |
| Embudo completado | Las etapas se llenan como líquido de arriba a abajo | Logro |
| Pluma roja | Tachones y círculos que se dibujan a mano en tiempo real (trazo SVG) + notas al margen que aparecen | Ver a la maestra corrigiendo |
| Calificación | Sello que cae y rebota + conteo animado del puntaje + celebración discreta | Cierre memorable |

Todas con versión de movimiento reducido: cambian a aparición instantánea o desvanecido corto.

## Proyecto 2 · SportsTech Campaign Experience

La campaña se presenta como **una transmisión de partido**: la maestra "ve el partido" de cómo SportsTech la conquista a ella, desde el primer anuncio hasta que refiere a su hijo. Cada parte del embudo es un momento del partido, y el marcador en pantalla muestra los KPIs.

**Fundamento:** en las transmisiones deportivas, el marcador (scorebug) es el gráfico más visto y concentra la identidad de la cadena: tipografía, color, movimiento y densidad de información. Las ligas que renovaron su imagen (Premier League, Bundesliga, NFL) usan tipografía segura, color vibrante y animación para crear expectativa, y simplifican el marcador con códigos de 3 letras. Las tendencias web de 2026 van en la misma dirección: tipografía gigante, maximalismo controlado, microinteracciones y scroll-telling. Ese lenguaje es justo el contrario de una plantilla de IA.

### Ideas extremas (todas obligatorias en la versión de 10)

1. **Salida del túnel (intro).** La página abre en negro; se encienden las luces del estadio por secciones, aparece el título de la campaña como gráfico de transmisión y suena (opcional, con botón) el ambiente de la tribuna.
2. **El partido de 90 minutos = el embudo.** Primer tiempo = TOFU (atraer en frío), medio tiempo = MOFU (análisis en el vestidor: confianza y lead), segundo tiempo = BOFU (cerrar la venta), post-partido = retención y fidelización. Un reloj de partido avanza conforme se hace scroll.
3. **Scorebug de KPIs fijo.** Barra tipo marcador siempre visible: Alcance, Leads, Conversiones y Renovaciones, que cuentan hacia arriba según la etapa. Cifras marcadas como hipotéticas.
4. **Alineación de estrategias.** Una cancha vista desde arriba con 11 "jugadores"; cada jugador es una estrategia en su posición: delanteros = Performance y Retargeting (cierran), medios = SEM, Landing, Email (construyen), defensas = Remarketing y Brandformance (retienen), portero = Seguridad y confianza. Al tocar un jugador se abre su ficha (qué es, medio, acción, KPI).
5. **Repetición VAR del Customer Journey.** Cada etapa se "repite" como jugada: congelado, telestrator que dibuja flechas y círculos sobre la pantalla (como en los análisis de TV) y la cita de lo que piensa Gabriela.
6. **Galería de anuncios reales de la campaña.** Mockups en celular: Reel de prospecting, anuncio de búsqueda (SEM), Story, banner de retargeting, correo de remarketing y mensaje de WhatsApp. Cada pieza con etiqueta de etapa, estrategia y KPI.
7. **Landing de captación funcional.** La landing de SportsTech de verdad: oferta "Guía Pumas de la jornada", formulario de lead, prueba gratis, sellos de seguridad y bloque de juego responsable.
8. **Simulador de presupuesto ("mesa del técnico").** Sliders para repartir presupuesto entre Prospecting, SEM y Retargeting; el embudo y el marcador se recalculan en vivo con un modelo simple y transparente (supuestos visibles).
9. **Estadísticas del partido.** Cierre tipo "estadísticas finales": barras de posesión enfrentadas (Branding vs Performance), mapa de calor de canales, tasa de conversión por etapa.
10. **Silbatazo final.** Pantalla de cierre con el insight de Gabriela en tipografía gigante y el discurso de venta.

### Reglas de contenido

- Todo sale del caso real de la clase (datos de Gabriela, formato de la maestra, sus correcciones).
- Toda cifra lleva "hipotético" y sus supuestos.
- **Sin escudos, logos ni fotos oficiales** de Pumas, Liga MX o jugadores: se usan colores azul y oro, siluetas e ilustración propia. La palabra "Pumas" puede aparecer en el texto.
- Como SportsTech toca apuestas: aviso **+18 y juego responsable** visible, y el límite de gasto como parte de la propuesta.

## Proyecto 2 · Estética deportiva, animaciones y formatos

Concepto de arte: **"Estadio de noche en transmisión en vivo"**. Fondo oscuro de estadio, luz de reflectores, gráficos de TV nítidos y un acento eléctrico. Energía alta, pero con orden de transmisión profesional.

### Lenguaje visual obligatorio

- **Color:** base casi negra o azul noche; azul y oro como colores de equipo; un acento eléctrico (verde césped brillante o amarillo marcador) solo para acciones y datos clave. Nada de morado-azul.
- **Tipografía:** condensada y pesada para titulares (estilo dorsal o marcador), sans técnica para datos y números tabulares; titulares gigantes que llenan el ancho.
- **Texturas propias:** líneas de cancha, malla de portería, grano de pantalla de estadio, luz de reflector. Nada de vidrio esmerilado.
- **Gráficos de transmisión:** scorebug, cintillo inferior (lower third), tarjetas de jugador, códigos de 3 letras (TOF, MOF, BOF), reloj de partido.
- **Composición:** diagonales, cortes en ángulo, elementos que se salen del marco, una idea por pantalla.

### Animaciones obligatorias

| Momento | Animación |
| --- | --- |
| Intro | Encendido de reflectores por secciones + texto cinético que entra como gráfico de TV |
| Recorrido general | Scroll-telling con reloj de partido que avanza; secciones fijadas (pinned) mientras su contenido cambia |
| Marcador | Conteo animado de KPIs y "volteo" de dígitos tipo tablero de estadio |
| Cambios de sección | Barridos diagonales (wipes) de color de equipo, como cortinillas de transmisión |
| Alineación | Jugadores que entran a su posición en formación; hover magnético; ficha que se despliega |
| VAR | Congelado de imagen, líneas del telestrator que se dibujan (trazo SVG), zoom a la cita |
| Anuncios | Celulares que entran en perspectiva 3D ligera y reproducen el anuncio en bucle |
| Simulador | Balón o partículas que caen por el embudo según el presupuesto; números que se recalculan en vivo |
| Gol / conversión | Celebración: destello de reflector, sacudida suave, cintillo de "GOL" con el KPI |
| Cierre | Silbatazo + texto gigante del insight que se revela con máscara |

### Formatos que debe cumplir

- **Una sola página con scroll largo** y navegación por "minutos" del partido (ancla a cada sección).
- **Modo presentación** para proyectar en clase: avanza con flechas como diapositivas.
- **Responsivo:** celular (la maestra lo puede abrir desde el link) y proyector.
- **Formatos de la clase dentro del sitio:** Buyer, Customer Journey (5 × 6) y embudo TOFU/MOFU/BOFU con Estrategia + Medios + Acciones, fieles a las plantillas.
- **Formatos publicitarios reales** en sus medidas: Reel/Story vertical 9:16, post 4:5, anuncio de búsqueda de texto, banner de retargeting, correo y WhatsApp.
- **Exportable:** el resumen de la campaña descargable en PDF.

## Estándares técnicos comunes

Muchos efectos solo impresionan si van fluidos. Estos mínimos aplican a los dos proyectos y no se negocian.

| Área | Estándar | Por qué |
| --- | --- | --- |
| Carga (LCP) | Contenido principal en 2.5 s o menos | Umbral "bueno" de Core Web Vitals |
| Respuesta (INP) | 200 ms o menos al tocar | Umbral "bueno" de Core Web Vitals |
| Estabilidad (CLS) | 0.1 o menos | Nada salta de lugar mientras carga |
| Animaciones | Solo `transform` y `opacity` en lo que se mueve | El navegador las optimiza y no se traba |
| Movimiento reducido | Respetar `prefers-reduced-motion`: quitar o suavizar lo pesado | Personas con mareo por movimiento; también ahorra batería |
| Pausa | Botón para detener lo que se mueve solo (bucles, sonido) | Control del usuario |
| Contraste | Texto normal 4.5:1, texto grande y componentes 3:1 | WCAG AA |
| Teclado | Todo usable sin mouse, con foco visible | Accesibilidad |
| Sonido | Siempre apagado al inicio, con botón | No sorprender en clase |
| Datos | Funciona sin internet una vez cargado (personajes y textos incluidos) | Que no falle frente a la maestra |
| IA | Respuestas con límite de tiempo, estado de "pensando" y plan B si falla la conexión (respuestas guardadas) | Que el juego nunca se congele |
| Privacidad | No guardar datos personales reales sin aviso | Coherente con el miedo de Gabriela al hackeo |

Recomendación de construcción: página publicada con link para compartir, animaciones con CSS y una librería de animación por líneas de tiempo para las secuencias complejas, gráficos en SVG y, para el simulador, un modelo de cálculo simple y visible.

## Criterios de un 10 y cómo pedir que se genere

Un proyecto está en 10 cuando pasa estas cinco pruebas. Si falla una, no se entrega.

| Prueba | Pregunta | Buyer Quest | Campaign Experience |
| --- | --- | --- | --- |
| Marketing | ¿Aplica bien el método de la clase? | Rúbrica con Branding, Prospecting, SEM, Leads, Performance, Retargeting | Cada pieza con etapa, estrategia, medio, acción y KPI |
| Personalización | ¿Se nota que es para esta maestra y este caso? | Modo maestra con Gabriela | La campaña es para Gabriela |
| Diseño | ¿Pasa la prueba de los 2 segundos? | Libreta premium pastel | Estadio de noche en transmisión |
| Movimiento | ¿Cada animación tiene un trabajo y va fluida? | Pluma roja dibujándose | Reflectores, scorebug, VAR |
| Técnica | ¿Cumple los estándares comunes? | Funciona sin conexión y con teclado | Modo presentación y celular |

### Orden de construcción (cuando se pida generar)

1. Plan simple de pantallas y contenido de cada proyecto (sin diseño).
2. Contenido completo: personajes, banco de preguntas, rúbrica, textos de la campaña y anuncios.
3. Sistema visual: paleta con nombres, tipografías, escala, texturas, íconos.
4. Construcción de pantallas y animaciones.
5. Revisión con la checklist anti-genérico, los estándares técnicos y una prueba en celular y proyector.

### Instrucción base para pedir cada proyecto

> Construye \[Buyer Quest / SportsTech Campaign Experience\] siguiendo al pie de la letra el documento "Propuestas de trabajo extra". Cumple todas las secciones obligatorias, las animaciones listadas y los estándares técnicos. Usa el caso real de Gabriela y las correcciones de la maestra (Branding, Prospecting, SEM, Leads, Performance, Retargeting, Remarketing, Brandformance). Antes de entregar, revisa la lista anti-genérico y elimina cualquier señal de diseño por defecto. Marca como hipotética toda cifra inventada.

Antes de construir, conviene confirmar con la maestra que acepta un trabajo extra y en qué formato prefiere recibirlo (link, presentación en clase o ambos).

## Fuentes

- Señales de diseño hecho con IA: [How to detect AI slop in your design](https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design), [Anti AI slop ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list), [Why every AI-built website looks the same](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p), [10 signs of AI generated design](https://pub.towardsai.net/10-signs-of-ai-generated-design-and-how-to-make-yours-not-look-like-it-482ff7da81fc)
- Tendencias web 2026: [DesignRush, 17 web design trends](https://www.designrush.com/trends/web-design-trends), [Clutch, high-converting trends](https://clutch.co/resources/web-design-trends-high-converting-websites), [Line25, Web design trends 2026](https://line25.com/articles/web-design-trends-2026/)
- Diseño deportivo: [SVG, Designing the modern scorebug](https://www.sportsvideo.org/2026/06/09/designing-the-modern-scorebug-how-broadcast-graphics-teams-are-rethinking-the-most-important-element-on-screen/), [Stash, Premier League broadcast packaging](https://www.stashmedia.tv/?p=28362), [DFL brand refresh](https://lovethework.com/work-awards/campaigns/dfl-brand-refresh-2021-752696), [It's Nice That, sports graphics](https://itsnicethat.com/features/forward-thinking-sports-graphic-design-080124)
- Entrevistas de buyer persona: [HubSpot](https://blog.hubspot.com/marketing/buyer-persona-questions), [Mailchimp](https://mailchimp.com/resources/buyer-persona-questions/), [SmartBug](https://www.smartbugmedia.com/blog/how-to-prepare-for-customer-buyer-persona-interviews)
- Gamificación y aprendizaje: [Sailer y Homner, meta-análisis](https://link.springer.com/article/10.1007/s10648-019-09498-w), [Fu y Hsu, retroalimentación inmediata](https://aisel.aisnet.org/amcis2023/sig_ed/sig_ed/10), [Revisión en PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11844052)
- Rendimiento y accesibilidad: [web.dev, umbrales de Core Web Vitals](https://web.dev/articles/defining-core-web-vitals-thresholds), [web.dev, animaciones y rendimiento](https://web.dev/articles/animations-and-performance), [Chrome, guía de movimiento](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion), [W3C, contraste mínimo](https://w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [Stanford, color y contraste](https://uit.stanford.edu/accessibility/concepts/color)
