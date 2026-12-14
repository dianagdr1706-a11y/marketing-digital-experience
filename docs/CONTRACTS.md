# Contratos de Arquitectura y Propiedades (Zero-Collision Spec)

Todos los agentes trabajan sobre la rama `main` con carpetas 100% separadas.
Revisa `docs/SPEC.md` para todos los requisitos obligatorios, reglas anti-genérico y estándares técnicos.

## Reglas Globales Innegociables (Anti-Genérico)
- CERO degradados morado-azul (`indigo`, `violet`, `purple`).
- CERO fuentes por defecto (`Inter`, `Roboto`, `Open Sans`). Usar exclusivamente los tokens de `src/styles/tokens.css`.
- CERO glassmorphism (`backdrop-filter: blur` sobre manchas de color).
- CERO emojis en la interfaz; usar exclusivamente íconos de `lucide-react` y SVGs propios.
- CERO escudos, logos ni fotos oficiales de Pumas, Liga MX o jugadores.
- Toda cifra inventada o proyectada debe llevar la etiqueta visible `"hipotético"` y sus supuestos.
- SportsTech debe mostrar aviso `+18 y juego responsable` y límite de gasto.
- Sonido siempre apagado al inicio (`soundEngine.isEnabled() === false`).
- Respetar `useMotion()` (`reducedMotion`, `paused`) y animación solo en `transform` y `opacity`.
- Todo funciona 100% offline una vez cargado (cero llamadas obligatorias a APIs externas).

---

## Contratos de Buyer Quest (`src/buyer-quest/`)

### 1. `src/buyer-quest/data/index.js` (Owner: `content-buyer-quest`)
Debe exportar:
- `CHARACTERS`: Array de 6 personajes (`gabriela`, `axel`, `claudia`, + 3 nuevos variados). Cada personaje:
  ```js
  {
    id: string,
    name: string,
    role: string,
    age: number,
    product: string,
    tag: string, // ej. "Modo Maestra · Caso Real"
    brief: string,
    avatarPalette: { skin, hair, outfit, accent, accessory },
    secrets: [{ id, title, clue, category, points, unlockedText }], // 3 a 5 secretos
    contradiction: { id, claimA, claimB, resolution, category },
    buyerTarget: { /* las 10 casillas del formato de la clase */ },
    idealStrategies: { reconocimiento, consideracion, decision, retencion, fidelizacion },
    idealFunnel: { tofu, mofu, bofu },
    responses: { [categoryId]: { surface, deep, followUpTrigger, expression } }
  }
  ```
- `BUYER_FIELDS`: Array de las 10 casillas oficiales del formato de la clase (`id`, `label`, `category`, `hint`).
- `JOURNEY_STAGES`: 5 etapas (`reconocimiento`, `consideracion`, `decision`, `retencion`, `fidelizacion`) con color token y etiqueta.
- `JOURNEY_ROWS`: 6 filas del formato de la clase (`pensamiento`, `emocion`, `puntoContacto`, `estrategia`, `accion`, `kpi`).
- `STRATEGY_CARDS`: Array de cartas (`Branding`, `Prospecting`, `SEM`, `Leads`, `Performance`, `Retargeting`, `Remarketing`, `Brandformance`, `Referidos`, `Contenido Orgánico`) con `id`, `name`, `shortDesc`, `bestStages`, `teacherRule`.
- `QUESTION_CATEGORIES`: Categorías basadas en HubSpot, Mailchimp e IMPACT (`demograficos`, `diaADia`, `metas`, `retos`, `miedos`, `habitosCompra`, `procesoDecision`, `medios`, `marcas`, `objeciones`).
- `getQuestionSuggestions(characterId, askedCategories)`: Devuelve 3 opciones (`excelente`, `regular`, `mala`) con `text`, `quality`, `category`, `why`.
- `evaluateQuestion(questionText, character, history)`: Devuelve `{ score, qualityLabel, openness, neutrality, depth, category, feedback, characterReply, expression, unlockedSecret, triggeredContradiction, quoteChip }`.
- `gradeSubmission({ character, interviewLog, buyerBoard, insight, journeyBoard, funnelBoard })`: Motor "Pluma Roja" que devuelve `{ totalScore, maxScore: 100, letterStamp, rubricItems, redPenMarks, bestQuestions, worstQuestions, summaryFeedback }`.
- `DEMO_GROUP_PROGRESS`: Datos hipotéticos (marcados como hipotéticos) para el Modo Profesora.

