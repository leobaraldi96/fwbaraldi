# Changelog

Todas las actualizaciones destacadas de este proyecto se documentarán en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es/1.0.0/), 
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/).

## [3.0.0] - 2026-12-12

### Lean Core, corrección de Engram, blindaje anti-poda y Gate CWV en `ui-check.js`
- **Desduplicación y modernización del Core (`SKILL.md`, `00_boot/context.md`, `skills/core/`):**
  - `SKILL.md` reducido a router liviano y `00_boot/context.md` consolidado como SSOT operativo con arranque adaptativo (Panel de Reingreso al retomar en frío; ejecución directa cuando hay orden puntual), sin bloqueo de red contra GitHub al iniciar y sin burocracia de chat antes de editar UI.
  - Eliminados `skills/core/00_kalman_guardrail` (criterio Blast Radius integrado en `00_boot/context.md`) y `skills/core/00_operational_hygiene` (conocimiento base ya cubierto por modelos actuales, manteniendo la regla P0 de Git en `context.md`).
  - Eliminado el mapeo manual de herramientas multi-host, model routing manual y directivas de Swarm del boot para evitar competir con la orquestación nativa del host, preservando *Fan-Out / QA Adversario / Propose-Probe-Compose* en formato conciso y agnóstico.
- **Corrección de Engram y Harness² (`00_boot/context.md`, `00_system_awareness`, `scripts/install.js`):**
  - Eliminada la referencia inexistente a `all_projects=true` en `mem_search`.
  - Establecido `~/.fwbaraldi/user_harness.md` como fuente de verdad primaria de preferencias transversales (Anillo 2) y `topic_key: "harness/<slug-unico>"` al registrar en Engram para evitar colisiones dentro del mismo proyecto.
  - Eliminada la gramática rígida de verbos y el formato forzado `What/Why/Where/Learned` en `00_system_awareness/SKILL.md`.
- **Promoción de aprendizajes universales desde trinchera:**
  - **Core Web Vitals desde el primer armado:** Incorporado en Etapa 06 y como Gate 14 en `scripts/ui-check.js` (`CWV_IMG_DIMENSIONS` y `CWV_IMG_ALT` sobre etiquetas `<img>`, con cobertura de tests en `scripts/ui-check.test.js`).
  - **NDA Filter reforzado (`00_core_guardrails`):** Prohibición explícita de exponer secretos tácticos, keywords activas, nombres de ex-clientes o prácticas de contra-ingeniería en casos de estudio públicos.
- **Preservación íntegra y blindaje anti-poda (`scripts/internal-audit.js`):**
  - Preservados al 100% los 28 archivos `momento_*.md` y sus plantillas ejecutables (YAML de `DESIGN.md`, `VOICE.md`, JSON `i18n`, diagramas Mermaid) bajo carga *just-in-time*, corrigiendo `Track-tight` en `momento_3_design_md_generation.md` para alinearlo con la prohibición de `tracking-*`.
  - Agregados checks mecánicos en `scripts/internal-audit.js` para validar la integridad del árbol de `README.md`, el conteo exacto de los 28 momentos y la presencia de plantillas maestras.

## [2.36.0] - 2026-12-07

