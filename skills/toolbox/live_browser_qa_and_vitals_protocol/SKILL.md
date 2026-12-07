---
name: live-browser-qa-and-vitals
description: >
  Protocolo modular de auditoría en vivo en el navegador mediante Chrome DevTools MCP
  o subagente de navegador. Mide Core Web Vitals (LCP, CLS, INP), accesibilidad real
  en DOM (WCAG), errores de consola y red (404/500), cookies/memoria bajo demanda
  y fidelidad visual contra showroom.html y DESIGN.md.
keywords: chrome-devtools, web-vitals, lcp, cls, inp, a11y, runtime-qa, browser-audit, showroom
version: "2.35.0"
---

# Live Browser QA and Vitals Protocol (Chrome DevTools MCP)

> **Propósito:** Llevar la validación del Framework Baraldi del análisis estático de código a la evidencia empírica en el navegador real, de forma condicional y agnóstica del entorno.

---

## 1. Activación condicional y degradación elegante

Este protocolo se activa mediante `/fwb-vitals`, pedidos en lenguaje natural (ej. `"auditá los web vitals"`, `"revisá la página en Chrome"`), durante la **Etapa 07 (Momento 2)** o en auditorías **Retrofit** sobre código existente.

1. **Detección de capacidad:** Verificar si existe un servidor **Chrome DevTools MCP** activo (herramientas de navegación, trace de rendimiento, consola, red o snapshots DOM) o un subagente de navegador disponible.
2. **Si no hay Chrome DevTools MCP conectado:**
   - Informar al usuario que no hay herramientas de navegador en vivo disponibles en esta sesión.
   - Indicar cómo habilitarlo en Antigravity editando `~/.gemini/config/mcp_config.json` (ruta global oficial de MCP en Antigravity, no `~/.gemini/antigravity/mcp_config.json`) o en Claude Code vía `~/.claude.json`.
   - Caer de forma segura en la validación estática determinista (`node scripts/ui-check.js`) sin bloquear el flujo.
3. **Si hay servidor local necesario:** Respetar la regla de no matar un `npm run dev` activo del usuario; si no hay servidor levantado, iniciarlo en segundo plano antes de navegar.

---

## 2. Los 5 módulos de auditoría en vivo

Según lo que pida el usuario, ejecutar el módulo puntual o la auditoría completa sobre la URL objetivo:

### Módulo 1: Core Web Vitals en vivo (LCP, CLS, INP)
- Capturar un trace de rendimiento real de carga y primera interacción.
- Reportar los valores medidos de **LCP**, **CLS** e **INP** indicando si pasan umbral bueno, necesitan mejora o fallan.
- Identificar el elemento LCP exacto, recursos bloqueantes, scripts pesados y desplazamientos de layout (CLS) con su causa raíz en el código.

### Módulo 2: Accesibilidad real en DOM (WCAG)
- Inspeccionar el árbol de accesibilidad renderizado en desktop y mobile.
- Verificar jerarquía de encabezados, labels y roles ARIA, navegación por teclado (orden de foco y visibilidad de `:focus-visible`), contraste real y tamaño de áreas táctiles.

### Módulo 3: Consola, red y assets en runtime
- Listar errores o advertencias en consola JS sin filtrar causas.
- Detectar peticiones HTTP fallidas (404, 401, 403, 500), fuentes web que no cargaron e imágenes pesadas fuera de política **SVG-First / WebP-First**.

### Módulo 4: Cookies, autenticación y memoria (bajo demanda)
- Ante fallos de sesión o lentitud sostenida: inspeccionar headers `Cookie` / `Set-Cookie` (`SameSite`, `Secure`, `HttpOnly`), redirecciones de auth y *heap snapshots* para detectar fugas de memoria.

### Módulo 5: Contraste visual contra contrato (`showroom.html` + `DESIGN.md`)
- Comparar capturas reales en desktop y mobile contra `docs-fwbaraldi/06_UI/showroom.html` y `docs-fwbaraldi/DESIGN.md`.
- Señalar desvíos de tokens, tipografía, densidad, estados vacíos o desbordes responsivos sin tocar archivos si el usuario solo pidió auditar (Modo Diagnóstico P0).

---

## 3. Entregable y persistencia

- Guardar el informe consolidado en `docs-fwbaraldi/qa/AUDITORIA_LIVE_WEB_VITALS.md` con: URL auditada, fecha, métricas medidas `[VALIDADO]`, hallazgos priorizados (P0/P1/P2), archivos afectados y próximos pasos concretos.
- Persistir el resumen de hallazgos en Engram (`mem_save` con `topic_key: "qa-live-web-vitals"`).

---
*Framework Baraldi v2.35.0 · skills/toolbox/live_browser_qa_and_vitals_protocol/SKILL.md*
