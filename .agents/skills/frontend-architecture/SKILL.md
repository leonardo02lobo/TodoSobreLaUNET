---
name: frontend-architecture
description: Planificación de arquitectura frontend (módulos por dominio, estado, rutas protegidas, i18n, accesibilidad y rendimiento) con Mermaid.
---

# Frontend Architecture Skill

Guía para planificar e implementar aplicaciones web SPA/SSR mantenibles.

## Estructura modular y flujo de datos

```mermaid
flowchart LR
    Pages["Pages / Routes"] --> Features["Feature Modules"]
    Features --> Hooks["Server State (Query/Fetch Hooks)"]
    Features --> UI["UI Components (Design System)"]
    Hooks --> Services["API Client (HTTP + Interceptors)"]
    Services --> Backend["Backend API"]
```

## Flujo de autenticación y guardas de ruta

```mermaid
stateDiagram-v2
    [*] --> CheckingSession
    CheckingSession --> Authenticated: Token / Cookie válida
    CheckingSession --> Unauthenticated: Sin sesión / 401
    Unauthenticated --> CheckingSession: Login exitoso
    Authenticated --> Forbidden: Rol sin permiso
    Authenticated --> AuthorizedView: Permiso válido
```

## Planificación de feature frontend
1. **Rutas y permisos:** Define rutas públicas, privadas y por rol.
2. **Estado:** Separa estado del servidor (cache/revalidación) de estado local de UI.
3. **Calidad:** Aplica `frontend-design` y `web-quality-audit` (accesibilidad WCAG, Core Web Vitals, i18n sin textos hardcodeados).
4. **Verificación:** Ejecuta `typecheck`, `lint`, tests unitarios y `build` antes de cerrar.
