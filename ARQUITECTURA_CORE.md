# Arquitectura Core del Framework Baraldi

> Este documento detalla la estructura lógica, la arquitectura tecnológica y el ciclo de vida de adopción del **Framework Baraldi** (v3.0.0). El framework ha evolucionado de un repositorio de prompts a un **Ecosistema Agéntico Simbiótico** donde la infraestructura tecnológica y la maestría humana convergen.

---

## 1. La Propuesta de Valor (El "Por qué")

### De Herramienta Táctica a Ecosistema Simbiótico
La interacción típica con la IA es un entorno transaccional (pregunta-respuesta) donde el contexto se pierde o se satura rápidamente. El **Framework Baraldi** rompe este paradigma transformando a la IA de un "chat táctico" a un **Orquestador de Producto Sistémico**.

Este ecosistema se basa en la **Simbiosis Cognitiva**:
- El humano aporta el contexto ético, la intuición y la brújula estratégica.
- La IA aporta el rigor dogmático, la memoria de largo plazo y la capacidad de análisis sistémico.
- Obliga a pasar por etapas de **divergencia y diagnóstico** antes de programar una sola línea de código.
- Aisla las decisiones (Problema → Entorno → Lógica → Interfaz) impidiendo la mezcla riesgosa de diagnóstico con solución.
- Genera y documenta evidencia real para sostener la construcción técnica y comercial del producto.
- **Blindaje Metodológico (Ley de Interpretación de Templates):** Garantiza que la IA nunca alucine con datos hipotéticos, forzando la generación de contenido original basado exclusivamente en el contexto del proyecto activo.

---

## 2. Arquitectura "Cero-Copia" (Zero-Copy) y Evolución en 3 Anillos (Harness²)

Para evolucionar a una herramienta escalable en múltiples proyectos simultáneos y aprender de cada usuario sin contaminar el estándar público, el framework se sustenta en una **Arquitectura Cero-Copia con Inteligencia Recursiva en 3 Anillos**:

1. **Anillo 1 - Core FWB (Inmutable y Omnipresente):** Vive sincronizado en `~/.gemini/config/skills/baraldi-framework/` (Antigravity) y `~/.claude/skills/baraldi-framework/` (Claude Code), junto con los 10 comandos nativos `/fwb-*` en `~/.claude/commands/` (incluidas la Ruta Express `/fwb-lean` y la auditoría en vivo `/fwb-vitals`). Provee la metodología universal (Etapas 01 a 08 con sus 28 momentos íntegros + 17 protocolos de Toolbox), orquestación táctica (*Fan-Out / QA Adversario / Propose -> Probe -> Compose*) y las barreras deterministas (`ui-check.js` con gate Core Web Vitals).
2. **Anillo 2 - Arnés Evolutivo del Usuario (`~/.fwbaraldi/user_harness.md` + Engram `scope: "personal"`):** Captura las heurísticas transversales de arquitectura, UX/UI y correcciones recurrentes propias de cada usuario en su entorno local (*User-Invariant Edits*). Se carga en paralelo en cada proyecto y sobrevive intacto a futuras actualizaciones del framework.
3. **Anillo 3 - Contratos de Dominio del Proyecto (`docs-fwbaraldi/` + Engram `scope: "project"`):** Reglas de negocio, esquemas de datos y tokens exclusivos del proyecto actual (*Domain Edits*), aislados para no contaminar otros repositorios.

### Concepto Central
Ningún archivo metodológico, de identidad de la IA, o plantillas de sistema debe "parásitar" o clonarse en la carpeta local del proyecto de tu empresa. El proyecto debe permanecer limpio y alojar **únicamente** el código puro y los documentos de salida generados.

### Diagrama de la Arquitectura Tripartita

