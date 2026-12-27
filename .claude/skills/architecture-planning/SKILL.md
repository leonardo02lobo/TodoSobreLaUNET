---
name: architecture-planning
description: Planificación de arquitectura de software, contratos y modelado visual con diagramas Mermaid (flujo, secuencia, ER y estados) antes de implementar.
---

# Architecture Planning Skill

Usa este skill para diseñar y planificar la arquitectura de un sistema o feature antes de escribir código.

## Cuándo activarlo
- Al iniciar un proyecto nuevo o un cambio transversal en `openspec/` (`proposal.md` / `design.md`).
- Cuando un feature toca múltiples capas (Frontend + Backend + DB + Servicios externos).

## Proceso de planificación en 5 pasos

1. **Descubrimiento del código existente:** Usa `codebase-memory-mcp` (`get_architecture`, `trace_path`) o `graphify query` para mapear módulos actuales.
2. **Definición de límites y contratos:** Define endpoints, eventos, esquemas de datos, puertos y variables de entorno.
3. **Modelado visual con Mermaid:** Documenta la arquitectura con al menos 2 diagramas (contexto/flujo + secuencia o ER).
4. **Plan de fases y riesgos:** Divide la implementación en hitos incrementales, riesgos y estrategia de rollback.
5. **Validación:** Traduce el diseño a tareas concretas en `openspec/changes/<change>/tasks.md`.

## Plantillas Mermaid de referencia

### 1. Arquitectura de contenedores / capas
```mermaid
flowchart LR
    Client["Web / Mobile Client"] -->|HTTPS / REST| Gateway["API Gateway / Reverse Proxy"]
    Gateway --> Auth["Auth / RBAC"]
    Gateway --> CoreAPI["Core Backend API"]
    CoreAPI --> DB[("Primary Database")]
    CoreAPI --> Cache[("Redis / Cache")]
    CoreAPI -->|Async Jobs| Worker["Background Worker"]
```

### 2. Secuencia de interacción crítica
```mermaid
sequenceDiagram
    actor User
    participant UI as Frontend
    participant API as Backend API
    participant DB as Database

    User->>UI: Envía acción
    UI->>API: POST /api/v1/resource (JWT)
    API->>API: Valida schema + permisos
    API->>DB: Transacción INSERT/UPDATE
    DB-->>API: Registro confirmado
    API-->>UI: 201 Created (DTO)
    UI-->>User: Feedback + actualización de estado
```

### 3. Modelo de datos (ER)
```mermaid
erDiagram
    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : referenced_in

    USER {
        uuid id PK
        string email
        string role
    }
    ORDER {
        uuid id PK
        uuid user_id FK
        string status
    }
```

## Checklist de arquitectura
- [ ] Contratos de entrada/salida tipados y versionados.
- [ ] Estrategia de autenticación, autorización (RBAC) y validación de inputs definida.
- [ ] Manejo de errores, timeouts y reintentos especificado.
- [ ] Plan de migración de base de datos reversible.
