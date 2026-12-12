---
name: core-guardrails
description: >
  Reglas de disciplina documental, taxonomía de carpetas (Zero-Leakage),
  inmunidad de referencias externas y ergonomía de entregables del Framework Baraldi.
  Trigger: Al crear o auditar documentación en docs-fwbaraldi/ o revisar higiene de entregables.
version: "3.0.0"
---

# Capa 00 - Core guardrails (disciplina documental)

> **Objetivo:** Proteger el proyecto contra la desorganización, la fuga de archivos fuera de `docs-fwbaraldi/`, el ruido técnico y la exposición comercial indebida. Las reglas operativas de identidad, UI y ejecución residen en su fuente única (`00_boot/context.md`).

## 1. Inmunidad del núcleo y referencias externas

- **Prohibición de modificación del motor desde proyectos:** Si operás en un producto, está prohibido editar archivos dentro de `.../skills/baraldi-framework/`. Ante mejoras al motor, notificar al usuario para abrir el repo fuente del framework.
- **Inmunidad Read-Only P0 en carpetas externas:** Toda ruta externa provista como referencia es 100% solo lectura; todo output va exclusivamente a `docs-fwbaraldi/`.
- **Inmunidad del mapa (README Map Integrity):** Queda prohibido resumir, podar o simplificar la sección "Estructura del Repositorio" en el `README.md`.
- **Estado real, no deseado:** Documentar exclusivamente comportamiento actual y verificado.

---

## 2. Nomenclatura semántica y ortotipografía

- **Nombres con valor de negocio:** Usar nombres descriptivos para humanos con numeración de etapa al inicio (`01_Vision_y_Estrategia.md`). Prohibido usar IDs internos crípticos (`01_pf_m1.md`).
- **Ortotipografía en español:** Sentence case estricto (prohibido Title Case), cero guiones largos (em-dash / en-dash) y auditoría Anti-Slop con [references/humanizer.md](../../../references/humanizer.md).

---

## 3. Aislamiento de output y taxonomía de carpetas (Zero-Leakage)

**Regla de oro:** Si un archivo no va a producción, va a `docs-fwbaraldi/`. El código del entregable permanece puro y nunca se dejan archivos sueltos en raíz ni carpetas temporales (`scratch`).

```text
docs-fwbaraldi/
├── README.md                          <- Manual de utilidad y perfil de rigor (Mandatorio)
├── 00_Backlog_Estrategico.md          <- Siempre en raíz. Gestión de scope.
├── DESIGN.md                          <- Contrato vivo visual agéntico (Etapa 06)
├── VOICE.md                           <- Contrato vivo de voz y tono (Etapa 05)
├── BUSINESS.md                        <- Contrato vivo de invariantes de negocio (Etapa 03)
├── SECURITY.md                        <- Contrato vivo de seguridad, RBAC, RLS y entorno QA (Etapa 03/07)
├── LEGAL.md                           <- Contrato vivo de privacidad y compliance (Etapa 03/07)
├── UX.md                              <- Contrato vivo de ergonomía e interacción (Etapa 05)
├── KNOWLEDGE.md                       <- Compilador de conocimiento de producto (Etapa 07)
│
├── 01_Problem_Framing/                <- 01_Problem_Statement.md ... 06_Informe_de_Cierre.md
├── 02_System_Analysis/                <- Actor_Map.md, Dependency_Map.md, Architecture_Overview.md
├── [03_05_...]/                       <- Subcarpetas por cada etapa con artefactos propios
├── 06_UI/                             <- showroom.html, design_tokens.md, componentes_spec.md
├── 07_Handover_QA/                    <- Auditorías de entrega, linaje de datos y checklists
├── 08_Telemetry/                      <- 01_Data_Diagnostic_and_Insights.md, 02_Action_Registry_and_Decisions.md
├── informes/                          <- REGISTRO_TAREAS_YYYY-MM.md (bitácora mensual para facturación)
├── [<modulo-o-tarea>]/                <- Subcarpetas operativas (ej. precios/, migraciones/, catalogos/)
├── UXR/                               <- plan_de_metodologia.md, guion_entrevistas.md, sintesis_tematica.md, informe/
└── IA/                                <- prompt_figma.md, prompt_copy.md, contexto_proyecto_ia.md
```

