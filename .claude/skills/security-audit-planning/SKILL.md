---
name: security-audit-planning
description: Planificación de auditoría de seguridad, modelado de amenazas (fronteras de confianza) y pipeline SAST/SCA/Secretos con Mermaid.
---

# Security Audit Planning Skill

Guía para planificar revisiones de seguridad y modelado de amenazas antes y después de implementar.

## Fronteras de confianza (Threat Modeling)

```mermaid
flowchart LR
    Internet((Untrusted Internet)) -->|TLS| Edge["Edge / Proxy / CORS / CSP"]
    subgraph TrustedZone ["Zona de Aplicación"]
        Edge --> AuthN["AuthN / JWT / Cookie HttpOnly"]
        AuthN --> AuthZ["AuthZ / RBAC"]
        AuthZ --> Biz["Business Logic"]
    end
    subgraph DataZone ["Zona de Datos"]
        Biz -->|Prepared Queries| DB[("Database")]
        Biz -->|Vault / Env| Secrets["Secrets Manager"]
    end
```

## Pipeline de verificación automatizada

```mermaid
flowchart TD
    Code["Repositorio / Diff"] --> Secrets["gitleaks (Secretos en historial)"]
    Code --> SAST["semgrep + cyber-neo (OWASP / SAST)"]
    Code --> SCA["trivy (Dependencias e imágenes Docker)"]
    Secrets --> Report["Reporte priorizado (Crítica/Alta/Media/Baja)"]
    SAST --> Report
    SCA --> Report
```

## Checklist de auditoría
- [ ] Cero secretos, tokens o `.env` comprometidos en git.
- [ ] Inputs validados en frontera; sin SQLi, XSS, SSRF ni path traversal.
- [ ] Autenticación y autorización verificadas en cada endpoint/ruta protegida.
- [ ] Contenedores sin correr como `root` en producción e imágenes escaneadas con `trivy`.
