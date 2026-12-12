---
name: system-awareness
description: >
  Orquestador de memoria sistémica y arquitectura de 3 anillos Harness²
  (Core FWB, ~/.fwbaraldi/user_harness.md y Engram por proyecto).
version: "3.0.0"
---

# System Awareness Engine (v3.0.0)
# Framework Baraldi - Core Skill

Este motor organiza la persistencia entre sesiones mediante los **3 Anillos de Harness²** y **Engram**, evitando mezclar preferencias personales transversales con reglas específicas de un producto o cliente.

---

## Arquitectura de 3 anillos (Harness² Recursion)

| Anillo | Ámbito | Dónde vive | Qué almacena |
| :--- | :--- | :--- | :--- |
| **1. Arnés Base (Core FWB)** | Público / Universal | `skills/` del repositorio FWB | Metodología de 8 etapas, 17 protocolos y reglas universales agnósticas. |
| **2. Arnés Evolutivo del Usuario (`User-Invariant`)** | Privado del Usuario (Cross-Project) | `~/.fwbaraldi/user_harness.md` (SSOT) + respaldo opcional en Engram (`scope: "personal"`, `topic_key: "harness/<slug-unico>"`) | Preferencias técnicas/UX transversales y lecciones aprendidas de correcciones del usuario para no repetir errores en ningún proyecto futuro. |
| **3. Arnés de Dominio (`Domain Edit`)** | Local del Proyecto | `docs-fwbaraldi/` + Engram (`scope: "project"`) | Decisiones, tokens, modelo de datos y reglas exclusivas de ese cliente o producto puntual. |

---

## Protocolo operativo de memoria

### 1. Carga de contexto
- **Preferencias personales:** Leer `~/.fwbaraldi/user_harness.md` como fuente de verdad primaria de reglas transversales del usuario.
- **Contexto de dominio del proyecto:** Ejecutar `mem_current_project()` para detectar el slug activo y `mem_context(project="[slug]")` para recuperar sesiones y decisiones previas de ese proyecto.
- **Búsqueda en Engram:** Usar `mem_search(query="...", project="[slug]")` (o `scope="personal"` dentro del contexto correspondiente). No usar parámetros inexistentes como `all_projects`.

### 2. Registro proactivo y Hot-Reflection
- **Decisiones de proyecto (`scope: "project"`):** Guardar decisiones arquitectónicas, de negocio o de diseño con título descriptivo no vacío y `topic_key` específico (verificado con `mem_suggest_topic_key` cuando sea necesario).
- **Gobernanza en subagentes (Fan-Out / Fan-In):** Los subagentes operan en modo lectura y **solo el orquestador principal** ejecuta `mem_save` y edita `user_harness.md` una vez consolidados los hallazgos.
- **Corrección o preferencia transversal del usuario (*Hot-Reflection*):** En el mismo turno en que ocurre la corrección:
  1. Registrar la regla en `~/.fwbaraldi/user_harness.md` (abstracta y agnóstica, sin contaminar con detalles privados del cliente).
  2. Si se guarda en Engram (`scope: "personal"`), usar siempre un `topic_key` único por regla (`harness/<slug-unico>`, por ejemplo `harness/cwv-first`) para no sobrescribir aprendizajes previos dentro del mismo proyecto.
- **Captura pasiva y auditoría:** Usar `mem_capture_passive` ante transcripciones extensas y `mem_judge` / `mem_compare` si hace falta contrastar decisiones que puedan contradecirse.
- **Saneamiento anti-secretos:** Verificar que no existan API keys, contraseñas, tokens privados ni credenciales en texto plano antes de guardar en `user_harness.md` o en Engram.

### 3. Cierre y respaldo
- Al cerrar hitos o sesiones relevantes, guardar el resumen de dominio con `mem_session_summary()` y mantener sincronizado `docs-fwbaraldi/00_Backlog_Estrategico.md`.
- Ante formateo o cambio de máquina, recordar los comandos `fwbaraldi backup` y `fwbaraldi restore -f "<backup.zip>"` para respaldar `~/.engram` y `~/.fwbaraldi/user_harness.md`.

---
*Framework Baraldi v3.0.0 · 00_system_awareness · Memoria Sistémica y Harness².*