### 2. `src/buyer-quest/interview/` (Owner: `bq-interview-core`)
Debe exportar:
- `NotebookCover({ onStart, selectedMode, onSelectMode })`
- `CharacterSelect({ characters, selectedMode, onSelectCharacter, onCreateCustomCharacter, onBack })`
- `CharacterPortrait({ character, expression, size })`
- `InterviewLevel({ character, mode, onComplete, onBack })` -> llama `onComplete({ interviewLog, quoteChips, unlockedSecrets, score, coverage })`

### 3. `src/buyer-quest/boards/` (Owner: `bq-boards-redpen`)
Debe exportar:
- `BuyerBoardLevel({ character, quoteChips, initialBoard, onComplete, onBack })` -> llama `onComplete({ buyerBoard, insight })`
- `JourneyLevel({ character, buyerBoard, onComplete, onBack })` -> llama `onComplete({ journeyBoard })`
- `FunnelLevel({ character, journeyBoard, onComplete, onBack })` -> llama `onComplete({ funnelBoard })`
- `RedPenReview({ character, mode, interviewLog, buyerBoard, insight, journeyBoard, funnelBoard, onRestart, onSwitchProject })`
- `TeacherDashboard({ onBack })`
- `exportBuyerPdf(payload)`

---

## Contratos de SportsTech Campaign Experience (`src/sportstech/`)

### 4. `src/sportstech/data/index.js` (Owner: `content-sportstech`)
Debe exportar:
- `CAMPAIGN_META`: título, subtítulo, caso Gabriela, aviso `+18 y juego responsable`, nota de cifras hipotéticas.
- `MATCH_CHAPTERS`: 4 bloques del partido de 90 min (`1T = TOFU`, `MT = MOFU`, `2T = BOFU`, `POST = Retención y Fidelización`) con minutos, código 3 letras (`TOF`, `MOF`, `BOF`, `RET`), KPIs del scorebug, estrategias, medios y acciones.
- `CLASS_FORMATS`: El Buyer Persona de Gabriela (10 casillas), el Customer Journey (5×6) y el Embudo TOFU/MOFU/BOFU fieles a las plantillas de la clase.
- `LINEUP_PLAYERS`: 11 estrategias-jugadores con posición `(x, y)` en cancha, dorsal, rol (`delantero`, `medio`, `defensa`, `portero`), etapa, medio, acción y KPI.
- `VAR_REPLAYS`: 5 jugadas del Customer Journey con minuto, etapa, pensamiento de Gabriela, corrección de la maestra y coordenadas SVG para el telestrator.
- `AD_CREATIVES`: 6 anuncios reales (`reel-9-16`, `sem-search`, `story-9-16`, `banner-retargeting`, `email-remarketing`, `whatsapp-directo`) con medidas, copy específico de Pumas/Gabriela, etapa, estrategia y KPI hipotético.
- `SIMULATOR_DEFAULTS` & `computeBudgetSimulation({ totalBudget, pctProspecting, pctSem, pctRetargeting })`: Devuelve alcance, clics, leads, conversiones, renovaciones, CPL, CAC, ROAS, distribución por etapa y lista explícita de supuestos (`assumptions`) marcados como hipotéticos.
- `MATCH_STATS`: Posesión Branding vs Performance, mapa de calor de canales, tasas de conversión por etapa (todo marcado hipotético), y el `FINAL_INSIGHT` + `SALES_PITCH` para el silbatazo final.

### 5. `src/sportstech/broadcast/` (Owner: `st-broadcast-var`)
Debe exportar:
- `TunnelIntro({ onEnter, presentationMode })`
- `ScorebugBar({ activeMinute, activeCode, kpis, presentationMode, onTogglePresentation })`
- `MatchTimeline({ chapters, classFormats, onMinuteChange })`
- `PitchLineup({ players })`
- `VarReplaySection({ replays })`

### 6. `src/sportstech/conversion/` (Owner: `st-ads-sim-landing`)
Debe exportar:
- `AdGallerySection({ creatives })`
- `LeadLandingSection({ meta })`
- `BudgetSimulator({ onSimChange })`
- `MatchStatsSection({ stats })`
- `FinalWhistle({ insight, pitch, campaignData })`
- `exportCampaignPdf(campaignData)`
