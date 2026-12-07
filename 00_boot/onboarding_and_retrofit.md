# Framework Baraldi - Onboarding Adaptativo y Protocolo Retrofit (v2.36.0)

> **Carga bajo demanda:** Cargar este archivo únicamente durante `/fwb-init`, al iniciar un proyecto sin memoria previa en Engram o al adoptar el framework sobre un codebase preexistente (`modo: retrofit`).

---

## 1. Calibración unificada en inicialización (`/fwb-init`)

Para eliminar interrogatorios redundantes, al inicializar un proyecto la IA realiza **una única calibración interactiva** (usando `ask_question` / `AskUserQuestion` si está disponible) consultando dos dimensiones:

### A. Setup operativo
- **Solo-Pilot:** 1 persona operando todo el ciclo (elimina workshops grupales y ceremonias multi-equipo, reemplazándolos por checkpoints ágiles de reflexión).
- **Equipo / Stakeholders:** Habilita ceremonias formales de alineación y entregables para terceros.
- **Bitácora mensual de tareas (opcional para consultoría/freelance):** Si el usuario trabaja para un cliente comitente, consultar si desea registrar cada intervención en `docs-fwbaraldi/informes/REGISTRO_TAREAS_YYYY-MM.md` para rendición y facturación.

### B. Perfil de rigor operativo (Project Rigor Profiling)
1. **Modo Lean / MVP Express (velocidad pura):**
   - *Contratos provistos:* Solo `DESIGN.md` + `VOICE.md`.
   - *Documentación:* Ligera, sin burocracia de CX ni manuales.
2. **Modo Standard Product (SaaS / app digital - recomendado):**
   - *Contratos provistos:* `DESIGN.md` + `VOICE.md` + `BUSINESS.md` + `UX.md`.
   - *Documentación:* Compilación de `KNOWLEDGE.md` al cierre de la Etapa 07.
3. **Modo Enterprise / Hardened (fintech, salud, multi-tenant, regulado):**
   - *Contratos provistos:* Suite completa (`DESIGN.md`, `VOICE.md`, `BUSINESS.md`, `SECURITY.md`, `LEGAL.md`, `UX.md`, `KNOWLEDGE.md`).
   - *Documentación:* Full Help Center + manuales por rol + RAG Context Chunks para asistente IA.
4. **Modo Custom / Modular:**
   - El usuario selecciona manualmente qué contratos y qué etapas encender o apagar.

---

## 2. Escenario B: Proyecto nuevo o sin memoria previa (Onboarding Adaptativo)

Si el Paso -3 no encontró memoria previa o se ejecuta `/fwb-init`:

1. **Censo no-invasivo del workspace:** Escanear la raíz para evaluar si está vacío (Greenfield) o contiene código previo (In-flight / Legacy: WordPress, React, Next.js, HTML, etc.).
2. **Calibración y respuesta adaptada:**
   - **Caso 1: Proyecto desde cero (Greenfield - carpeta vacía):**
     > **Bienvenido al Framework Baraldi.** Detecto que este proyecto arranca desde cero.
     > **Por dónde empezar:** Te recomiendo arrancar en la **Etapa 01: Problem Framing**. Antes de tirar código o diseño visual, definiremos el problema real, el usuario y la propuesta de valor.
     > *¿Definimos el nombre del proyecto, elegimos el perfil de rigor y arrancamos con 3 preguntas estratégicas sobre el problema?*
   - **Caso 2: Proyecto en curso (In-flight / Legacy con código existente):**
     > **Bienvenido al Framework Baraldi.** Detecto código y estructura previa ([Stack detectado con N archivos]).
     > **Qué puedo hacer por este proyecto hoy mismo:**
     > 1. **Auditoría UI y extracción de DESIGN.md:** Escanear vistas y hojas CSS actuales para extraer paleta real, fuentes y clases compuestas existentes.
     > 2. **Creación del Showroom interactivo:** Montar `docs-fwbaraldi/06_UI/showroom.html` con los tokens, botones y estados vigentes.
     > 3. **Mapeo de arquitectura (sitemap / flujos):** Reconstruir el mapa de navegación actual y dependencias ocultas.
     > 4. **Orden de Backlog Estratégico:** Centralizar deudas técnicas y pendientes en `docs-fwbaraldi/00_Backlog_Estrategico.md`.
     > 5. **Auditoría en vivo en el navegador (si hay Chrome DevTools MCP):** Medir Core Web Vitals (LCP, CLS, INP), errores de consola/red y accesibilidad real con `skills/toolbox/live_browser_qa_and_vitals_protocol/SKILL.md`.
     > *¿Querés que hagamos una auditoría rápida de interfaz para extraer DESIGN.md y montar el Showroom, o por dónde preferís comenzar?*