### Live Browser QA & Web Vitals (Chrome DevTools MCP), Model Routing, Swarm-Ready y CLI `fwb`
- **Protocolo `live_browser_qa_and_vitals_protocol` (Toolbox #17) y comando `/fwb-vitals`:**
  - Auditoría empírica condicional en navegador real vía Chrome DevTools MCP con 5 módulos: Core Web Vitals (LCP, CLS, INP), árbol de accesibilidad WCAG en DOM, errores de consola/red (404/500), cookies/memoria bajo demanda y contraste visual contra `docs-fwbaraldi/06_UI/showroom.html` y `DESIGN.md`.
  - Integrado en Etapa 07 (`07_handover_qa/SKILL.md`), Onboarding Retrofit (`00_boot/onboarding_and_retrofit.md`), `SKILL.md`, `README.md` y `scripts/install.js` (10 comandos nativos `/fwb-*` en Claude Code), generando entregable en `docs-fwbaraldi/qa/AUDITORIA_LIVE_WEB_VITALS.md` y registro en `MAPA_DE_ARTEFACTOS.md`.
- **Distribución `npx` y alias corto `fwb` (`package.json`):**
  - Agregado `"baraldi-framework": "./scripts/install.js"` en `bin` para que `npx github:leobaraldi96/fwbaraldi` resuelva directo sin error, junto al alias corto `"fwb": "./scripts/install.js"` para uso diario (`fwb ui-check`, `fwb evolve`, `fwb backup`).
  - Declarada lista blanca `"files"` en `package.json` para eliminar la advertencia de `.npmignore` y aligerar la descarga desde GitHub.
- **Model Routing, compatibilidad Swarm-Ready y promoción de aprendizajes (`00_boot/context.md`, `00_boot/onboarding_and_retrofit.md`):**
  - Incorporado enrutamiento de modelos por rol en subagentes estándar (modelo fuerte para estrategia E01-E03 y arquitectura; modelo rápido para barridos y checklists) y 3 reglas de convivencia Swarm-Ready para sesiones `/swarm`.
  - Promovidas al Core la ruta global oficial de servidores MCP en Antigravity (`~/.gemini/config/mcp_config.json`), la organización modular obligatoria en `docs-fwbaraldi/<modulo>/` y la bitácora mensual opcional de consultoría (`docs-fwbaraldi/informes/REGISTRO_TAREAS_YYYY-MM.md`).

## [2.35.0] - 2026-11-29

### Compuertas mecánicas de frontend (v3), Dieta SSOT de arranque, Hooks nativos y Benchmark real
- **Evolución de `scripts/ui-check.js` a v3 (4 barreras mecánicas reales):**
  - **Tailwind v4+ por defecto:** Activo siempre salvo que `package.json` declare explícitamente v3; ampliado para bloquear `bg-opacity-*`, `text-opacity-*`, `flex-shrink-*`, `flex-grow-*`, `bg-gradient-to-*`, `overflow-ellipsis`, `leading-[1]`, `-ml-0`, `outline-none`, `[var(--...)]` y `data-[...]:`.
  - **Supremacía real de hojas CSS (FAIL bloqueante):** Escaneo multi-hoja CSS (`@utility`, `@theme`, `.btn-*`, `.badge-*`, `.container-main`, `.max-w-page`) y bloqueo `FAIL` cuando se arman botones, badges o contenedores de vista con Tailwind ad-hoc en lugar de usar las clases del proyecto.
  - **Anti-inflación y utilidades redundantes:** Bloqueo de `flex flex-row` y `block w-full` en elementos de bloque (`REDUNDANT_UTILITY`), más alerta `CLASS_INFLATION` ante cadenas de 12+ clases cuando existen clases compuestas en CSS.
  - **Contratos `DESIGN.md` parseables:** Lectura automática de listas YAML `forbidden_classes` y `canonical_classes` en `docs-fwbaraldi/DESIGN.md`.
  - **Modos `--preflight` y `--hook`:** Inventario rápido de CSS, layouts/shells y vistas hermanas previo a maquetar (`--preflight`), y modo stdin JSON para ejecución automática en hooks post-edición (`--hook`).
- **Dieta estructural de arranque SSOT (`00_boot/context.md`, `00_boot/onboarding_and_retrofit.md` y `00_core_guardrails`):**
  - Desacople de plantillas de onboarding/Retrofit hacia carga bajo demanda y eliminación de duplicaciones literales sin pérdida de reglas normativas.
- **Hooks nativos `PostToolUse` en `scripts/install.js` y escaneo anti-secretos:**
  - Registro seguro e idempotente de `ui-check.js --hook` sobre `Write|Edit` en `~/.claude/settings.json` al instalar para Claude Code.
  - Detección automática de patrones de API keys en `scripts/evolve.js` y `scripts/internal-audit.js`.
- **Medición de impacto real (`scripts/benchmark.js` / `npm run benchmark`) y suite `scripts/ui-check.test.js` ampliada a 8 tests:**
  - Boot Footprint reducido de `102.863` chars (~`25.716` tokens en v2.34.0) a `43.506` chars (~`10.877` tokens en v2.35.0): **-57.7%** de carga de arranque.
  - Cobertura determinista sobre corpus de 12 escenarios reales: recall subió de `3/10` (`30%`) a `10/10` (`100%`) con `0/2` (`0%`) falsos positivos, y `8/8` tests aprobados en `npm test`.
- **Sincronización integral de documentación y blindaje de scripts:**
  - Incorporada la **Ruta Express (`/fwb-lean`)** de 15 minutos en `README.md`, `SKILL.md`, `00_boot/onboarding_and_retrofit.md` y como 9° comando nativo en `scripts/install.js` (`fwb-lean.md`), para validar landings/MVPs sin burocracia conservando las barreras técnicas de UI.
  - Actualizados `README.md` (badge `2.35.0`, métricas de benchmark, estructura completa con `00_boot/onboarding_and_retrofit.md` y nuevos scripts, hook `PostToolUse` y CLI), `DOCUMENTACION_IA.md`, `ARQUITECTURA_CORE.md`, `MAPA_DE_ARTEFACTOS.md`, `SECURITY.md`, `NO_ENTIENDO_NADA.md` y el bloque `--help` de `scripts/install.js`.
  - Actualizado `scripts/bump-footers.js` para sincronizar automáticamente el badge de versión en `README.md` y el ancla de instalación en `NO_ENTIENDO_NADA.md`.

## [2.34.0] - 2026-11-29

### Promoción de aprendizajes reales (Harness²), `ui-check.js` v2 con tests y `evolve.js`
- **Promoción de 10 aprendizajes agnósticos al Core (`00_boot/context.md`, `00_core_guardrails`, `00_system_awareness`, Etapas 05, 06, 07 y `templates/security_md.md`):**
  - **Modo diagnóstico estrictamente read-only:** Prohibido editar archivos o aplicar arreglos cuando el usuario solo pidió diagnosticar o auditar.
  - **Inmunidad de ediciones manuales del usuario:** Re-leer siempre el archivo antes de editar y prohibir sobrescribir ajustes aplicados por el humano.
  - **Matiz de servidor dev (`npm run dev`):** Prohibido matar o reiniciar un servidor activo del usuario, pero autorizado iniciarlo en segundo plano si no hay ninguno levantado para probar en vivo.
  - **Preguntar solo lo que cambia la acción (anti-interrogatorio):** Asumir con `[SUPUESTO]` lo deducible por sentido común y evitar preguntas sobre cuentas o límites de terceros.
  - **Jerarquía de reutilización en vistas nuevas:** Orden estricto componente existente -> `showroom.html` -> `DESIGN.md` -> proponer antes de crear.
  - **Detección de versión de stack y política única de iconografía:** Leer `package.json` antes de emitir sintaxis (Tailwind v4 vs. v3), definir una única fuente de íconos en `DESIGN.md` y validar estética móvil en Ronda 1 antes de escalar vistas.
  - **Resiliencia UX en búsqueda móvil y listas masivas (Etapa 05):** `trim()` para espacios de autocorrector móvil y paginación explícita API/DB + DOM en catálogos > 500 filas.
  - **Entorno de pruebas y almacenamiento de media (Etapa 07 y `templates/security_md.md`):** Registro explícito de cuenta oficial de pruebas E2E y destino permitido de imágenes/archivos.
  - **Higiene en Engram (`00_system_awareness`):** Título obligatorio en todo `mem_save` y saneamiento anti-secretos antes de persistir.
  - **Coherencia de chat en `00_boot/context.md`:** Eliminados los emojis decorativos de las plantillas de Panel de Reingreso y Onboarding Adaptativo.
- **Evolución de `scripts/ui-check.js` (v2) y suite de tests (`scripts/ui-check.test.js`):**
  - Soporte para variables CSS dinámicas (`style={{ '--var': val }}`) y directiva de escape `fwb-ignore-line`.
  - Expansión de `OFF_TOKEN_CLASS` para atrapar `bg-amber-*`, `text-amber-*`, `bg-emerald-*`, `text-emerald-*`, `bg-green-*`, `text-green-*`.
  - Nueva compuerta `TAILWIND_V4_SYNTAX` activada automáticamente al detectar Tailwind v4 en `package.json`.
  - Suite automatizada con `node:test` conectada a `npm test`.
- **Nuevo inspector CLI `scripts/evolve.js` (`npm run evolve` / `fwb-evolve`):**
  - Lee `~/.fwbaraldi/user_harness.md` y lista todas las lecciones pendientes/activas candidatas para `/fwb-evolve`.
- **Hardening de auditoría y saneamiento:**
  - `scripts/internal-audit.js` ahora verifica mojibake UTF-8 en archivos core (`package.json`, `SKILL.md`, `00_boot/context.md`) y versiones previas incluyendo `2.33.x`.
  - Corrección de `templates/security_md.md` (reemplazo de guiones largos `—` por `-`).

## [2.33.0] - 2026-11-11

### 🌐 Instalación Omnipresente (Antigravity + Claude Code), Slash Commands Nativos, Mapeo Multi-Host y Blindaje `ui-check.js`
- **Despliegue Nativo y Omnipresente en Claude Code (`scripts/install.js` y `scripts/align.js`):**
  - El modo por defecto de `fwbaraldi` (tanto interactivo como desatendido con `-y` / `--agent=all`) ahora sincroniza simultáneamente **Antigravity (`~/.gemini/config/skills/baraldi-framework`)**, **Claude Code (`~/.claude/skills/baraldi-framework`)** y el paquete maestro (`~/.fwbaraldi/package`).
  - Autoconfiguración nativa para Claude Code: inyección automática de las reglas globales en `~/.claude/CLAUDE.md` (con rutas absolutas normalizadas libres del bug de expansión de `~` entre comillas en Windows) y registro seguro del servidor MCP `engram` en `~/.claude.json` preservando configuraciones preexistentes.
  - **Generación automática de los 8 comandos `/fwb-*` en `~/.claude/commands/`:** Creación de `fwb-init.md`, `fwb-etapa.md`, `fwb-align.md`, `fwb-upgrade.md`, `fwb-backlog.md`, `fwb-toolbox.md`, `fwb-evolve.md` y `fwb-help.md` con rutas absolutas y soporte de `$ARGUMENTS` para que el CLI de Claude Code los reconozca como slash commands nativos sin tirar error de comando desconocido ni chocar con `/init`, `/help` o `/upgrade` internos.
  - Inclusión de la carpeta `scripts/` (con `ui-check.js` y `align.js`) dentro de la skill global desplegada en ambos entornos, y limpieza automática de copias huérfanas obsoletas (`~/.gemini/antigravity/skills/baraldi-framework`).
  - Extensión de la auditoría de higiene anti-fragmentación (`cleanupFragmentedSkills`) tanto a `~/.gemini/config/skills/` como a `~/.claude/skills/`.
- **Matriz de Equivalencia de Herramientas Multi-Agente (`00_boot/context.md` y `SKILL.md`):**
  - Incorporada la tabla de mapeo explícito entre **Google Antigravity** y **Anthropic Claude Code** (`read_file`/`write_file`/`edit_file` <-> `Read`/`Write`/`Edit`, `run_command` <-> `Bash`, `invoke_subagent` <-> `Agent`, `ask_question` <-> `AskUserQuestion`, `Workspace: "share"` <-> `isolation: "worktree"`) para habilitar el enjambre de subagentes, el QA adversario, los checkpoints interactivos y el `Tool-Call Gate` en ambos entornos.
- **Evolución de `scripts/ui-check.js` (Zero-Dependencies + 6 Nuevas Compuertas de Contrato UI):**
  - **Ejecución 100% Zero-Dependencies:** Reemplazo de `chalk` por códigos ANSI nativos de Node.js para que `ui-check.js` se ejecute instantáneamente desde cualquier copia de skill (`~/.claude/skills/` o `~/.gemini/config/skills/`) sin requerir `node_modules`.
  - **`MIN_FONT_SIZE_10PX`:** Bloqueo determinista de tamaños de fuente arbitrarios menores al umbral de accesibilidad de `10px` / `0.625rem` (ej. `text-[8px]`, `text-[9px]`, `text-[0.5rem]`).
  - **`NO_ARBITRARY_COLOR`:** Bloqueo de colores hardcodeados en corchetes JIT de Tailwind (`bg-[#123456]`, `text-[#fff]`, `border-[rgb(...)]`).
  - **`NO_ARBITRARY_PX`:** Bloqueo de medidas arbitrarias en píxeles (`text-[13px]`, `p-[7px]`, `gap-[15px]`) para hacer cumplir la política `REM-First`.
  - **`NO_UI_EMOJI`:** Bloqueo de emojis decorativos en el código de interfaz (`\p{Extended_Pictographic}`), exigiendo iconografía vectorial SVG del sistema.
  - **`NO_EMBEDDED_STYLE_TAG` y `NO_RAW_HEX_IN_STYLE`:** Prohibición de etiquetas `<style>` empotradas en vistas o componentes de producto (exceptuando únicamente `showroom.html`) y bloqueo de colores HEX crudos dentro de bloques `<style>`.
  - **Parser inteligente de comentarios:** Exclusión de comentarios HTML (`<!-- ... -->`), JSX (`{/* ... */}`), bloques (`/* ... */`) y líneas `//` (sin falsos positivos en URLs `https://`) antes de evaluar las reglas de interfaz.

## [2.32.1] - 2026-11-09

### 🛡️ Compuerta Determinista de UI (`ui-check.js`), Re-hidratación en Caliente y Promoción Harness²
- **Linter Determinista Ejecutable de UI (`scripts/ui-check.js` / `fwbaraldi ui-check`):**
  - Nuevo validador mecánico de ejecución obligatoria por terminal (`run_command`) antes de dar por cerrada cualquier creación o edición de interfaz.
  - Extrae y lista automáticamente las clases compuestas reales de `globals.css` (ej. `.badge-pill`, `.badge-tech`, `.btn-primary`) y devuelve `EXIT CODE 1 / [FAIL]` con el número de línea exacto si detecta: estilos inline (`style=`), cualquier utilidad `tracking-*`, clases genéricas fuera de token (`bg-gray-*`, `text-gray-*`, `shadow-2xs`), `font-mono` en elementos de UI, guiones largos (`—` / `–`), botones híbridos simulando checkboxes con íconos (`<Square>` / `<CheckSquare>`), múltiples modales anidados en el mismo archivo o archivos mayores a `350` líneas.
- **Re-hidratación en Caliente por Herramientas (`Tool-Call Gate` en `00_boot/context.md` y `AGENTS.md`):**
  - Para eliminar el decaimiento de atención por distancia de contexto (*Context Dilution*), antes de usar `write_file` o `edit_file` en una vista nueva, el agente tiene obligación mecánica de ejecutar `read_file` en ese mismo turno sobre `globals.css` y sobre 1 Vista Madre Canónica existente, inyectando los tokens reales en los últimos 1.000 tokens de su memoria inmediata.
- **Patrón de Layout Shell Cerrado (`<PageShell>` / `<AdminPageLayout>`):**
  - Estandarizado en `00_boot/context.md` y Etapa 06 el uso de componentes contenedores cerrados (`<PageShell>`) que reciben `title`, `subtitle`, `actions` y `kpis` por props cuando dos o más vistas comparten estructura, erradicando la re-escritura manual de cabeceras y grillas de métricas.
- **Blindaje de la Triple Aduana y Consumo de Clases Globales (`00_boot/context.md`, `06_visual_design_ui` y `ai_ui_compliance_audit_engine`):**
  - **Lectura obligatoria de CSS global y Vista Madre en el Pre-flight Check:** Antes de generar código visual, el agente debe consultar explícitamente las clases atómicas compuestas de `globals.css` / `showroom.html` (ej. `.badge-pill`, `.badge-tech`, `.btn-primary`) y la **Vista Madre Canónica (*Master View Skeleton*)** del proyecto, prohibiendo re-implementar badges o botones con cadenas ad-hoc de Tailwind o usar colores/sombras genéricas fuera de tokens (`bg-gray-*`, `text-green-*`, `bg-amber-*`, `text-emerald-*`, `shadow-2xs`).
  - **Prohibición absoluta de manipulación artificial de letter-spacing (`tracking-*`):** Expansión del bloqueo tipográfico a toda la familia de utilidades `tracking-*` (`tracking-tighter`, `tracking-tight`, `tracking-wide`, `tracking-wider`, `tracking-widest`) en encabezados, subtítulos, labels, badges y tablas.
  - **Restricción semántica de `font-mono` en UI (`momento_0_design_intelligence.md`):** Consagrado el uso exclusivo de `font-sans` para todos los textos, botones, estados y números de interfaz; `font-mono` queda estrictamente reservado para hashes criptográficos (SHA-256), UUIDs de auditoría, claves API o bloques de código fuente.
  - **Prohibición de controles híbridos (botones disfrazados de checkboxes):** Bloqueo en `ai_ui_compliance_audit_engine` contra botones que alternan variantes e íconos (`<Square>` / `<CheckSquare>`) para simular selección múltiple; exigencia de controles de formulario semánticos (`<input type="checkbox">` / `Checkbox` accesible).
- **Arquitectura Antimonolítica Estricta y Clonación de Vista Madre (`05_interaction_design_ux` y `06_visual_design_ui`):**
  - **Techo duro de 350 líneas y cero modales anidados:** Ningún archivo de vista o componente puede superar las `350` líneas, y queda prohibido anidar múltiples modales o sub-flujos dentro del mismo archivo (cada modal se desacopla en su propio submódulo).
  - **Clonación de Esqueleto Canónico (*Master View Skeleton*):** Al crear un nuevo módulo dentro de un arquetipo existente (ej. un panel de administración), el agente debe clonar el contenedor raíz, el espaciado vertical (`space-y-*` / `gap-*`) y la secuencia jerárquica de la vista madre aprobada en el proyecto.
- **Inmunidad Operativa y Gestión Documental para Facturación (`00_core_guardrails`):**
  - **Inmunidad del servidor de desarrollo local (`npm run dev`) y de supresiones del humano:** Prohibido matar procesos Node o reiniciar servidores locales activos del usuario, y prohibido reintroducir bloques visuales o elementos eliminados deliberadamente por el humano en turnos previos.
  - **Enrutamiento estricto por dominio (`docs-fwbaraldi/<modulo-o-tarea>/`) y bitácora mensual de tareas (`docs-fwbaraldi/informes/REGISTRO_TAREAS_YYYY-MM.md`):** Prohibición de dispersar planillas, CSVs o entregables en carpetas temporales (`scratch/` o raíz), y registro continuo en el mismo turno de cada tarea ejecutada con su impacto de negocio para rendición de cuentas y facturación mensual.

## [2.32.0] - 2026-11-01

### 🧠 Optimización para Modelos de Frontera, Autonomía por Radio de Explosión y Linaje de Datos
- **Descompresión y Limpieza de Redundancias Core (Dieta para Modelos de Alto Razonamiento):**
  - Eliminación del solapamiento entre `00_boot/context.md` y `skills/core/00_core_guardrails/SKILL.md`: `context.md` consolida las leyes de identidad, comportamiento, Triple Aduana y autonomía, mientras que `00_core_guardrails` concentra la taxonomía de `docs-fwbaraldi/`, protección de directorios externos, ergonomía cognitiva y checklist pre-entrega, reduciendo la carga de tokens de arranque sin perder una sola regla normativa.
  - **Calibración Unificada en `/init`:** Fusión de los cuestionarios de arranque (Setup Operativo *Solo-Pilot vs. Equipo* y *Perfil de Rigor Operativo*) en un único checkpoint interactivo (`ask_question`).
  - **Corrección Técnica de Encoding (`UTF-8 puro sin BOM`):** Reemplazo de la directiva obsoleta de UTF-8 con BOM por UTF-8 estándar sin BOM para garantizar compatibilidad total con compiladores modernos, JSON y ESM.
  - **Alineación de `00_operational_hygiene/SKILL.md`:** Sincronización de la tabla de ramas con las 8 etapas reales del framework y adecuación estricta a la regla P0 de soberanía manual de Git (el agente sugiere ramas y mensajes de commit semánticos, nunca ejecuta `git commit` ni `git push`).
  - Limpieza del directorio residual `temp-Engram-v1.15.11/` y retiro de workarounds obsoletos de versiones antiguas del IDE.
- **Gobernanza de Autonomía por Radio de Explosión (Blast Radius Governance):**
  - Modernización de `00_boot/context.md` y `skills/core/00_kalman_guardrail/SKILL.md`: el agente frena y presenta el brief de *Transparencia Operativa* ante decisiones de alto impacto o estructurales (inicializar carpetas, alterar contratos maestros, cambiar esquemas de base de datos o transicionar de etapa), pero ejecuta de forma fluida en un solo turno las órdenes operativas directas del usuario y el mantenimiento colateral obligatorio (`showroom.html`, `00_Backlog_Estrategico.md`, `mem_save`).
- **Trazabilidad Punta a Punta del Dato (Data-to-UI Lineage Check en Etapas 03 y 07):**
  - Incorporado el chequeo obligatorio de los 5 eslabones en cadena ante la creación o modificación de cualquier atributo de entidad: `1. Persistencia y Seguridad (DB/RLS) -> 2. Contratos y Tipado -> 3. Capa de Consulta/API (SELECT/Payload) -> 4. Vista de Carga/Admin -> 5. Renderizado Público y Condicional de Estado Vacío`.
- **Protocolo de Ecualización Anatómica de Módulos (Cross-Module Equalization en Etapas 05 y 06):**
  - Estandarización agnóstica para productos multi-módulo: jerarquía fija de cabeceras, política unificada de búsqueda (evitando buscadores locales redundantes), ubicación predecible de sub-navegación y colapso progresivo de barras de herramientas en móvil.
- **Seguridad de Directorios Externos y Sanitización de Divulgación (`00_core_guardrails`):**
  - **External Reference Read-Only (P0):** Cualquier ruta o repositorio externo provisto como referencia o fuente de análisis es 100% intocable (solo lectura).
  - **Filtro de Secreto de Negocio (NDA Filter):** Protección de datos comerciales sensibles y redondeo comunicacional de métricas al redactar casos de estudio o documentación pública.
- **Evolución de la Toolbox Comercial (`pricing_and_monetization_protocol` y `sales_enablement_and_pitch_protocol`):**
  - Estructuración de planes de evolución post-lanzamiento (Fase 2) por nivel de valor de negocio (*Técnico / Producto / Estratégico*), inclusión de talleres de habilitación para el equipo receptor en la oferta core, cláusula obligatoria de vigencia temporal e higiene tipográfica formal en propuestas.
- **Verificación en Vivo Condicional (Live Environment & MCP QA en Etapa 07) y Evolución Recursiva del Arnés (Harness²):**
  - Uso proactivo de asesores de base de datos, chequeo de tipos y herramientas de inspección de DOM en la Etapa 07 cuando estén disponibles en el entorno.
  - **Arquitectura de 3 Anillos de Inteligencia (Harness²):** Separación entre el *Arnés Base* (Core FWB), el *Arnés Evolutivo del Usuario* (`~/.fwbaraldi/user_harness.md` + Engram `scope: "personal"`, `topic_key: "harness/invariant-rule"`) y el *Arnés de Dominio del Proyecto* (`docs-fwbaraldi/`).
  - Incorporado el ciclo de evaluación contrastiva **Propose -> Probe -> Compose**, el filtro de **Contraste Conductual** en `00_skill_evaluation/SKILL.md`, el comando `/evolve` en `SKILL.md` y el respaldo/restauración automática de `user_harness.md` en `install.js`, `backup.js` y `restore.js`.
- **Hardening de Scripts CLI (`install.js` y `align.js`):**
  - Soporte retrocompatible de `.engram/config.json` con `project_name` y `project` para Engram `v1.20.0`, y cobertura completa de las 8 etapas y 16 herramientas en las listas de higiene anti-fragmentación.
- **Refuerzo Quirúrgico del Motor Anti-Slop, Delivery Gate y Reflujo Móvil (`Etapas 06, 07 y Toolbox`):**
  - **Expansión de `momento_0_design_intelligence.md`:** Incorporación de palancas de vitalidad (*Liveliness Toolkit*) para evitar el *Sterile Default*, límites de dosis (*Dose Caps*) para blur, glow, sombras y radios, y bloqueo explícito de clichés en landings (*eyebrow badges* redundantes sobre el H1, puntos de estado pulsantes falsos, bordes izquierdos decorativos, terminales falsas) y en paneles/dashboards (*Default Dashboard Shell*, *stat cards* con deltas inventados, *activity feeds* ficticios y gráficos sin pregunta accionable).
  - **Compuerta de Entrega (`Delivery Gate`) e Higiene de Comentarios en `ai_ui_compliance_audit_engine`:** Reglas estrictas de affordances interactivas (`cursor: pointer` en capa base, semántica nativa, cero controles muertos), performance en marcado (`fetchpriority="high"` en Hero sin lazy, dimensiones intrínsecas contra CLS, `prefers-reduced-motion`), limpieza de comentarios robóticos de IA y checklist binario pre-entrega.
  - **Reflujo Móvil Real en `responsive_and_global_readiness_protocol`:** Prohibición del *Two-State Layout* (protegiendo la banda media `600px-1024px`), reemplazo de `100vh` rígido por `auto`/`100dvh`, separación entre áreas táctiles, equivalencia táctil para `:hover` y resguardo de `scroll-padding` ante barras fijas y teclado virtual.
  - **Prevención de la Alucinación del Gris sobre Gris en `wcag_accessibility_audit_engine`:** Tabla matemática de pares críticos engañosos (`#777777` sobre blanco, `#555555` sobre negro), contraste no textual de `3:1` y regla del peor punto sobre imágenes/gradientes.
  - **Protocolo Termonuclear de Regresiones y Linaje en `momento_1_completeness_audit.md`:** Estandarización de los 5 eslabones del `Data-to-UI Lineage Check` e incorporación de las 4 leyes de auditoría profunda de código: *Cero investigación a medias* (prohibición de especular cuando el backend/DB es accesible), rastreo de impacto colateral entre módulos, protección de regresiones de *DevEx* (`.env`, puertos, scripts) y control de fugas de permisos/*feature gates* contra `SECURITY.md` y `BUSINESS.md`.

## [2.31.0] - 2026-09-28

### 🎨 Showroom UI Vivo, Triple Aduana y Arquitectura Sanitaria Modular
- **Ley Sagrada de Accesibilidad Tipográfica (Umbral Mínimo 10px / 0.625rem):**
  - Consagrada la prohibición absoluta de utilizar cualquier tamaño de fuente menor a **10px** (`0.625rem`) en cualquier proyecto, vista, badge, pie de foto, micro-etiqueta o texto legal. Todo valor inferior se cataloga como fallo crítico de accesibilidad y legibilidad.
- **Higiene Estricta de CSS y Prohibición de Clases Fantasma (Anti-Class Inflation):**
  - **Prohibición Absoluta de CSS Inline:** Prohibido el uso de `style="..."` o etiquetas `<style>` empotradas en HTML/JSX/PHP.
  - **Cero Clases No Declaradas de Frameworks:** Prohibido ensuciar el marcado con clases utilitarias sobrantes (Tailwind, Bootstrap, shadcn) que contradigan o ignoren las clases globales ya acordadas (ej. botones, cards, tipografía).
  - **Mandato de Consulta ante Ausencia de Regla:** Si una vista requiere un estilo o variante no contemplado en `showroom.html` + `DESIGN.md`, la IA tiene prohibido inventarlo sobre la marcha: debe frenar, advertir al humano y proponer su incorporación formal primero.
- **Mandato de Arquitectura Sanitaria, Fragmentación y Componentización Modular:**
  - Prohibición estricta de monolitos de código y acoplamiento tóxico (vistas de 500+ líneas).
  - **Next.js / TS / React:** Páginas como orquestadores limpios, componentes atómicos desacoplados (`components/ui/`, `components/features/`), tipos en `.types.ts`, lógica en custom hooks (`use[Feature].ts`) y aislamiento estricto de Server/Client Components (`'use client'`).
  - **HTML / PHP / Vanilla:** Separación sanitaria de la tríada: Estructura (marcado semántico/partials), Decoración (CSS externo/tokens, cero inline styles) e Interacción (módulos JS externos, cero scripts embebidos en el template).
- **La Tríada de Policías de Consistencia (`showroom.html` + `DESIGN.md` + `VOICE.md`):**
  - Consagrada la **Triple Aduana Inviolable** en `00_boot/context.md` y `skills/core/00_core_guardrails/SKILL.md`. Al crear o modificar cualquier vista, página, sección o módulo, queda terminantemente prohibido inventar o improvisar componentes o estilos.
  - La IA debe consultar obligatoriamente: 1) `showroom.html` para respetar componentes existentes, estados y marcado; 2) `DESIGN.md` para tokens y variables; 3) `VOICE.md` para microcopy, tono y Sentence case.
- **Living Showroom UI Hub & Documentación para Devs (`showroom.html`):**
  - Plantilla agnóstica sin componentes predeterminados forzados, estructurada para co-crear y registrar componentes vivos, tablas de especificaciones técnicas (clases, modificadores) y snippets copiables para desarrolladores.
- **Mandato de Sincronía Bidireccional y Enlace Visible en Chat:**
  - Tras cualquier cambio de UI, la IA debe entregar el enlace local directo al `showroom.html` en el chat recomendando al humano abrirlo en su navegador para validar visualmente el impacto del cambio.
- **Hardening de Coherencia Interna y Auditoría Automática:**
  - Refactorización completa de `templates/showroom_ui.html` eliminando 100% de estilos inline (`style="..."`), migrando a unidades relativas `rem` y espacio de color `oklch()`.
  - Limpieza ortotipográfica transversal en `00_boot/context.md`, `00_core_guardrails/SKILL.md` y `06_visual_design_ui/SKILL.md` (Sentence case estricto y erradicación de guiones largos `—`).
  - Unificación de la taxonomía de `docs-fwbaraldi/` en `00_core_guardrails/SKILL.md` (`06_UI/showroom.html`, `08_Telemetry/` y contratos vivos en raíz).
  - Optimización de latencia en el Boot Step -3 paralelizando llamadas a Engram y volviendo `mem_search` condicional a la ausencia de `00_Backlog_Estrategico.md`.
  - **Cableado Secuencial Completo (Etapas 01 a 08):** Conexión explícita de los 28 sub-archivos `skills/momento_*.md`, estandarización del bloque *Protocolo de memoria y handoff* (persistencia Engram + handoff explícito a la etapa siguiente) y verificación física en disco de las 132 rutas relativas.
  - **Poda Quirúrgica de Arneses (Harness Pruning) y Desanclaje de Dominio:** Eliminación de carpetas anidadas duplicadas en inglés (`ux-audit-rethink`, `wcag-accessibility-audit`), destilación de teoría básica redundante en los motores y momentos pesados (reduciendo más de 3.900 líneas de ruido de contexto sin perder una sola matriz o regla propietaria) y reemplazo de ejemplos fijos de maquetismo en Etapa 02 por plantillas agnósticas.
  - **Orquestación Multi-Agente y Enjambre Táctico (Agentic Swarm Protocol):** Incorporación en `00_boot/context.md`, `SKILL.md` y `00_system_awareness/SKILL.md` del despliegue paralelo (*Fan-Out / Fan-In*) de subagentes (`invoke_subagent`) para benchmarks competitivos y auditorías 3D (85 pts), validación adversaria Constructor vs. Inspector en la Triple Aduana, divergencia visual en ramas aisladas (`Workspace: "share"`), checkpoints interactivos nativos (`ask_question`) y gobernanza semántica avanzada en Engram (`mem_judge`, `mem_suggest_topic_key`, `mem_capture_passive`).
  - **Auditoría Profunda en `scripts/internal-audit.js`:** Validación recursiva de los 78 archivos Markdown bajo `skills/` (sincronía a `v2.31.0`, erradicación total de guiones largos `—` / `–` y limpieza de encabezados legados `# Skill XX`).



## [2.30.0] - 2026-09-04

### ⚡ Onboarding Adaptativo, Reingreso Proactivo y Showroom UI Interactivo
- **Onboarding Adaptativo en Inicialización (`/init` & `context.md`):**
  - Censo no-invasivo del Workspace para bifurcar la experiencia entre proyectos nuevos (Greenfield) y proyectos en curso (In-flight / Legacy).
  - Guía inmediata a la Etapa 01 con 3 preguntas estratégicas para proyectos desde cero.
  - Ofrecimiento de 4 vías de valor para proyectos existentes: auditoría de UI para extraer `DESIGN.md`, generación de Showroom UI, mapa de arquitectura y orden de backlog.
- **Panel de Reingreso Proactivo con "Próximo Paso Recomendado" (Next Best Action):**
  - El Boot Step -1 ahora formula una propuesta concreta y asertiva de acción inmediata para no perder el impulso de trabajo entre sesiones.
- **Showroom / TestUI Interactivo (`showroom.html`):**
  - Nueva plantilla canónica en `templates/showroom_ui.html` y formalización en `skills/methodology/06_visual_design_ui/SKILL.md` de una vista interactiva viva que expone tokens, componentes y estados juntos.
  - Permite a humanos y a la IA auditar visualmente consistencias, detectar faltantes y extender el diseño en sincronía con `DESIGN.md`.
- **Pre-flight Design & Voice Check (Inyección en CoT):**
  - Obligación formal en `context.md` y `00_core_guardrails/SKILL.md` de declarar tokens de `DESIGN.md` y reglas de `VOICE.md` antes de emitir bloques de código de renderizado visual, eliminando la deriva de atención (*Attention Drift*).
- **Poda Quirúrgica de Arneses Obsoletos:**
  - Limpieza de advertencias sintácticas y roleplay redundantes para optimizar el consumo de tokens y acelerar la inferencia en modelos modernos (Gemini 2.0/3.0 y Claude 3.5/3.7).

## [2.29.0] - 2026-08-26

### 🚀 Etapa 08: Continuous Discovery & Data Intelligence (El Bucle Infinito)
- **Sub-Skill Metodológica `skills/methodology/08_continuous_discovery_telemetry/SKILL.md`:**
  - Creación formal de la Etapa 08 para transformar datos de uso real post-lanzamiento en diagnósticos de UX y decisiones de producto.
  - **Filosofía Zero-Math & Human-First:** Democratización del análisis analítico para diseñadores y creadores no expertos mediante lenguaje natural y metáforas directas.
  - **Data UX & Pirámide de Urgencia:** Especificación de vistas según el tipo de usuario (Operativo < 3s, Táctico 1-5 min, Estratégico 30s) y árbol de decisión de componentes visuales (regla anti-tortas).
  - **Diagnóstico Causa-Efecto:** Estructura obligatoria de 5 pasos (Hecho Objetivo ➔ Interpretación Humana ➔ Soluciones con Trade-offs ➔ Priorización ➔ Aprobación Humana).
  - **Bucle Infinito a Backlog y Etapa 01:** Registro automático de decisiones confirmadas en `00_Backlog_Estrategico.md` y salto sugerido a `01_problem_framing` ante cambios estructurales de mercado.
- **Nuevas Plantillas Canónicas en `templates/`:**
  - `templates/data_diagnostic_report.md`: Plantilla para `01_Data_Diagnostic_and_Insights.md`.
  - `templates/action_registry_decisions.md`: Plantilla para `02_Action_Registry_and_Decisions.md`.
- **Integración de Ruteo Global & Slash Command:**
  - Actualizado `/etapa [1-8]` en `SKILL.md` (local y global) y sincronizado con `00_boot/context.md`.
- **Universal UI Gatekeeper (Aduana de Renderizado Inviolable):**
  - Incorporado en `00_boot/context.md` y `00_core_guardrails/SKILL.md` un trigger determinista que fuerza la consulta de `docs-fwbaraldi/DESIGN.md` y `VOICE.md` ante la creación o edición de cualquier archivo de renderizado (`.php`, `.html`, `.jsx`, `.tsx`, `.vue`, `.blade.php`, `404.php`, `500.html`, etc.), erradicando el sesgo de backend y el uso de componentes genéricos (Bootstrap 5 o Tailwind default).

## [2.28.0] - 2026-08-26

### ⚡ Arquitectura Just-in-Time (JIT) y Compatibilidad con Prompt Caching
- **Router Determinista Just-in-Time en `SKILL.md`:**
  - Optimización del punto de entrada para cargar sub-skills metodológicas (Etapas 01 a 07) y los 16 protocolos de la Toolbox bajo demanda estricta.
  - Eliminación de la saturación cognitiva (*Context Rot*) y reducción de hasta un 85% en el consumo de tokens por mensaje en modelos avanzados (Gemini, Claude, GPT-4).
- **Diseño Optimizado para Prompt Caching:**
  - Estructuración inmutable del ancla de boot (`context.md` y `SKILL.md`) para maximizar el uso de caché estático en LLMs modernos, acelerando el *Time-to-First-Token*.
- **Sintaxis XML Estricta para Guardrails:**
  - Envoltorio semántico de directivas de atención (`<behavior_contract>`, `<always>`, `<never>`, `<strict_never>`, `<core_self_protection>`, `<human_sovereignty_mandate>`) para maximizar la adherencia y cumplimiento de reglas en modelos basados en transformadores (Claude 3.5 Sonnet y Gemini 1.5/2.0).
- **Higiene y Trazabilidad del Core:**
  - Sincronización 1:1 del árbol de estructura del repositorio en `README.md` y `DOCUMENTACION_IA.md`.
  - Blindaje del protocolo de verificación de versión remota pre-saludo en arranque.

### 📚 Compilador de Base de Conocimiento y Suite Completa de Contratos Vivos
- **Suite Completa de Contratos Vivos de Soberanía:**
  - Formalización y creación de plantillas canónicas en `templates/` para blindar el producto en todos sus niveles:
    - `BUSINESS.md`: Contrato de Lógica de Negocio, tiers/planes, límites e invariantes sagradas (`templates/business_md.md`).
    - `SECURITY.md`: Contrato de Ciberseguridad, matriz RBAC granular, políticas Row-Level Security (RLS) y sanitización (`templates/security_md.md`).
    - `LEGAL.md`: Contrato de Privacidad, consentimiento de cookies, retención/derecho al olvido y compliance de pagos (`templates/legal_md.md`).
    - `UX.md`: Contrato de Ergonomía, leyes de tiempo de respuesta, Optimistic UI y mandato de "Zero Dead-Ends" (`templates/ux_md.md`).
    - `KNOWLEDGE.md`: Base de Conocimiento y Manual Vivo del Producto (`templates/knowledge_md.md`).
  - Actualización oficial en `MAPA_DE_ARTEFACTOS.md`.
- **Protocolo de Compilación de Conocimiento (`product_knowledge_compiler_protocol`):**
  - Incorporado al Toolbox (Arsenal de 16 Protocolos) para traducir de forma automática toda la inteligencia validada en las Etapas 01 a 07 hacia artefactos de ayuda y soporte.
  - Elimina el "Handoff Ciego" hacia los equipos de CX y redactores de manuales.
  - Arquitectura basada en **ISO/IEC/IEEE 26514:2022** (8 atributos de calidad) e **ISO/IEC/IEEE 26515** (sincronía ágil con User Stories).
  - Inyección de metodologías científicas de estructuración: **Information Mapping®** (6 bloques semánticos y límite digital $5 \pm 1$ ítems), **Precision Content** (propósito técnico único) y separación de cuadrantes **Diátaxis**.
  - **Taxonomía Cognitiva Estricta (Concept vs. Task):** Separación tajante entre asimilación teórica (Memoria Semántica, 3ra persona expositiva) y ejecución instrumental (Memoria Procedimental, 2da persona imperativa, regla *"un paso = una acción"*), eliminando el ruido vectorial en RAG.
  - **Leyes de Usabilidad y QA de Información:** Inyección de la regla del 79% de escaneo visual (Nielsen Norman), la Ley Anti-Putrefacción (*Anti-Rot Principle* contra sobre-detalle efímero) y el protocolo de auditoría *Fresh Clone Test*.
  - Higiene lingüística estricta (filtros anti-slop, erradicación de adjetivos promocionales y adverbios condescendientes, máx. 25 palabras por oración) y tubería multiagente secuencial con bucle de guardrails (*Iterative Refinement* ante `REJECTED_INPUT`).
  - **4 Adaptadores de Destino de Publicación (Target Publishing Adapters):**
    - *Docs-as-Code:* Exportación a `.mdx` interactivo con `<AccordionGroup>`, `<CardGroup>`, `<Tabs>` y configuración de navegación para **Mintlify**, **Docusaurus** y **Nextra**.
    - *Help Centers SaaS:* Artículos atomizados HTML/Markdown con tags de búsqueda y snippets para widgets in-app (**Zendesk**, **Intercom**, **HelpDocs**, **HubSpot**).
    - *In-App RAG / Factoría Propia:* Generación de `knowledge_chunks.json` estructurado con metadatos para bases de datos vectoriales (**Supabase pgvector**, **Pinecone**).
    - *Universal Markdown:* Formato canónico `docs-fwbaraldi/KNOWLEDGE.md` para **Notion**, **Confluence** o repositorios internos.
  - **Directivas de Internacionalización y Diseño i18n-Ready:**
    - Filtro *Clean Source* (neutralidad cultural y erradicación de modismos locales).
    - Regla de la cursiva para protección de motores de traducción automática (Machine Translation).
    - Buffer del +30% de expansión de texto en interfaces y parametrización de fechas, números y monedas.
    - Traducción modular a nivel de bloque (*Single-Source*) para reducir hasta un 80% los costos de localización.
  - **Pipeline de Mantenimiento Continuo (Continuous DocOps):**
    - Diffing automatizado a nivel de bloque (`block_id` + hash) para aislar deltas y evitar la re-traducción o re-procesamiento de manuales completos.
    - Sincronización multicanal atómica e instantánea hacia portales web, manuales PDF y bases vectoriales RAG.
- **Doble Salida RAG para Asistentes de IA:**
  - Generación de System Prompts y chunks de contexto para dos modalidades de copiloto: Modo Público / Landing (preventa y alcance) y Modo In-App / Dashboard (guía contextual y soporte operativo paso a paso).
- **Selector Interactivo de Perfiles de Rigor Operativo (`/init` & Boot Step -1):**
  - Calibración interactiva al inicializar un proyecto para adaptar el scope y la carga cognitiva:
    - *⚡ Modo Lean / MVP Express:* Activación mínima (`DESIGN.md` + `VOICE.md`), sin burocracia de CX.
    - *🚀 Modo Standard Product:* Suite equilibrada (`DESIGN` + `VOICE` + `BUSINESS` + `UX` + `KNOWLEDGE.md`).
    - *🛡️ Modo Enterprise / Hardened:* Suite completa para proyectos regulados (`DESIGN`, `VOICE`, `BUSINESS`, `SECURITY`, `LEGAL`, `UX`, `KNOWLEDGE`).
    - *🎛️ Modo Custom:* Selección granular de contratos y etapas activas.
- **Higiene de Contexto y Optimización de Tokens (Emoji Purge):**
  - Eliminación de 780+ emojis decorativos en 77 archivos de instrucciones internas (`skills/`, `00_boot/`, `templates/` y `SKILL.md`), reduciendo drásticamente el consumo de tokens y el ruido en el arnés cognitivo de la IA sin perder legibilidad ni estructura.
- **Integración con Etapa 07 (Handover & QA):**
  - Mapeo del compilador en el Momento 3 y en los Próximos Pasos del Handoff como paso previo al Go-To-Market.

## [2.27.0] - 2026-08-10

### 🚀 Asimilación Integral de Ecosistema Agéntico (Engram v1.20.0, Ergonomía Cognitiva y Slicing)
- **Motor Engram v1.20.0 (Catálogo de 20 Herramientas MCP):**
  - Actualización del binario objetivo a **Engram v1.20.0** con soporte nativo para `mem_review` (auditoría de vigencia y decadencia de hipótesis de diseño).
  - Búsqueda transversal entre proyectos (`mem_search(all_projects=true)`) para rescatar y reutilizar patrones arquitectónicos y de UX previos.
  - Adopción del algoritmo de ranking ponderado **BM25** sobre SQLite FTS5 (priorizando títulos, tags y topic_keys).
  - Incorporación del **Save-Nudge de 15 minutos** en sesiones y workshops de diseño intensivos para evitar la pérdida de contexto contextual.
- **Ergonomía Cognitiva de Documentación (`00_core_guardrails`):**
  - Inyección de los 6 principios de diseño cognitivo: *Lead with the answer* (decisión primero), *Recognition over recall* (matrices sobre prosa), *Chunking*, *Progressive disclosure*, *Signposting* y *Review empathy*.
- **Higiene Operativa Avanzada (`00_operational_hygiene`):**
  - Incorporación del estándar **Work-Unit Atomic Commits**: entregas atómicas que agrupan comportamiento + pruebas/criterios + documentación + frontera de rollback en un único commit narrativo.
- **Jerarquía de Epics y Tareas Técnicas (Etapas 03 y 07):**
  - Desglose formal en **Parent Stories** (valor de negocio/usuario, cero código) y **Child Tasks** por componente técnico (`API`, `UI`, `Data`) con contratos de dependencia claros y diagramas Mermaid (Secuencia, Estados, ERD).
  - Incorporación de la ruta de revisión **Spec-Driven Delivery (SDD Review Path)** en el Handoff de la Etapa 07.
- **Expansión del Arsenal Toolbox (15 Protocolos Totales):**
  - **`systemic_issue_triage_protocol`:** Protocolo para triaje sistémico por clases de causa raíz y aplicación del *Over-Engineering Test* (simplificar/eliminar antes que agregar capas).
  - **`strategic_epic_slicing_protocol`:** Protocolo para desglosar grandes iniciativas en Epics e Historias Hijas compatibles con Jira, Linear y GitHub Issues.

## [2.26.15] - 2026-08-10

### 🛡️ Blindaje Anti-Fragmentación del Instalador y Orquestador Único
- **Single Skill Root Container:** Estandarización obligatoria del despliegue del framework como una **única skill global orquestadora** (`baraldi-framework`), prohibiendo la dispersión de sub-habilidades en la raíz del entorno.
- **Instalador Auto-Higienizante (`scripts/install.js`):**
  - Corrección de la ruta estándar hacia `~/.gemini/config/skills/baraldi-framework`.
  - Limpieza automática (`cleanupFragmentedSkills`) de sub-skills huérfanas en la raíz global.
  - Autoconfiguración atómica de `mcp_config.json` (nodo `engram`) y `AGENTS.md`.
  - Resiliencia ante bloqueos de archivos `EBUSY`/`EPERM` en Windows cuando el motor Engram está en ejecución.
- **Sistema Integrado de Backup y Salvaguarda de Memoria (`scripts/backup.js` & `scripts/restore.js`):**
  - Comandos CLI dedicados (`fwbaraldi backup`, `fwbaraldi restore`, `fwb-backup`, `fwb-restore`, `baraldi-backup`, `baraldi-restore`) para respaldar y recuperar la base de datos de conocimiento de Engram ante formateos o migraciones de equipo.
  - Empaquetado dual: genera archivos comprimidos `.zip` con volcado SQLite (`engram.db`) y exportación universal JSON (`engram-export.json`) acompañada de `manifest.json`.
  - **Safety Net Preventivo:** La restauración genera automáticamente un snapshot de seguridad previo de la memoria actual antes de sobrescribir.
  - Alerta y recordatorio de salvaguarda de memoria en la pantalla post-instalación de `scripts/install.js`.
  - Documentación completa en `README.md`, `NO_ENTIENDO_NADA.md`, `SECURITY.md`, `DOCUMENTACION_IA.md` y `SKILL.md`.

## [2.26.14] - 2026-06-07

### ⚡ Soporte para Vistas Semilla de Referencia (Seed Views Sync)
- **Vistas Semilla (Seed Views):** Incorporación del concepto de "Vistas Semilla" (archivos de componentes o vistas de código HTML/JS ya validadas y aprobadas). Se obliga al agente a preguntar explícitamente en el chat por ellas al inicio de la Etapa 06.
- **Autocompletado Automatizado:** Configuración para que el agente lea estas vistas semilla y autocomplete la definición de tokens y componentes del `DESIGN.md` basándose directamente en el código de producción.
- **Higiene en Contexto Boot:** Integrado el mandato en el punto 10 de `00_boot/context.md` y en las directivas de comportamiento `ALWAYS` de la Etapa 06 para asegurar sincronía de variables y evitar discrepancias.

## [2.26.13] - 2026-06-07

### ⚡ Detección de CSS Base e Integración de Proyectos Existentes (Retrofit)
- **Retrofit & Existing CSS Check:** Agregada directiva operativa en la Etapa 06 (Momento 3) para escanear y extraer variables base (`--*`) y configuraciones de frameworks (`tailwind.config.js`, `bootstrap.css`) en proyectos preexistentes.
- **Mapeo de Variables CSS:** Integrada la sección `framework_sync` y `variables_mapping` en el YAML del `DESIGN.md` para mapear los tokens con variables CSS existentes, previniendo discrepancias y duplicaciones de estilos.
- **Neutralidad Estética Absoluta:** Limpieza del template del `DESIGN.md` para eliminar valores y tipografías sugeridas por defecto (como "Satoshi"), convirtiéndolo en un lienzo neutro. Se obliga a la IA a pedir el input estético al usuario o derivarlo del CSS existente.
- **Compilador de Prompt de IA:** Actualizado el motor en la Etapa 07 para instruir a la IA programadora sobre el uso estricto de las variables mapeadas (`variables_mapping`) y clases del framework base detectado.

## [2.26.12] - 2026-06-07

### ⚡ Integración de Estándar Avanzado DESIGN.md (getdesign.md)
- **9 Secciones Canónicas:** Ampliación del estándar de `DESIGN.md` para cubrir las 9 secciones oficiales del ecosistema abierto: *Depth & Elevation*, *Responsive Behavior* y *Agent Prompt Guide*.
- **No Inline Values (Copy/Style Lock):** Implementación de la prohibición absoluta de valores de estilo en bruto (HEX, px) en la prosa explicativa, forzando el uso obligatorio de referencias cruzadas `{tokens.xxx}`.
- **Esquema de Componentes YAML:** Inclusión de definiciones discretas de componentes (`components:`) y estados (`active`, `disabled`) directamente en el front-matter de YAML.
- **Motores de QA Actualizados:**
  - *Compiler Engine:* Traduce el nuevo YAML de componentes en micro-prompts de estados específicos.
  - *Compliance Audit Engine:* Comprueba de forma automatizada las violaciones al principio "No Inline Values", contrastes WCAG y dimensiones mínimas de áreas táctiles en móviles (44x44px).

## [2.26.11] - 2026-06-07

### 📐 Normalización de DESIGN.md y Linter CLI (Google Labs)
- **Estructura YAML Normalizada:** Inserción del bloque YAML de tokens en la plantilla de `DESIGN.md` para hacerlo completamente compatible con el estándar abierto y analizable por agentes de IA.
- **Validación Automatizada (Linter CLI):** Incorporación del mandato de auditoría `npx @google/design.md lint docs-fwbaraldi/DESIGN.md` en la Etapa 06 (Momento 3) y criterios de calidad para comprobar errores estructurales y contrastes WCAG.

## [2.26.10] - 2026-06-07

### 🛡️ Consistencia Visual y de Voz Automática (DESIGN.md & VOICE.md)
- **Mandato de Contrato Visual (DESIGN.md):** Definición explícita de `DESIGN.md` en el boot context y core guardrails como el contrato visual del proyecto optimizado para IAs (consistencia, portabilidad y estructura técnica). Se obliga al agente a crearlo, mantenerlo y consultarlo obligatoriamente antes de codificar o diseñar cualquier nueva sección o vista.
- **Alineación Proactiva de Voz y Texto (VOICE.md):** Directiva estricta que exige al agente verificar de forma proactiva la presencia de `VOICE.md` al generar maquetados, layouts o código frontend, obligando a ofrecer de forma proactiva alinear los textos del producto y prevenir copys genéricos.

## [2.26.9] - 2026-06-07

### 🌐 Hito de Core Agnóstico y Evasión Avanzada de IA
- **Core 100% Agnóstico:** Refactorización de la sección en español del `ux_writing_engine` para eliminar referencias personales a Leo Baraldi. Ahora se enfoca en principios universales de voz humana, trato directo y adaptabilidad al tratamiento gramatical del proyecto.
- **Evasión Avanzada de Detectores de IA (Bypass Algorítmico):** Integración de pautas técnicas en `references/humanizer.md` para redactar textos de formato largo que no sean detectados como IA:
  - *Burstiness:* Directivas para variar intencionadamente la longitud de las oraciones.
  - *Asimetría Narrativa:* Reemplazo de viñetas estructuradas por párrafos con conectores orgánicos dinámicos.
  - *Erradicación de Clichés:* Identificación de palabras deladoras comunes (ej: "barrer" aplicado a tareas).
  - *Límites de Evasión:* Establecimiento de un guardrail que prioriza la claridad técnica y del negocio sobre ganarle matemáticamente a los detectores de IA, previniendo la caricaturización del tono.

## [2.26.8] - 2026-06-07

### ✍️ Integración de Estándares de Content Design y UX Writing
- **Mitigación de Sesgo WEIRD:** Inyección de guardrails contra la asunción por defecto de conectividad constante, bancarización internacional y alta confianza institucional para productos enfocados en LatAm.
- **Estandarización de Llaves i18n:** Definición de reglas de jerarquía de traducción (`generic.*`, `featureArea.subArea.element`) para agilizar el handoff de textos.
- **Endurecimiento de Reglas de Redacción:** Prohibición explícita de emojis en la interfaz del producto, enlaces genéricos ("haz clic aquí"), gerundios decorativos de cierre y abreviaciones latinas en inglés.
- **Glosario de UX e Integración:** Creación de una matriz de equivalencia para palabras críticas de interfaz (ej. *Settings* -> *Ajustes*) y ejemplos de código.
- **Patrones de Auditoría Automáticos:** Adición de patrones Grep de escaneo rápido para plantillas HTML y JSON de localización.

### 🛡️ Mantenimiento y Estabilidad del Ecosistema
- **Purga de Pencil en E05:** Eliminación de la mención obsoleta a "Pencil" en la etapa de diseño de interacción.
- **Exclusión de Temporales en Health Check:** Modificación de `health-check.js` para ignorar la carpeta de base de datos local `temp-Engram-v1.15.11`, limpiando falsos positivos de obesidad cognitiva.

## [2.26.7] - 2026-05-27

### ✍️ Estándar de Escritura Humana y Personalidad (Humanizer)
- **Creación de references/humanizer.md:** Integración del manual maestro en español basado en Wikipedia AI Cleanup para eliminar la redacción artificial de IA, promoviendo el ritmo asimétrico, la inyección de voz ("Personality and Soul") y la toma de posturas claras.
- **Transversalidad Global (Boot Context):** Adición de la directiva de escritura en `00_boot/context.md` para forzar que toda comunicación conversacional y entregables cumplan con el estándar.
- **Refactorización de Guardrails:** Simplificación de `skills/core/00_core_guardrails/SKILL.md` delegando la especificación al manual unificado y evitando redundancias.
- **Alineación de UX Writing y VOICE.md (Etapa 05):** Inclusión de la directiva en el `ux_writing_engine` y en la plantilla de `VOICE.md` para garantizar que la interfaz del producto herede nativamente los guardrails anti-slop humanos.

## [2.26.6] - 2026-05-27

### 🔄 Adopción Retroactiva y Consistencia DRY UI
- **Protocolo de Adopción Retroactiva (Retrofit):** Integración de un flujo mandatorio en `00_boot/context.md` para proyectos preexistentes, forzando la auditoría de activos actuales, mapeo de equivalencias metodológicas y planes de alineación mínima.
- **Consistencia Transversal de Diseño (DRY UI):** Nueva directiva en `skills/core/00_core_guardrails/SKILL.md` que obliga a heredar de forma automática los tokens de diseño y la línea de estilo definidos previamente (ej. en el Home).
- **Reutilización Obligatoria de Componentes:** Inserción de mandatos estrictos contra la duplicación de código e interfaces para componentes comunes reutilizables (navs, footers, etc.), agregando las respectivas casillas en la lista de verificación final.

## [2.26.5] - 2026-05-16
 
 ### 📄 Evolución Documental y Protocolo de Lanzamiento
 - **Mapa de Artefactos:** Creación del catálogo oficial `MAPA_DE_ARTEFACTOS.md` que detalla todos los entregables físicos y digitales del framework por etapa, facilitando el onboarding y la transparencia con stakeholders.
 - **Evolución del Lanzamiento:** Integración de la estrategia de **Lanzamiento Gradual** (Interno/F&F/Público) en el `product_launch_protocol`, incluyendo el bucle de "Regreso al Lápiz" para casos de uso no mapeados detectados en producción.
 - **Puente Metodológico (Bridge):** Conexión formal entre la Etapa 07 (Handover) y el Protocolo de Lanzamiento para asegurar un aterrizaje suave del producto.
 - **Sincronización de README:** Integración de accesos directos al Mapa de Artefactos y clarificación de la carpeta `docs-fwbaraldi/` como contenedor de soberanía.

 ## [2.26.4] - 2026-05-14

### 🛡️ Arquitectura y Hardening Metodológico Final
- **Añadido:** **Sprint de Hardening Metodológico (Skill Judge Audit).** Se integraron bloques de **NEVER Lists** (Anti-patrones) y **ALWAYS Lists** (Mandatos) en las 7 etapas metodológicas, elevando el scoring a **10/10**.
- **Cambiado:** **Bridge Architecture v3.** Reorganización total de las etapas metodológicas. Los motores tácticos (Engines) ahora residen en subcarpetas `/engines` dentro de cada etapa.
- **Eliminado:** **Deprecación de Tech Guardrails.** Se eliminaron herramientas de implementación (React, Next.js, Tailwind) para mantener el framework agnóstico.
- **Sincronizado:** Versión global `v2.26.4` unificada en todos los archivos core, skills y metodologías tras la auditoría de integridad y reparación de enlaces internos.
- **Hardening:** Elevación del **Baraldi Report Design System** a la `v2.26.4`. Se inyectaron mandatos Anti-Slop (`ALWAYS/NEVER`) para garantizar la accesibilidad WCAG AA y la coherencia visual en todos los entregables generados por IA.

## [2.26.3] - 2026-05-14


### 🛡️ Protocolo de Censo de Ecosistema (Setup Inicial)
- **Añadido:** **Paso 0 - Ecosystem Setup (Etapa 01).** Ahora el framework obliga a realizar una configuración inicial del equipo y gobernanza antes de iniciar cualquier diseño. Esto garantiza que la IA sepa exactamente a quién responde y qué nivel de burocracia aplicar.
- **Añadido:** **Mandato de Censo (Guardrails).** Se formaliza la obligación de la IA de explicar el valor de esta configuración (Adaptabilidad) y recordar que es reconfigurable en cualquier momento.

## [2.26.2] - 2026-05-14

### 🛡️ Inteligencia Adaptativa (Human-Centric Hardening)
- **Añadido:** **Ley de Inteligencia Adaptativa de Perfil.** El framework ahora detecta el contexto del usuario (Lobo Solitario vs. Equipo) para ajustar el nivel de burocracia metodológica.
- **Mejorado:** **Bridge Architecture v2.** Las integraciones con la Toolbox en las Etapas 01, 03, 04, 05 y 06 ahora son condicionales. Para usuarios solitarios, el agente actúa como "sparring" técnico directo, omitiendo la logística de workshops y facilitación grupal.

## [2.26.1] - 2026-05-14

### 🛡️ Core Guardrails & Comunicación
- **Eliminado:** **Mandato de Omnipresencia de Actores.** Por decisión del autor, se simplifica el protocolo de comunicación de la IA, eliminando la obligación de personificar a los colaboradores en cada interacción para priorizar un diálogo directo y el reconocimiento de liderazgo del autor principal.

## [2.26.0] - 2026-05-13

### 🛡️ Protocolo de Recuperación y Soberanía (Recovery Tokens)
#### Añadido
- **Recovery Token Protocol (P0):** Implementación de la lógica de recuperación ante ambigüedad de proyectos. Ahora el framework obliga a la IA a detenerse y solicitar intervención humana cuando se detectan múltiples proyectos en un mismo workspace.
- **Soporte Nativo Engram v1.15.11:** Integración de los campos `project_choice_reason` y `recovery_token` en todas las operaciones de escritura de memoria.
- **Mandato de Soberanía Humana (P0):** Nueva ley ética que prohíbe el reduccionismo o la síntesis no autorizada del trabajo del usuario. La IA ahora está obligada a preservar íntegramente el input humano durante las iteraciones.
- **Blindaje de Identidad v2:** El `context.md` ahora incluye un algoritmo de detección de 4 niveles con "Parada por Ambigüedad" mandatoria.

### 🛡️ Etapa 04 & 05: Hardening Sistémico y Prevención de Amnesia IA
#### Añadido
- **Ley Anti-Poda (P0):** Prohibición explícita a la IA de resumir, agrupar o podar información en las actualizaciones documentales. Todas las iteraciones deben ser obligatoriamente aditivas.
- **Ley Anti-Amnesia de Actores:** Protocolo obligatorio de validación de completitud para garantizar que el 100% de los actores de la Etapa 03 sean representados en los diagramas de flujos.
- **Mandato de Mapeo Negativo Obligatorio:** Obligación de mapear proactivamente los *Unhappy Paths* y *Edge Cases* en diagramas Mermaid sin esperar solicitud del humano.
- **Mandato de Alta Resolución (Deep Mapping):** Directiva estricta para evitar "Sitemaps Perezosos", obligando a la IA a mapear todas las sub-vistas y flujos de error, subdividiendo diagramas si es necesario.
- **Protocolos de UX Writing de Clase Mundial:** Incorporación de los 4 Pilares (Purposeful, Concise, Conversational, Clear) y reglas estrictas de Accesibilidad Cognitiva para lectores de pantalla.
- **Handoff Multilingüe (i18n):** Creación obligatoria de diccionarios de localización JSON para agilizar el puente técnico entre UXW y Frontend.

### 💎 Arsenal de Élite y Estructura Intocable (v2.26.0 - Hardenización)
#### Añadido
- **Toolbox de Alta Densidad (20 Skills):** Inyección masiva de 20 herramientas tácticas hardenizadas (desde *Stakeholder Narrative* hasta *Feedback Facilitation*). Cada herramienta incluye protocolos de ROI, NEVER Lists y visión senior.
- **Cláusula de Mapa Intocable (README Integrity):** Mandato sistémico que prohíbe el resumen o poda de la estructura del repositorio. El mapa ahora es exhaustivo y transparente para garantizar la navegabilidad.
- **Hardenización de Etapa 01 (Problem Framing):** Actualización de la metodología de visión inicial a estándar de "Alta Densidad", eliminando generalidades y enfocándose en OKRs y Estrategia de Posicionamiento.
- **Ampliación del Muro de Colaboradores:** Incorporación de Analia Lucero, Víctor Cámara, Rodrigo Arija y Hernán Novillo en reconocimiento a su aporte multidisciplinar al ecosistema.

#### Eliminado
- **Diagramas de Figma Obsoletos:** Eliminación de enlaces a diagramas conceptuales antiguos que no reflejaban el estado actual y hardened del framework.

---
- **Auditoría Semántica Transversal:** Bucle de validación (Feedback Loop) entre el microcopy generado en la Etapa 05 y el Vocabulario maestro de la Etapa 04 para evitar fracturas ontológicas.

#### Mejorado
- **Sincronización Atómica:** El motor de sincronización de versiones ahora es consciente del historial y protege el `CHANGELOG.md` automáticamente.
- **Higiene de Sesión:** Refuerzo de los protocolos de reintentos para asegurar que ningún hallazgo se pierda por errores de contexto.

## [2.25.27] - 2026-05-13

### ✨ Hardening & Mantenimiento Core (Hito de Integridad)
- **Protocolo de Mantenimiento Maestro (.helpers):** Creación de un sistema de orquestación interna para el framework, centralizado en la carpeta oculta `.helpers/` (protegida por `.gitignore`).
- **MAINTENANCE_SKILL.md:** Nuevo protocolo de mantenimiento que obliga a la sincronización de versiones, auditoría de enlaces físicos y meta-validación de herramientas.
- **Scripts de Automatización (.cjs):** Implementación de `sync_versions.cjs`, `audit_links.cjs` y `fix_links.cjs` para garantizar que el framework nunca tenga "cables sueltos".

#### Mejorado
- **Integridad Sistémica:** Reparación masiva de 18 enlaces metodológicos rotos resultantes de la refactorización a 3 capas (`core`, `methodology`, `toolbox`).
- **Ley de Estabilidad:** Nueva directiva de seguridad que prioriza la compatibilidad multiplataforma sobre la reducción estética del código en el instalador.
- **Blindaje del Changelog:** Refinamiento de las herramientas de sincronización para proteger el historial de versiones contra sobreescrituras accidentales.
- **Auditoría IA:** Los guardrails de "Core Immunity" ahora incluyen formateo de código para evitar falsos positivos en los diagnósticos de integridad.

## [2.25.26] - 2026-05-12

### Hardening de Consistencia Retroactiva (Etapa 04)
- **Añadido:** **Mandato de Sincronización Retroactiva (P0)** en el Momento 04. Ahora el agente está obligado a auditar proactivamente el Sitemap (M1), User Flows (M2) y Taxonomía (M3) tras definir el Glosario oficial, eliminando la deuda técnica terminológica.
- **Creado:** `momento_4_vocabulary.md` como skill independiente para forzar el "Sync Report" y la auditoría de nomenclatura.
- **Mejorado:** Checklist de calidad de la Etapa 04 con el punto de control de "Auditoría de Consistencia" obligatorio antes del cierre.
- **Recalibración:** Las Etapas **05 (UX)** y **06 (UI)** se marcan nuevamente como **WIP** para garantizar un proceso de hardening riguroso antes de su estabilización final.

## [2.25.25] - 2026-05-11

### Hito de Madurez de IA
- **Blindado (Hotfix):** Introducción del **Mandato de Alta Resolución**, la **Prohibición de Poda de Datos (Anti-Reductive Rule)** y el **Mandato de Omnipresencia de Actores** en flujos de usuario.
- **Mejorado:** Eficiencia sistémica del framework elevada al **88.45%** con 4 de las 7 etapas en estado de madurez total.
- **Sincronizado:** Refactorización de los entregables de la Etapa 04 para asegurar consistencia entre el Sitemap, los User Flows y el Inventario de Contenido/Taxonomía.
- **Añadido:** **Momento 04 (Vocabulary Foundations & Object States)** como estándar de cierre de IA.
- **Evolucionado:** Las Etapas **05 (UX)** y **06 (UI)** dejan de ser WIP para convertirse en **Operacionales**.
- **Añadido:** **VOICE.md (Agent-First Content Design)** como entregable mandatorio de la Etapa 05 para blindar el Tono, Voz y Microcopy del producto.
- **Añadido:** **DESIGN.md (Agent-First Design System)** como entregable mandatorio de la Etapa 06 para facilitar la implementación automatizada por agentes de IA.
- **Añadido:** **Inmunidad del Núcleo (Core Self-Protection)** — Nueva regla mandatoria en los Guardrails que prohíbe la modificación del framework desde proyectos externos, forzando el aislamiento del desarrollo.
- **Añadido:** **Mandato de Artefactos Físicos (Anti-Chat Only)** — Regla de proactividad que obliga al agente a crear siempre archivos `.md` en lugar de solo mostrar el contenido en el chat.
- **Añadido:** Protocolo de cierre de IA con validación de "NUEVOS" módulos (Certificación y Evaluación) como estándar para futuros proyectos.

## [2.25.14] - 2026-05-02
 
### Soberanía de Memoria e Identidad Blindada (Hito de Estabilidad)
- **Actualizado:** Motor de memoria Engram migrado a la versión estable **v1.15.1** en el script de instalación y protocolos internos.
- **Añadido:** **Project Locking (Identidad Blindada)** — Implementación obligatoria del archivo `.engram/config.json` para forzar un nombre de proyecto único, eliminando definitivamente la fragmentación de datos (Project Drift).
- **Mejorado:** El **Boot Context (context.md)** ahora prioriza la identidad blindada (P0) y automatiza la creación de la configuración y el `.gitignore` en proyectos nuevos.
- **Transparencia:** Nuevo protocolo de comunicación que explica al usuario el propósito de la carpeta `.engram/` (Cédula de Identidad) y los cambios en el control de versiones.
- **Higiene Operativa:** Optimización de la arquitectura de memoria para permitir la consolidación de proyectos fragmentados, eliminando el ruido contextual y garantizando una base de datos de conocimiento limpia y coherente.
- **Documentación:** El `README.md` ahora incluye la tabla completa de las 12 herramientas MCP y una nueva sección de comandos CLI para gestión avanzada de memoria.


## [2.25.13] - 2026-05-01
 
### Blindaje Metodológico y Hardening (Hito de Fidelidad)
- **Añadido:** **Ley de Interpretación de Templates** — Regla maestra que prohíbe a la IA usar datos hipotéticos, forzando la co-construcción original basada en el proyecto activo.
- **Hardening:** Blindaje preventivo de las 18 Skills de la **Toolbox (Tech Guardrails)** y de las 3 etapas metodológicas activas (01, 02, 03) mediante etiquetado de seguridad `[EJEMPLO DE ESTRUCTURA]`.
- **Refactor de Product Logic:** El Momento 1 de la Etapa 03 evoluciona a **"Product Logic Orchestration"**, integrando la **Matriz de Orquestación de Backlog** para priorización inteligente.
- **Añadido:** Estándar **UX-DNA (Experience Anatomy)** — Nuevo protocolo de handoff funcional que conecta la lógica de negocio con la arquitectura de información.
- **Mejorado:** Inclusión obligatoria de la **Línea de Visibilidad** en el Service Blueprint para separar Frontstage de Backstage con rigor técnico.
- **Sincronizado:** Versión global v2.25.27 unificada en `README.md`, `ARQUITECTURA_CORE.md`, `CHANGELOG.md` y todos los archivos `SKILL.md` maestros.
- **Documentación:** Reestructuración profunda del `README.md` restaurando la filosofía de madurez del diseñador y el manifiesto de la experiencia como principio fundacional.
- **Añadido:** Comando `baraldi-align` — Herramienta de alineación sistémica para proyectos de usuario que audita y sincroniza carpetas, taxonomía y versiones según los últimos estándares.

## [2.25.27] - 2026-04-29
 
### Operacionalización de la Etapa 03 (Product Logic)
- **Añadido:** Estructura completa de la **Etapa 03** (Product Logic) con 3 Momentos operativos: Blueprint, Entidades/Reglas y Flujos/Métricas.
- **Integrado:** Migración de la skill de **Good Services** a la carpeta `skills/methodology/02_system_analysis/skills/engines/good_services_engine/` para garantizar la autonomía del framework.
- **Sincronizado:** Backlog estratégico actualizado marcando la Etapa 03 como operacional.

## [2.25.11] - 2026-04-22

### Pluralización de Insights y Captura de Intuición Humana
- **Mejorado:** El Momento 2 de la Etapa 01 (IA Auxiliar en Vivo) ahora solicita explícitamente **insights sutiles o intuitivos** al humano antes de cerrar la recolección de datos.
- **Mejorado:** La clave de memoria sistémica `pf-insight-principal` ha sido evolucionada para persistir una **pluralidad de hallazgos**, integrando tanto patrones de alta tracción (IA) como hallazgos estratégicos (Humano).
- **Actualizado:** Sincronización global de metadatos y versiones en `DIAGRAMA_FLUJO_E1_E2.md` y archivos de skills.

## [2.25.27] - 2026-04-20

### Consolidación Sistémica y Purga de Pencil
- **Eliminado:** Purgada toda referencia a la integración experimental con **Pencil MCP** tras validación de resultados insuficientes. El framework vuelve a su núcleo ágil de Markdown y HTML/CSS puro.
- **Sincronizado:** Versión global de infraestructura a v2.25.27 en **todas** las sub-skills de la Toolbox y metodologías (01 y 02). Unificación total de metadatos.
- **Eliminado:** Purgada por completo la carpeta `chat/` y el soporte para el **Track Legacy (copiar/pegar)**. El framework es ahora un ecosistema puramente agéntico.

---

## [2.25.9] - 2026-04-19

### Dualidad de Síntesis UXR (Dashboard vs Informe Profundo)
- **Añadido:** **Output Dimensions Checkpoint** — El framework ahora obliga a definir Naturaleza, Formato, Audiencia y Contexto Físico de uso antes de generar entregables de datos.
- **Añadido:** **Protocolo de Brief de Filtrado** — Obligación de proponer y validar con el humano qué datos se omiten en un Dashboard por economía visual.
- **Añadido:** **Ley de Miller para Dashboards** — Límite estricto de 5-7 módulos visuales clave para prevenir la obesidad cognitiva en dashboards.
- **Añadido:** **Soporte BI Proactivo** — Si se solicita un dashboard en formato de exportación, la IA ahora interroga sobre el schema/estructura requerida por el software destino (PowerBI/Tableau).
- **Mejorado:** La "Max-Juice Doctrine" de exhaustividad ahora se reserva y potencia exclusivamente para el modo **Informe Profundo**.

---

## [2.25.8] - 2026-04-19

### Estabilización de Infraestructura (Engram v2.25.27)
- **Actualizado:** Motor de memoria Engram migrado a la versión estable global `v2.25.27`.
- **Añadido:** Capacidad de **Save Nudges** para prevenir pérdida de contexto por inactividad.
- **Añadido:** Capacidad de **Session Activity Score** para auditar el esfuerzo de memoria.
- **Añadido:** Guía de Mantenimiento y Actualización del Motor en el `PROTOCOLO_MEMORIA.md`.
- **Añadido:** Aislamiento de Contexto (Workspace Awareness) en las Reglas de Oro del framework para evitar contaminación entre proyectos.
- **Mejorado:** `scripts/install.js` ahora descarga por defecto la versión v2.25.27 estable para nuevos usuarios.

---

## [2.25.7] - 2026-04-17

### Dashboard Header Mandatorio
- **Añadido:** Inyectado el requerimiento del Dashboard Header Mandatorio en el `UI Quality Checklist` de informes HTML, exigiendo metadatos clave (proyecto, audiencia, recolección, tamaño segmentado) previo a visualizar datos.

---

## [2.25.6] - 2026-04-17

### Audience Profiling Checkpoint
- **Añadido:** Nuevo checkpoint en Momento 3 para definir la audiencia del informe (equipo técnico, ejecutivo o público general) antes de construir la salida. Este checkpoint moldea la densidad, tono y estructura del reporte.

---

## [2.25.5] - 2026-04-17

### UI Standards v2.0 & Quality Control
- **Añadido:** `baraldi_report_standard.css` v2.0 con escala tipográfica endurecida (mínimo 13px) y paleta de 10 colores para Chart.js.
- **Añadido:** **UI Quality Checklist** obligatorio para informes HTML en el Momento 2.
- **Mejorado:** Reglas de contraste y legibilidad garantizadas por diseño en los templates.

---

## [2.25.4] - 2026-04-17

### Data Exhaustiveness & Principle of Amplification
- **Añadido:** **Principio de Amplificación** — Prohibición absoluta de reducir contenido en iteraciones. El framework solo puede sumar o enriquecer.
- **Añadido:** **Data Exhaustiveness Mandate** — Obligación de analizar el 100% de los datos recolectados. Prohibida la síntesis que descarte preguntas de encuestas.
- **Añadido:** **Output Format Checkpoint** — El framework ahora pregunta el formato de salida (HTML, BI, PPT, PDF) antes de generar informes.

---

## [2.25.3] - 2026-04-17

### Transparencia Operativa (Por qué / Cómo / Para qué)
- **Añadido:** Protocolo de comunicación obligatoria antes de cualquier acción estructural (crear carpetas, archivos o proponer metodologías).
- **Añadido:** Integración del Protocolo en el Boot Context y en el Checklist de Core Guardrails (v2.25.27).

---

## [2.25.2] - 2026-04-17

### Refinamiento de Taxonomía & IA Folder
- **Añadido:** Carpeta `IA/` dentro de `docs-fwbaraldi/` para centralizar prompts de Figma, instrucciones de sistema y resúmenes de contexto para otras IAs.
- **Añadido:** Taxonomía de carpetas UXW (UX Writing) y UI (Diseño Visual) dentro de la estructura Zero-Leakage.

---

## [2.25.1] - 2026-04-17

### Aprendizajes de Animal Groom — Research Proactivity & Folder Taxonomy

> Learnings extraídos del proyecto Animal Groom (UXR con Google Forms) incorporados al framework.

#### Problema Resuelto (1) — Pasividad en el Research Planning
- **Bug metodológico:** El Momento Feedback de la Etapa 01 esperaba que el humano llegara con la metodología de investigación ya definida. El framework actuaba como validador, no como co-creador del plan.

#### Problema Resuelto (2) — Contaminación de carpetas del proyecto
- **Bug estructural:** Sin una taxonomía de subcarpetas, los archivos de research, diseño y contenido se mezclaban en la raíz de `docs-fwbaraldi/` o peor, en la raíz del proyecto entregable.

#### Añadido
- **⚡ Research Planning Checkpoint (5 pasos):** Nuevo protocolo obligatorio en el Momento Feedback de la Etapa 01. El framework ahora diagnostica proactivamente si existe un plan de research, qué datos previos hay, recomienda metodologías según el tipo de problema, se ofrece a diseñar el cuestionario completo y sugiere el canal de distribución. La iniciativa es del framework, no del humano.
- **📂 Taxonomía de subcarpetas `docs-fwbaraldi/`:** Nueva estructura obligatoria de organización con carpetas por naturaleza del contenido: `01-07_[Etapa]/` para artefactos metodológicos, `UXR/` para research (con subcarpeta `informe/` para landings HTML), `UX/` para diseño de experiencia, `UXW/` para UX Writing y contenidos estratégicos, `UI/` para especificaciones visuales.
- **Regla de Oro actualizada:** "Si un archivo no va a producción, va a `docs-fwbaraldi/`."

---

## [2.25.0] - 2026-04-17

### Protocolo de Detección de Proyecto Activo (Project Awareness)

#### Problema Resuelto
- **Bug crítico:** Al iniciar una nueva sesión en un proyecto diferente, la IA no detectaba el cambio de contexto y operaba sin memoria del proyecto activo, o mezclaba contexto de proyectos anteriores.

#### Añadido
- **🔍 Paso -3 (Project Detection):** Nuevo paso obligatorio en el Boot Context que se ejecuta en silencio ANTES de cualquier saludo. Implementa un algoritmo de detección de 5 niveles de prioridad: Señal Explícita → Workspace Activo → Memoria Reciente → Historial de Conversaciones → Pregunta explícita.
- **📊 Panel de Reingreso:** Nueva plantilla de primera respuesta obligatoria cuando se detecta un proyecto existente. Muestra en un solo mensaje: Estado actual, Artefactos existentes, Última acción realizada, Pendientes y Recomendaciones proactivas para la sesión.
- **Dos Escenarios de Bienvenida:** El protocolo de primera respuesta ahora bifurca en Escenario A (Reingreso con Panel) y Escenario B (Proyecto nuevo).
- **Optimización de llamadas a Engram:** El Paso 0 de Memoria evita ahora llamadas redundantes a `mem_context` si el Paso -3 ya las ejecutó.
- **Detección de Carpeta de Trabajo:** El Paso -1 recupera la carpeta de trabajo de la memoria si el proyecto ya es conocido, eliminando preguntas innecesarias en reingresos.

---

## [2.24.2] - 2026-04-13

### Firma Visual Unificada & Blindaje de Higiene

#### Añadido
- **🎨 Sistema de Diseño para Reports:** Creación de `references/templates/baraldi_report_standard.css`. Mandato de uso obligatorio para mantener la firma visual Modernist Tech / Dark Mode en todos los informes.
- **🛡️ Endurecimiento Zero-Leakage:** Prohibición estricta de generar archivos o carpetas (ej. `scratch`) en la raíz del proyecto del usuario.
- **📂 Aislamiento de Assets:** Cualquier recurso auxiliar para landings debe vivir dentro de la subcarpeta del artefacto en `docs-fwbaraldi/`.

---

## [2.24.1] - 2026-04-13

### Rigor Analítico & Proactividad (Anti-Lazy Synthesis)

#### Añadido
- **🔬 Regla de "Grano Fino":** Bloqueo explícito de la síntesis vaga. Se obliga a la IA a proveer datos exactos (%, N, citas) vinculados a la Matriz de Evidencia.
- **📊 Proactividad de Soporte:** Nueva directiva que fuerza al agente a proponer y generar Landings/Dashboards HTML para el reporte de datos densos (N > 10) en lugar de simples archivos Markdown.
- **🛡️ Aislamiento de Memoria:** Prohibición del uso de IDs genéricos (`baraldi-framework`) para memorias de proyecto; el framework ahora exige IDs específicos por producto.

---

## [2.24.0] - 2026-04-12

### UXR Synthesis & Orchestrator Meta-Skill

#### Añadido
- **🧠 UXR Synthesis Expert:** Nuevo guardián enfocado en el análisis sistemático de datos (Thematic Analysis, Affinity Mapping, Opportunity Sizing).
- **🤖 Orchestrator Meta-Skill:** Inyección de protocolos `npx skills` directamente en el `00_boot/context.md` para enseñar a la IA a buscar, auditar, instalar y verificar habilidades externas (Skill-Judge) de manera autónoma pero segura.
- **🌟 North Star & Manifesto:** Actualización del README con los principios fundacionales de Simbiosis Cognitiva e Intencionalidad Humana.

---

## [2.23.0] - 2026-04-12

### Expansión de Investigación y Métricas de Producto

#### Añadido
- **🕵️ UXR Discovery Expert:** Fusión de técnicas cualitativas y JTBD para blindar el Problem Framing contra sesgos.
- **🕵️ Competitor Intelligence:** Nuevo guardián táctico enfocado en inteligencia de mercado, brechas de contenido y SEO.
- **📈 Product Metrics Expert:** Integración de estrategia (Frameworks North Star, HEART) y código de visualización visual con React/Recharts. 

#### Removido / Excluido
- 🚫 Se ha excluido explícitamente el guardián de *PromQL/Grafana* (`metrics-analysis`) para mantener la "pureza cognitiva" del framework centrada en Producto y no en DevOps.

---

## [2.22.0] - 2026-04-12

### Blindaje de Transparencia y Seguridad

#### Añadido
- **🛡️ SECURITY.md:** Creación del documento oficial de transparencia, privacidad y políticas de comunicación externa.
- **🔒 Privacy First Boot:** Actualización del protocolo de inicio con garantías explícitas de "Solo Lectura" en la verificación de versión.
- **📄 Compromiso Ético:** Formalización de la arquitectura Zero-Data-Collection y local-first (Engram).

---

## [2.21.0] - 2026-04-12

### Sistema de Notificaciones (Boot Alert)

#### Añadido
- **🔔 Notificador de Actualizaciones:** Implementación del "Paso -2" en el protocolo de Boot. La IA ahora verifica silenciosamente la versión local contra el repositorio oficial de GitHub.
- **🛡️ Integridad Metodológica:** El sistema alerta proactivamente si existe una versión más reciente, facilitando el comando de actualización manual (`git pull`).

---

## [2.20.0] - 2026-04-12

### Accesibilidad Pro (WCAG 2.2 Expert)

#### Añadido
- **♿ Accessibility Expert:** Fusión maestra de guías universales WCAG 2.2 y patrones de implementación avanzados para React/TypeScript.
- **🧱 Componentes Blindados:** Inclusión de patrones para botones accesibles, Focus Traps y lógica de anuncios de live-regions.
- **🛡️ Guardrails WCAG 2.2:** Implementación de reglas críticas como Target Size (2.5.8), Focus not obscured (2.4.11) y Redundant Entry (3.3.7).

---

## [2.19.1] - 2026-04-12

### Pulido Final de Infraestructura (Toolkit Parity)

#### Actualizado
- **📑 Documentación Técnica:** Sincronización final de `ARQUITECTURA_CORE.md` y `DOCUMENTACION_IA.md` para reflejar la inclusión de la Trilogía de Avanzada (UXR, Producto, IxD).
- **🛠️ Refuerzo de Toolbox:** Asegurada la consistencia de rutas y orquestadores para los 8 guardianes técnicos actuales.

---

## [2.19.0] - 2026-04-12

### Trilogía de Expertos de Avanzada (UXR, Producto, IxD)

#### Añadido
- **🔬 UXR Scientific Testing:** Guardrail para el diseño de experimentos con métricas cuantitativas (SUS, Time-on-task, Success Rate).
- **🚀 Product Service Blueprint:** Capa de pensamiento sistémico que conecta la UI con la infraestructura técnica (Frontstage vs Backstage).
- **⚡ Interaction & Multimodal Feedback:** Estándares para el comportamiento físico de la interfaz (Háptica, Audio, Timings de animación).
- **📂 Toolbox Expansion:** Integración de los 3 nuevos expertos en la orquestación global.

---

## [2.18.1] - 2026-04-12

### Sincronización de Documentación (Technical Parity)

#### Actualizado
- **📑 Guías de Arquitectura:** Sincronización total de `ARQUITECTURA_CORE.md` y `DOCUMENTACION_IA.md` con la estructura de skills v2.25.27.
- **🗺️ Mapa de Repositorio:** Actualización de rutas y jerarquías para reflejar la realidad del sistema agéntico.

---

## [2.18.0] - 2026-04-12

### Calidad de Contenido (UX Writing Standards)

#### Añadido
- **✍️ UX Writing & Content Design Standards:** Integración de un guardrail experto para la redacción de interfaces. Destilado de mejores prácticas de la industria y adaptado a la identidad "Baraldi".
- **📝 Guía de Micro-copy:** Reglas específicas para botones, mensajes de error, placeholders y empty states.
- **🛡️ Filtro de Pureza Lingüística:** Prohibición de tecnicismos innecesarios y abreviaturas latinas para mejorar la accesibilidad y claridad.

---

## [2.17.0] - 2026-04-12

### Calidad Web y Visibilidad (Performance & SEO)

#### Añadido
- **⚡ Core Web Vitals Expert:** Integración de guardrail especializado para optimizar LCP, INP y CLS. Incluye fragmentos de código para debugging proactivo.
- **🔍 SEO Audit Expert:** Integración de metodología de auditoría senior.

---

## [2.16.0] - 2026-04-12

### Optimización de Herramientas Legadas (WordPress Expert)

#### Añadido
- **🐘 WordPress Performance Expert:** Integración de un Índice Experto en la Toolbox. Permite a la IA actuar como un Senior WordPress Developer aplicando reglas críticas de performance y seguridad.
- **🧠 On-Demand Knowledge Protocol:** Implementación de la carga de conocimiento pesado bajo demanda. La IA solo lee el manual completo (131KB) cuando detecta una tarea de WordPress, optimizando el uso de tokens en otros proyectos.

---

## [2.15.0] - 2026-04-11

### Protocolo de Ubicación Sistémica (Human-First UI)

#### Añadido
- **👋 Momento 0 (Apertura):** Implementación de una fase de anuncio obligatoria al inicio de cada etapa para orientar al usuario sobre los objetivos y entregables.
- **📄 Intake de Proyecto:** Nueva interfaz de recolección de datos en la Etapa 01 para facilitar el inicio de proyectos.
- **🗺️ Cierre Visual:** Protocolo de finalización que muestra un "Mapa de Progreso" para mantener la ubicación del usuario en el sistema.
- **🤝 Identidad de "La Dupla":** Definición de reglas de comunicación humanizada, asertiva y honesta en los Core Guardrails.
- **🌟 North Star Manifest:** Actualización total del manifiesto del framework hacia una visión de Simbiosis Cognitiva y aprendizaje humano.
- **🤖 Boot Update:** Inyección global de las reglas de anuncio y cierre en `00_boot/context.md`.

---

## [2.14.0] - 2026-04-11

### Evolución Semántica: De "Prompts" a "Skills"

#### Cambiado
- **📂 Estructura de Etapas:** Renombrando el directorio `prompts/` a `skills/` en todas las etapas metodológicas (01 y 02). 
- **🧠 Identidad de Orquestación:** Este cambio refleja que cada instrucción operativa no es solo un "pedido" a la IA, sino una **Habilidad** (Competencia) que el framework orquesta.
- **🔗 Referencias Internas:** Actualización de todos los archivos `SKILL.md` de cada etapa para apuntar a las nuevas rutas.

---

## [2.13.0] - 2026-04-11

### Eficiencia y Economía Cognitiva (Skill Judge)

#### Añadido
- **🛡️ La Aduana (Skill Evaluation):** Nuevo guardrail central (`skills/core/00_skill_evaluation`) que previene la "Obesidad de Contexto". Obliga al sistema a evaluar el Delta de Conocimiento, exigir listas NEVER (Anti-patrones) y prohibir la creación de habilidades que contengan tutoriales o información básica redundante que el LLM ya conoce.

---

## [2.12.0] - 2026-04-11

### Entrenamiento Operativo Externo (Skills.sh)

#### Añadido
- **🌐 Integración Skills.sh (Vercel Labs):** Inclusión de [Skills.sh](https://skills.sh/) como fuente oficial de habilidades procedimentales ("Saber Hacer").
- **🤖 Boot Layer Update:** Refinamiento de la regla de orquestación para distinguir entre conocimiento (Context7) y ejecución (Skills.sh).
- **🧰 Toolbox Refresh:** Actualización del Hub de Conocimiento para reflejar el modelo de "Manual + Entrenamiento".

---

## [2.11.0] - 2026-04-11

### Orquestación de Contexto Externo (Context7)

#### Añadido
- **🌐 Integración Context7:** Formalización de [Context7.com](https://context7.com/) como fuente oficial de contexto externo.
- **🤖 Boot Layer Update:** Actualización de `00_boot/context.md` con una directriz proactiva y humanizada para que la IA recomiende Context7 cuando falten habilidades técnicas específicas.
- **🧰 Toolbox Refresh:** Actualización de la `toolbox` para incluir el concepto de "Hub de Conocimiento" escalable.

---

## [2.10.0] - 2026-04-11

### Expansión de Plataformas (Desktop & Mobile)

#### Añadido
- **🛡️ Multi-platform Standards:** Integración de estándares expertos para el diseño y desarrollo de apps de escritorio y móviles seguras y nativas.

---

## [2.9.0] - 2026-04-11

### Blindaje Técnico (Tech Guardrails)

#### Añadido
- **🛡️ Technical Guardrails Group:** Estándares expertos para prevenir obsolescencia (Next.js, Tailwind, Jira Strategic Tasks).

---

## [2.8.0] - 2026-04-11

### Arquitectura de Diseño Sistémico
- **🧬 Core Design System Strategy:** Implementado protocolo de tokens universales.
  - Permite la captura y mapeo de tokens de diseño dinámicos para cualquier identidad de marca.
  - Integra la filosofía de diseño Modernista (asimetría, rigor geométrico y tipografía Bold Condensed).
  - Define reglas de composición para que la IA genere interfaces con un gusto estético refinado y técnico.

---

## [2.7.0] - 2026-04-11

### Higiene Operativa (Simbiosis Técnica)

#### Añadido
- **🌱 Framework Operational Hygiene:** Creada nueva skill maestra en `skills/core/00_operational_hygiene/` para dictar cómo el director humano y el orquestador IA mantienen limpio el proyecto:
  - **Branches Semánticos para Diseño:** `discovery/`, `logic/`, `ux/`, `ui/`.
  - **Commits Semánticos:** Tipos estandarizados `feat()`, `review()`, `docs()`, `chore()`.
  - **Deep Review Protocol:** Auditoría de trazabilidad y edge-cases forzada antes de avanzar etapas.

---

## [2.6.1] - 2026-04-11

### Arquitectura de 3 Capas (Core, Methodology, Toolbox)

#### Cambiado
- **Refactor de Estructura de Skills:** Reubicación de todas las habilidades en subdirectorios categorizados por propósito (`skills/core/`, `skills/methodology/`, `skills/toolbox/`). Esto previene el desorden entre etapas lineales y herramientas transversales.
- **Sincronización de Rutas:** Actualizadas todas las referencias internas en el `00_boot/context.md` para apuntar a las nuevas ubicaciones.

---

## [2.6.0] - 2026-04-11

### Visión Estratégica y Disciplina Operativa (Simbiosis Cognitiva)

#### Añadido
- **🌟 North Star y Visión de Ecosistema:** Se formalizó en el `README.md` y `ARQUITECTURA_CORE.md` la visión del Framework Baraldi como un **Ecosistema Simbiótico**, definiendo el "Contrato de Poderes" entre el Humano (Director) y la IA (Orquestador).
- **🛡️ Capa 00 (Core Guardrails):** Creada la nueva skill **Guardrails Core:** [SKILL.md](skills/core/00_core_guardrails/SKILL.md) actuando como "Guardián de la Metodología". Aisla reglas críticas de disciplina (Docs-Alignment, Naming Semántico y Zero-Copy).
- **📝 Gestión de Backlog Continuo:** Añadida regla de *Scope Creep Management* en los Core Guardrails. Protege la etapa actual capturando proactivamente ideas fuera de alcance en un `00_Backlog_Estrategico.md` categorizado (UX/UI, Deuda Técnica, Negocio). El Agente ahora escanea este backlog al inicializar un proyecto.

#### Cambiado
- **Refactorización de Identidad (`00_boot/context.md`):** Se delegaron las reglas de nomenclatura y aislamiento de output a la nueva capa de *Guardrails*, dejando el Boot Context más limpio y enfocado exclusivamente en identidad, memoria y orquestación.

---

## [2.5.2] - 2026-04-09

### Arquitectura Mayor — "Cero-Copia" y Nomenclatura Semántica

#### Añadido
- **`ARQUITECTURA_CORE.md`:** Nuevo documento Maestro de arquitectura. Describe conceptualmente y mediante diagramas Mermaid el funcionamiento del framework, su valor vs GPTs transaccionales y el modelo tripartito global (Workspace + Skill + Engram).
- **Directiva de Nomenclatura Semántica:** Creada regla estricta en el `00_boot/context.md` que prohíbe que el framework nombre los entregables con identificadores del motor (ej. `01_pf_momento_1_vision.md`). Fuerza el uso de nombres semánticos, comprensibles para el humano (ej: `01_Vision_Estrategica.md`).
- **Aislamiento de Output Documental:** Todos los artefactos de diseño generados se guardarán ahora de forma automática y unificada en la subcarpeta `docs-fwbaraldi/` del proyecto activo, previniendo el ensuciamiento de la raíz.
- **Protocolo de Diálogo Estructurado:** Instrucción forzada en `context.md` para separar responsabilidades de UI: El Planificador IDE lista los bloqueos técnicos, pero *toda la comunicación conversacional* la IA la debe dirigir desde el Chat, sin ruidos.

#### Cambiado
- **Refactorización "Cero-Copia" (Zero-Copy):** Reestructuración masiva. A partir de la v2.25.27, el framework ya no intenta generar carpetas como `memory/` o `00_boot/` en el proyecto del usuario. Opera exclusivamente desde su núcleo central global, dejando el proyecto local 100% puro y enfocado sólo a código/artefactos. 
- **Desacople en Skills 01 y 02:** Se purgaron las referencias residuales a la base de conocimiento local (`memory/baraldi_knowledge_base.md`) incrustadas en las skills `01_problem_framing` y `02_system_analysis`. Todo el sistema apunta ahora a **Engram MCP** por mandato explícito.

---

## [2.5.1] - 2026-04-08

### Añadido
- **Paso -1 obligatorio en Boot:** El agente ahora detiene todo al inicio y pregunta la carpeta de trabajo antes de ejecutar cualquier tarea. Ejemplo: `"¿Cuál es la ruta raíz donde voy a crear los artefactos?"`. Previene que el agente use el directorio `scratch/` interno del framework.
- **Campo `Carpeta de trabajo` en el bloque de Contexto del Proyecto Activo:** Primer campo del template, marcado como OBLIGATORIO.
- **Regla explícita anti-scratch:** Agregada al listado "Qué NO hacés — nunca" la prohibición de usar `scratch/` o cualquier carpeta interna del framework para artefactos de proyecto.

### Cambiado
- **`00_boot/context.md`:** Actualizado a v2.25.27. Protocolo de cierre de sesión migrado a `mem_save` / `mem_session_summary`. Paso 0 de memoria actualizado para usar `mem_context` + `mem_search` de Engram MCP.

### Contexto
- Problema detectado en prueba real: al abrir el proyecto `C:\xampp\htdocs\prueba-fw`, el agente creó los artefactos en `C:\Users\leoba\.gemini\antigravity\scratch\la-cania-mantenimiento` porque el usuario no especificó carpeta y el agente no la preguntó. Esta versión lo corrige con bloqueo preventivo.

---

## [2.5.0] - 2026-04-08

### Migración Mayor — Sistema de Memoria

#### Cambiado
- **Sistema de memoria migrado de Markdown manual a Engram MCP.** El servidor `engram.exe mcp` (configurado en `mcp_config.json`) es ahora la fuente de verdad del framework. El archivo `memory/baraldi_knowledge_base.md` pasa a ser LEGADO (solo lectura histórica).
- **`memory/PROTOCOLO_MEMORIA.md`:** Actualizado a v2.25.27. Reemplaza todas las instrucciones de lectura/escritura de archivos Markdown por llamadas a las herramientas MCP: `mem_save`, `mem_search`, `mem_context`, `mem_session_summary`. Define el formato obligatorio de `topic_key` para evitar duplicados.
- **`memory/baraldi_knowledge_base.md`:** Marcado como LEGADO. El eje estratégico `fw-decision-memoria-opcion-b` fue reemplazado por `fw-decision-memoria-engram` (Revisión 2).

#### Contexto
- Validación realizada el 2026-04-08: conexión MCP con Engram operativa. Se probaron exitosamente `mem_context`, `mem_save` y `mem_search` desde múltiples ventanas/proyectos.
- Primer hallazgo migrado manualmente: `La Cañía — Cierre Etapa 01 Problem Framing` (fue guardado en el markdown por el agente de la otra ventana antes de la migración).
- **Proyecto Engram:** `baraldi-framework` | **Servidor:** `C:\Users\leoba\go\bin\engram.exe`

---

## [2.4.1] - 2026-04-07

### Decisión Arquitectónica
- **Deprecación del Track Chat:** La carpeta `chat/` queda congelada en v2.25.27 y no recibirá actualizaciones. El framework tiene un único track activo: el **Track Agéntico** (`skills/` + `memory/` + `templates/`).
- **Eliminación de la Regla de Sincronización Core↔Chat:** La obligatoriedad de replicar cambios del Core en `chat/` fue eliminada. Eliminada de `DOCUMENTACION_IA.md`.
- **Decisión registrada en la memoria sistémica** bajo el Eje Estratégico `fw-decision-deprecar-track-chat`.

### Añadido
- **`chat/DEPRECATED.md`:** Aviso formal de deprecación con contexto, razones y camino de migración al track Agéntico.

### Cambiado
- **`DOCUMENTACION_IA.md`:** La "Regla de Sincronización" fue reemplazada por la sección "Arquitectura de Tracks" que documenta los dos tracks y su estado actual. Actualizado a v2.25.27.

## [2.4.0] - 2026-04-07

### Añadido
- **Capa de Memoria Sistémica (Lite):** Primer sistema de memoria persistente del framework, basado en archivos Markdown sin dependencias externas. Inspirado en la arquitectura de `engram` (Gentleman-Programming) adaptada a la terminología y metodología Baraldi.
- **`memory/PROTOCOLO_MEMORIA.md`:** Instrucciones completas para el Agente sobre cuándo y cómo cargar, guardar y buscar en la memoria. Define los conceptos de **Hallazgo Sistémico** y **Eje Estratégico**.
- **`memory/baraldi_knowledge_base.md`:** Base de conocimiento activa del framework. Archivo append-only organizado por proyectos y ejes estratégicos. Pre-cargado con las primeras decisiones de arquitectura del framework.
- **`templates/hallazgo_sistemico.md`:** Template estructurado para registrar hallazgos, con tipos definidos (decisión, validación, riesgo, patrón, preferencia, cierre-de-etapa, cierre-de-sesión) y convención de slugs por etapa (`pf-`, `sa-`, `pl-`, etc.).
- **`templates/decision_log.md`:** Template de Decision Log cronológico con numeración (`DEC-001`) para registrar decisiones estratégicas con contexto, alternativas consideradas y consecuencias.
- **`temp-Gentleman-Programming/`:** Carpeta de referencia con repos clonados de Gentleman-Programming (`engram`, `gentle-ai`, `Gentleman-Skills`) para ingeniería inversa y adaptación.

### Cambiado
- **`00_boot/context.md`:** Integrada la capa de memoria. El Paso 0 obliga al Agente a cargar la base de conocimiento antes de ejecutar cualquier tarea. Agregado el Protocolo de Cierre de Sesión (guardar hallazgos antes de declarar done). Actualizado a v2.25.27.
- **`SKILL.md` (raíz):** Agregada la Regla de Oro **"Memoria Sistémica"**: el conocimiento nunca se pierde entre sesiones.
- **`skills/methodology/01_problem_framing/SKILL.md`:** Hook de memoria al activar la etapa. Protocolo de Memoria con Ejes Estratégicos recomendados.
- **`skills/methodology/02_system_analysis/SKILL.md`:** Hook de memoria al activar la etapa. Protocolo de Memoria con Ejes Estratégicos recomendados.
- **`DOCUMENTACION_IA.md`:** Estructura del repositorio actualizada con las nuevas carpetas `memory/` y `templates/`. Tabla de estado refactorizada.

## [2.3.3] - 2026-03-20

### Cambiado
- **Refuerzo Anti-Codeblock en Chat:** Modificadas explícitamente las directivas de la PARTE A en `etapa01_chat.md` y `etapa02_chat.md` para evitar que LLMs hiper-literales aíslen los artefactos y respuestas dentro de bloques de código markdown, garantizando que las interfaces web de ChatGPT y Claude rendericen nativamente tablas y encabezados.
- Actualizada la versión global del framework a `2.3.3`.

## [2.3.2] - 2026-03-20

### Añadido
- **Directiva de Renderizado Directo:** Incorporada regla global para prohibir que la IA envuelva toda su respuesta en un bloque de código (` ``` `). Se exige el uso de Markdown "crudo" para que las interfaces de chat (ChatGPT, Claude, Gemini) rendericen correctamente encabezados, tablas y negritas.
- **Refinamiento de Triggers (Anti-Patterns):** Agregadas reglas explícitas de **Etapa 01:** [Problem Framing](skills/methodology/01_problem_framing/SKILL.md) y [System Analysis](skills/methodology/02_system_analysis/SKILL.md) para prevenir que agentes autónomos activen etapas antiguas accidentalmente.

### Cambiado
- **Sincronización de Versiones:** Todos los metadatos internos (`00_boot/context.md` y `SKILL.md`) unificados declarativamente a la versión `v2.25.27`.
- **UX One-Page Restaurada y Evolucionada:** Actualizado el Boot Context (PARTE A) dentro de `chat/etapa01_chat.md` y `chat/etapa02_chat.md` con las reglas de la v2.25.27, asegurando que los usuarios de interfaces web puedan instanciar etapas críticas arrastrando un único archivo sin pérdida de contexto.

## [2.3.1] - 2026-03-20

### Añadido
- **Refuerzo Educativo:** Incorporadas "Notas Metodológicas" que explican el valor de la divergencia y la contextualización al inicio de cada entrega de artefactos.
- **Etiquetado de Títulos:** Obligatoriedad de incluir el tag `[BORRADOR]` en el título de cada artefacto individual para clarificar el estado del proceso.
- **Invitación Proactiva a la Iteración:** La IA ahora exige o solicita explícitamente que el humano complemente o cuestione los resultados, enfatizando que esta etapa es la base crítica del sistema.

### Cambiado
- Sincronización de estas reglas en `00_boot/context.md`, `skills/` y las versiones de la carpeta `chat/`.

## [2.3.0] - 2026-03-20

### Añadido
- **Protocolo de Humanización de la IA:** Nueva directiva global que obliga a la IA a presentarse de forma empática, resumir los planes de etapa en lenguaje natural y evitar el uso de códigos técnicos (ej. "[SKILL B1]") en el diálogo directo con el humano.
- **Instrucciones de Handoff en Chat:** Incorporada lógica en las versiones *flat* para solicitar activamente el archivo de la siguiente etapa (o proponer su búsqueda en el repositorio oficial de GitHub) al cerrar un ciclo, previniendo alucinaciones de contenido entre etapas.
- **Regla de Sincronización Arquitectónica:** Documentada en `DOCUMENTACION_IA.md` la obligatoriedad de mantener paridad funcional entre el Core (modular) y la carpeta `chat/` (one-page).

### Cambiado
- **Refactor de Salida en Chat:** Los encabezados y flujogramas de `chat/etapa01_chat.md` y `chat/etapa02_chat.md` fueron limpiados de ruidos técnicos excesivos para priorizar la legibilidad humana.
- Actualizada la versión global del framework a `2.3.0`.

## [2.2.1] - 2026-03-19

### Añadido
- **Regla Global de Tablas Markdown:** Incorporada en `00_boot/context.md` una directiva estricta para forzar a las IAs a generar exactamente la misma cantidad de columnas en el separador (`|---|`) que en la cabecera, previniendo la rotura visual del renderizado en los chats.
- Generadas representaciones visuales del framework en formato Mermaid para documentar los flujogramas interactivos de los Momentos 1, 2 y 3 (Etapa 02).

### Cambiado
- **Refactor interactivo en Momento 1 (v1.1):** Actualizado `momento_1_mapeo.md` (Etapa 02) para forzar un flujo secuencial ("parada y validación" por tabla). Se agregaron columnas críticas (como *Stack tecnológico* y *Nombre real*) y automatizaciones para generar "Solicitudes de Stack" a los devs.
- **Sincronización de SKILL.md de Etapa 02:** Se retiró la generación del *System Map inicial* de las responsabilidades del Momento 1, consolidando su entregable a un único *Actor Map Consolidado*. El diagnóstico de flujo sistémico y dependencias recae oficialmente sobre el Momento 2.

## [2.2.0] - 2026-03-18
### Añadido
- **Etapa 02 (System Analysis)** completa: agregada la carpeta [System Analysis](skills/methodology/02_system_analysis) con su SKILL.md.
- Nueva versión one-page consolidada para interfaces chat de la Etapa 02 en `chat/etapa02_chat.md`.
- Agregada guía de métodos de investigación (`research_methods_guide.md`) en la Etapa 01.

### Cambiado
- Actualizada la versión flat `chat/etapa01_chat.md` incorporando la técnica de doble codificación (Capa Hipótesis y UX) y la fórmula de priorización (Frequency x Severity x Solvability).
- Actualizado el diagrama de estructura de carpetas y el status de Fases (pasando de 🔄 a ✅) en `README.md` y `DOCUMENTACION_IA.md`.
- Subida general de versión del framework a `2.2.0`.

## [2.1.0] - 2026-03-17

### Añadido
- Nueva versión one-page `chat/etapa01_chat.md` formato "Mega-Prompt" optimizada para interfaces web (Claude, ChatGPT, etc.).
- Sección de `Quick Start` y requisitos previos de LLMs en el `README.md` principal.
- Sección de Licencia de código abierto (Uso Libre con atribución).
- Advertencia de "amnesia de contexto" agregada en los headers de la versión chat.
- Incorporación de los orígenes metodológicos ("De dónde deviene") y los diferenciadores ("Lo que lo hace genuinamente distinto") en el `README.md` principal para justificar la teoría del framework.

### Cambiado
- **Identidad de la IA**: Actualizado el rol del asistente en `00_boot/context.md` y `chat/etapa01_chat.md` para operar explícitamente como la **capa cognitiva del equipo**, entendiendo que la experiencia termina en producción y no en el handoff.
- **Estandarización de Skills**: Incorporación de metadata YAML estricta (`name`, `description`, `keywords`) en los 4 prompts de la Etapa 01 (`momento_1_vision.md`, `momento_2_live_assistant.md`, `momento_3_cierre.md`, `momento_feedback_metodologia.md`) para garantizar compatibilidad "Nivel A" con agentes de IA autónomos (autodescubrimiento tipo `skill-judge`).
- **Arquitectura de Documentación**: Separada la documentación operativa para modelos de IA (`DOCUMENTACION_IA.md`) del `README.md` comercial para desarrolladores y diseñadores humanos.
- Renombrada la directiva global del framework a "System Orchestrator" en el mapa del repositorio.

## [2.0.0] - Versión Inicial Base

### Añadido
- Framework Baraldi v2 estructurado en 7 etapas.
- Etapa 01 "Problem Framing" completada con 4 prompts especializados.
- `00_boot/context.md` de identidad base.
