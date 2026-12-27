---
name: qa-e2e-planning
description: Planificación de pruebas QA y E2E (pirámide de pruebas, flujos críticos, contratos y auto-healing con Playwright MCP) con Mermaid.
---

# QA & E2E Planning Skill

Guía para planificar cobertura de pruebas end-to-end y validación de contratos.

## Estrategia de pirámide y pipeline QA

```mermaid
flowchart TD
    U["Unit Tests (Rápidos, aislados)"] --> I["Integration / Contract Tests (API + DB)"]
    I --> E["E2E Tests (Playwright: flujos críticos)"]
    E --> H["Triage & Healing (playwright-test MCP)"]
```

## Flujo Plan -> Generate -> Heal

```mermaid
sequenceDiagram
    participant QA as QA Agent
    participant MCP as Playwright MCP
    participant App as App Under Test

    QA->>App: Explorar flujo real y selectores accesibles
    QA->>QA: Redactar plan de casos (happy + error paths)
    QA->>MCP: Generar spec E2E determinista
    MCP->>App: Ejecutar suite
    alt Fallo por selector o timing
        MCP-->>QA: Snapshot / DOM diff
        QA->>QA: Reparar locator estable (role/testId)
    else Fallo funcional real
        QA-->>QA: Reportar bug con pasos y traza
    end
```

## Checklist de planificación E2E
- [ ] Datos semilla (seed) aislados e idempotentes por ejecución.
- [ ] Sin `sleep` arbitrarios: usar esperas por estado/red/visibilidad.
- [ ] Cobertura de login, permisos por rol, formularios con validación y errores de API.