```mermaid
flowchart TD
    %% Nodos Principales
    subgraph Motor["1. Motor Global - Skill Repository"]
        direction TB
        A["00_boot/context.md"]:::skill
        B["Methodology Skills"]:::skill
        C["Tech Guardrails (Toolbox)"]:::skill
    end

    subgraph Cerebro["2. Memoria Sistémica Global"]
        direction TB
        D((Engram MCP)):::engram
        D1(["Persistencia entre sesiones"]):::engram
        D2(["Historial de Decisiones"]):::engram
    end

    subgraph Workspace["3. Workspace Local del Proyecto"]
        direction TB
        E["docs-fwbaraldi/"]:::localfolder
        F["Archivos Entregables (Problem Statement, etc.)"]:::localfile
        G["index.html / src/"]:::localfile
    end

    %% Relaciones
    Motor -- "Instruye identidad y reglas" --> Cerebro
    Cerebro -- "Lee contexto del proyecto" --> Motor
    
    Motor -- "Genera entregables semánticos" --> Workspace
    Cerebro -. "Persiste referencias a" .-> Workspace

    %% Estilos de Nivel
    classDef skill fill:#1a1c23,stroke:#6c757d,stroke-width:2px,color:#fff
    classDef engram fill:#2a0a2f,stroke:#9b51e0,stroke-width:2px,color:#fff
    classDef localfolder fill:#0c2415,stroke:#28a745,stroke-width:2px,color:#fff
    classDef localfile fill:#1a3022,stroke:#28a745,stroke-width:1px,color:#fff
```

* **Motor Global (Single Skill Container & JIT Router):** Vive instalado como una **única skill orquestadora** en `~/.gemini/config/skills/baraldi-framework` (Antigravity) y `~/.claude/skills/baraldi-framework` (Claude Code). El archivo raíz `SKILL.md` actúa como un **Router Determinista Just-in-Time (JIT)** junto con un boot SSOT optimizado (`00_boot/context.md`, reducido en un **74.7%** de peso base respecto al baseline histórico y medible vía `npm run benchmark`). Carga bajo demanda estricta las sub-habilidades metodológicas, el protocolo de onboarding/retrofit (`00_boot/onboarding_and_retrofit.md`) y los 17 protocolos de la Toolbox (incluida la auditoría en vivo vía Chrome DevTools MCP), eliminando la saturación cognitiva (*Context Rot*).
* **Memoria Sistémica (Engram MCP):** Actúa como la base de datos centralizada SQLite. En lugar de guardar archivos `.md` de memoria repartidos por tu PC, todos los hallazgos y en qué etapa está un proyecto viven aquí. El protocolo **Identidad Blindada (Project Locking)** mediante `.engram/config.json` garantiza que la memoria de diferentes proyectos nunca se cruce.
* **Workspace Local:** Tu carpeta. El Agente tiene orden estricta de dirigir todo entregable final a un folder ordenado y semántico (`docs-fwbaraldi/`).

---

## 3. Ciclo de Vida y Flujo Operacional

El avance del diseño no es orgánico, obedece a un flujo estructurado de Gates (Compuertas) donde la IA avanza de "Momento en Momento", requiriendo siempre intervención y aprobación humana para continuar.

```mermaid
sequenceDiagram
    autonumber
    actor Humano as Product Owner / Dev
    participant IA as Framework (IA)
    participant E as Engram (Memoria)
    participant FS as Local Workspace

    Humano->>IA: "Empezamos proyecto X en carpeta Y"
    IA->>E: Consultar contexto de 'X'
    E-->>IA: Devuelve "Primera vez" o "Etapa N en curso"
    
    note over IA,Humano: INICIO FASE DIAGNÓSTICO (Etapa 01)
    IA->>IA: Divergencia y Análisis (Momento 1)
    
    IA->>FS: Crea 'docs-fwbaraldi/01_Vision_y_Estrategia.md'
    IA->>Humano: "Artefactos listos. ¿Se aprueban?"
    
    Humano-->>IA: Revisa y ajusta. "Aprobado, continuar".
    
    IA->>E: Guarda validación de hipótesis central
    
    note over IA,Humano: FASE DE LÓGICA SISTÉMICA (Etapa 03)
    IA->>IA: Ejecuta Product Logic (Brain Integration)
    IA->>FS: Genera Blueprint, Business Rules Matrix y BUSINESS.md (v3.0.0)
```

### 3.1 El Rol de la Etapa 03 (Product Logic)
En la versión v3.0.0, la Etapa 03 se consolida como el **"Cerebro del Producto"**. Su función es blindar la viabilidad funcional antes de que el equipo de diseño entre a la fase visual, integrando el estándar **UX-DNA (Experience Anatomy)**, el chequeo de trazabilidad de los **5 Eslabones del Dato (Data-to-UI Lineage)** y los Contratos de Negocio. 