### Reglas de almacenamiento
- **Anti-Chat Only & Zero-Leakage:** Todo hito debe materializarse en `docs-fwbaraldi/` (nunca solo en chat, raíz ni temporales).
- **Zero-Copy & Ley de Ejemplo:** No copiar archivos internos del motor a `docs-fwbaraldi/`. Tratar tablas de ejemplo como formato ilustrativo; generar contenido 100% original leyendo etapas previas.
- **Bitácora mensual (`docs-fwbaraldi/informes/REGISTRO_TAREAS_YYYY-MM.md`):** Registrar en el mismo turno cada tarea ejecutada con fecha, categoría, descripción e impacto de negocio en proyectos con seguimiento/facturación mensual.

---

## 4. Gestión de backlog continuo (Scope Creep Management)

Registrar proactivamente ideas laterales fuera de la etapa actual en `docs-fwbaraldi/00_Backlog_Estrategico.md` bajo 3 bloques (`[ ]`): **Ideas de UX/UI**, **Deuda técnica / lógica** y **Requisitos de negocio**.

---

## 5. Leyes de respiro, privacidad y NDA Filter

1. **Respiro del dato:** Dejar aire suficiente alrededor de textos y métricas.
2. **Anti-caja repetitiva:** Evitar contenedores anidados innecesarios; priorizar jerarquía tipográfica.
3. **Humanización de información:** Nunca mostrar UUIDs crudos ni timestamps ISO sin formatear al usuario final.
4. **Jerarquía de acción:** En tablas y dashboards, mostrar el **dato** primero y la **acción** subordinada.
5. **NDA Filter (confidencialidad comercial):** En artículos, casos de estudio o divulgación pública, prohibido revelar secretos tácticos del cliente, keywords exactas de ataque, nombres propios de ex-clientes o competidores, o prácticas internas de contra-ingeniería; redondear métricas sensibles y mantener los detalles estratégicos exclusivamente en `docs-fwbaraldi/`.

---

## 6. Ergonomía cognitiva de documentación

| Principio | Regla de oro | Aplicación en FWB |
|---|---|---|
| **Lead with the answer** | Decisión, entregable y acción primero; contexto después. | Resumen ejecutivo y tabla de estado al inicio. |
| **Recognition over recall** | Matrices y checklists sobre prosa densa. | Tablas con columnas de estado y criterio. |
| **Chunking** | Bloques semánticos pequeños (5 a 7 ítems máx.). | Sub-secciones temáticas y momentos. |
| **Progressive disclosure** | Happy path primero; edge cases jerarquizados después. | Diagramas generales antes que excepciones. |
| **Signposting** | Encabezados claros y GitHub alerts estratégicas. | `[!NOTE]`, `[!WARNING]`, `[!TIP]`. |
| **Review empathy** | Validable por un revisor en menos de 2 minutos. | Sección de criterios de aceptación verificables. |

---

## Checklist pre-entrega documental

- [ ] `CHANGELOG.md` y archivos core sincronizados si hubo cambio de versión del framework.
- [ ] Nombres semánticos en `docs-fwbaraldi/` respetando UTF-8 puro (sin BOM), Sentence case y cero guiones largos.
- [ ] Backlog actualizado si surgieron ideas fuera de alcance y carpeta externa respetada en solo lectura.
- [ ] En publicaciones/casos de estudio, verificado el NDA Filter sin datos confidenciales ni nombres de terceros.

---
*Framework Baraldi v3.0.0 · Core Guardrails*
