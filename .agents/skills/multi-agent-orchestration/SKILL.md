---
name: multi-agent-orchestration
description: Orquestación de múltiples agentes y repositorios usando OpenSpec, contrato compartido, tablero de coordinación y flujo Mermaid de delegación.
---

# Multi-Agent Orchestration Skill

Usa este skill cuando coordines trabajo paralelo entre varios módulos, submódulos o agentes especialistas (`architect`, `backend-dev`, `frontend-dev`, `qa-e2e`, `security-auditor`).

## Flujo de orquestación

```mermaid
stateDiagram-v2
    [*] --> Propose: /opsx:propose
    Propose --> ContractSync: Validar CONTRACT.md
    ContractSync --> ParallelDev: Delegar por rol/repo
    ParallelDev --> IntegrationQA: qa-e2e + contratos
    IntegrationQA --> SecurityGate: /cyber-neo + SAST/SCA
    SecurityGate --> ParallelDev: Hallazgos críticos
    SecurityGate --> Archive: Todo en verde + PRs
    Archive --> [*]
```

## Secuencia de delegación

```mermaid
sequenceDiagram
    participant O as Orchestrator
    participant A as Architect
    participant B as Backend Dev
    participant F as Frontend Dev
    participant Q as QA / E2E
    participant S as Security Auditor

    O->>A: Definir contratos y design.md
    A-->>O: Contratos aprobados
    par Desarrollo paralelo
        O->>B: Implementar API + tests
        O->>F: Implementar UI + integración
    end
    B-->>O: DONE en BOARD.md
    F-->>O: DONE en BOARD.md
    O->>Q: Ejecutar suite E2E + contratos
    O->>S: Auditar diff (/cyber-neo)
    Q-->>O: E2E verde
    S-->>O: Sin hallazgos críticos
    O->>O: openspec archive + merge
```

## Planificación mínima por change
1. **Contrato (`orchestration/CONTRACT.md`):** Puertos, variables de entorno y breaking changes acordados antes de codificar.
2. **Tablero (`orchestration/BOARD.md`):** Cada agente reporta `STATUS`, `MILESTONE`, `NEED` o `DONE`.
3. **Criterio de cierre:** Ningún cambio se archiva sin tests del módulo, E2E y auditoría de seguridad en verde.