**Entregables clave al usuario:**
- **Product Logic Orchestration:** Matriz de Actores, Matriz de Orquestación de Backlog y Service Blueprint.
- **UX-DNA Documents:** Handoff funcional de anatomía de experiencia.
- **Data Dictionary:** Inventario de entidades y atributos.
- **Business Rules Matrix:** Leyes lógicas de comportamiento (If/Then).
- **KPIs Funcionales:** North Star Metric y puntos de medición (Recharts Expert).
- **Contratos Vivos de Soberanía:** Generación de la suite de contratos (`DESIGN.md`, `VOICE.md`, `BUSINESS.md`, `SECURITY.md`, `LEGAL.md`, `UX.md`, `KNOWLEDGE.md`) como el nuevo estándar de handoff diseñado para el consumo de humanos y modelos de lenguaje, garantizando la fidelidad de la implementación automatizada.

### 3.2 El Bucle Infinito de la Etapa 08 (Continuous Discovery & Telemetry)
En la versión v3.0.0, el framework cierra formalmente el ciclo continuo del producto. La Etapa 08 actúa como el **"Sistema Nervioso Post-Lanzamiento"**, ingiriendo telemetría y feedback real para transformarlo en diagnósticos de UX sin fricción matemática (*Zero-Math*), diseñando dashboards por nivel de urgencia de rol (Operativo < 3s, Táctico 1-5 min, Estratégico 30s) y retroalimentando automáticamente el `00_Backlog_Estrategico.md` y la Etapa 01.

---

### Regulación de Diálogo de Producto
Para evitar saturación cognitiva, existe el acuerdo de **Documentación vs Interacción**:
1. El **Plan de Implementación** (panel de tareas de la IDE) solo sirve para documentar bloqueos técnicos y progreso.
2. La **Interfaz del Agente** es el conducto de charla humana y estratégica. La IA nunca espera que el humano edite el plan; el humano lidera desde el diálogo natural.

---

## 4. Adopción, Escalabilidad y Proyectos Legacy

### 4.1 Abordar un Proyecto Nuevo (Greenfield)
Es el camino crítico primario. Al invocar el framework mencionando "Arranquemos el proyecto desde cero", el sistema inicializa obligatoriamente en la **Etapa 01 - Problem Framing**. 
El objetivo primario aquí es *No escribir código hasta resolver los gaps de conocimiento del negocio.*

### 4.2 Sincronización de Proyectos En Curso (In-flight / Legacy)
Uno de los mayores desafíos metodológicos es aplicar rigor a un proyecto que ya cuenta con meses de desarrollo. 

En la versión **v3.0.0**, el framework incorpora el **Onboarding Adaptativo** en el arranque (`/init`) y la **Triple Aduana Inviolable**:
1. **Detección Automática de Pila:** El Agente escanea el workspace para detectar el stack (WordPress, React, Vue, Next.js, HTML) y el volumen de archivos existentes.
2. **Generación del Living Showroom UI Hub (`showroom.html`):** Antes de tocar el código en producción, monta una vista interactiva viva, agnóstica y documentada con todos los tokens reales, componentes, estados y especificaciones para desarrolladores (snippets copiables).
3. **La Triple Aduana Inviolable (`showroom.html` + `DESIGN.md` + `VOICE.md`) y `ui-check.js` v3:** Al construir o modificar cualquier vista, la IA consulta esta tríada (ejecutando `--preflight` antes de maquetar y `ui-check.js` al cerrar, o vía hook automático `PostToolUse` en Claude Code) para garantizar cero improvisación visual, Tailwind v4+ por defecto, supremacía de las clases de hojas CSS, cero CSS inline, límite de 350 líneas y accesibilidad ($\ge 10\text{px}$).
4. **Mapeo de Gaps:** En lugar de lanzar prompts de Etapa 01 redundantes, la IA genera la "Matriz de Deuda Sistémica" y extrae el `DESIGN.md`.
5. **Acuerdo de Purismo y Rápido Valor:** El usuario y la IA deciden qué camino tomar (auditoría UI con Showroom, arquitectura o backlog) sin bloquear la velocidad del equipo.

> Esto garantiza que el framework actúe como un **consultor flexible y acelerador** y no como un sistema burocrático bloqueante.
