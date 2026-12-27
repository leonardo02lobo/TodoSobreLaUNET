---
name: backend-architecture
description: Planificación e implementación de arquitectura backend (capas, APIs, persistencia, migraciones y testing) con diagramas Mermaid.
---

# Backend Architecture Skill

Guía para estructurar y planificar servicios backend de forma agnóstica al lenguaje (Python/FastAPI, Node/Express/Nest, Java/Spring, Go, etc.).

## Arquitectura por capas recomendada

```mermaid
flowchart TD
    R["Router / Controller (HTTP/gRPC)"] --> V["Validation / DTOs"]
    V --> S["Service / Use Cases (Lógica de negocio)"]
    S --> P["Repository / Data Access"]
    P --> DB[("Database")]
    S --> Ext["External Clients / Queues"]
```

## Ciclo de una petición y manejo de errores

```mermaid
sequenceDiagram
    participant C as Client
    participant MW as Middleware (Auth/Trace)
    participant Ctrl as Controller
    participant Svc as Service
    participant Repo as Repository

    C->>MW: Request + Token
    MW->>MW: Verifica JWT / Rate Limit
    MW->>Ctrl: Contexto autenticado
    Ctrl->>Ctrl: Valida payload (400 si falla)
    Ctrl->>Svc: Ejecuta caso de uso
    Svc->>Repo: Consulta / Persiste
    Repo-->>Svc: Entidad / Error de dominio
    Svc-->>Ctrl: Resultado mapeado a DTO
    Ctrl-->>C: 200/201 JSON o Error RFC 7807
```

## Planificación de módulo backend
1. **Contratos:** Define rutas, códigos HTTP, paginación y formato estándar de error.
2. **Persistencia:** Modela tablas/colecciones, índices, claves foráneas y migraciones reversibles.
3. **Seguridad:** Principio de menor privilegio, sanitización de queries, hashing seguro y secretos por entorno.
4. **Testing:** Unit tests para lógica de dominio + integration tests con BD efímera/contenedor.