---

## 3. Protocolo de adopción retroactiva (Retrofit)

Cuando el `Modo de adopción` sea `retrofit`, se activa este flujo mandatorio en lugar de iniciar la Etapa 01 desde cero:

1. **Auditoría de activos existentes (Retrofit Audit):** No sugerir pasos ni crear artefactos nuevos hasta inspeccionar el codebase y documentación previa (PRDs, briefs, specs, Figma). Si hay Chrome DevTools MCP disponible, complementar con `skills/toolbox/live_browser_qa_and_vitals_protocol/SKILL.md` para capturar evidencia en vivo de Web Vitals, consola y accesibilidad.
2. **Mapeo de equivalencias metodológicas:** Ubicar el estado real del proyecto frente a las 8 etapas del framework para determinar la etapa equivalente actual.
3. **Identificación de brechas (Gap Analysis):** Detectar qué supuestos críticos o artefactos fundacionales faltan o representan riesgo técnico/de negocio.
4. **Plan de alineación rápida:** Proponer un plan quirúrgico para cubrir brechas críticas sin reconstruir todo desde cero.

---

## 4. Cómo cargar el contexto manualmente en cualquier LLM

1. Copiar `00_boot/context.md` al inicio de la conversación.
2. Completar los datos del proyecto activo (ruta, nombre, setup, perfil de rigor, etapa).
3. Invocar bajo demanda únicamente la skill de la etapa activa (`skills/methodology/0X_.../SKILL.md`).

---

## 5. Ruta Express / MVP de fin de semana (`/fwb-lean`)

Pensada para validar una landing, prototipo o MVP en horas sin perder las barandas técnicas del framework:

1. **Encuadre en 3 preguntas (5 min):**
   - Definir: (a) quién es el usuario objetivo, (b) qué dolor real resuelve y (c) cuál es la acción principal o métrica de éxito.
   - Guardar el resultado en un único archivo liviano: `docs-fwbaraldi/01_Brief_Express.md` (reemplaza los 6 entregables completos de E01).
2. **Contratos mínimos (10 min):**
   - Generar o extraer únicamente `docs-fwbaraldi/DESIGN.md` (paleta, tipografía, clases base) y `docs-fwbaraldi/VOICE.md` (tono, glosario breve y Sentence case).
   - **Apagar** temporalmente `BUSINESS.md`, `SECURITY.md`, `LEGAL.md`, `UX.md`, `KNOWLEDGE.md`, Stakeholder Maps, Service Blueprints y ceremonias grupales.
3. **Construcción directa con red de seguridad:**
   - Pasar directo a maquetar e implementar código manteniendo activas todas las barreras mecánicas: `ui-check.js --preflight`, Tailwind v4+ por defecto, supremacía de hojas CSS, límite de 350 líneas por archivo y validación `ui-check.js` antes de entregar.
4. **Escalado sin retrabajo:**
   - Si el MVP valida en producción y crece, cambiar el perfil en `docs-fwbaraldi/README.md` a **Standard** o **Enterprise** y completar los contratos faltantes sin tirar el código existente.

---
*Framework Baraldi v2.36.0 · 00_boot/onboarding_and_retrofit.md*
