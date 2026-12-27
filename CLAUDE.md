# TodoSobreLaUNET — CLAUDE.md

> Contexto específico del proyecto. El ecosistema de IA (OpenSpec, Graphify, codebase-memory-mcp, Cyber-Neo) proviene de `ai-dev-core`.

## Stack y Comandos

- **Lenguaje / Framework:** TypeScript, Astro 5 (`astro`), React 19 (`@astrojs/react`), Tailwind CSS v4 (`@tailwindcss/vite`)
- **Dev:** `npm run dev`
- **Test:** (sin suite configurada aún)
- **Lint / Typecheck:** `npx astro check` / `npx tsc --noEmit`
- **Build:** `npm run build` (preview: `npm run preview`)

## Convenciones del Proyecto

- Comunicación y artefactos en español; código e identificadores en inglés.
- Git: trabaja en ramas `feature/`, `fixes/`, `docs/`, `refactor/`, `chore/` o `hotfix/` (sin commits directos a `main`/`master`).
- Flujo de cambios con **OpenSpec**: `/opsx:propose` → `/opsx:apply` → `openspec archive`.
- Al iniciar `/opsx:explore`, detecta el stack del proyecto (`package.json`, `pyproject.toml`, `pom.xml`, etc.) y aplica automáticamente los skills correspondientes (`frontend-architecture`, `backend-architecture`, `architecture-planning`, `qa-e2e-planning`, `security-audit-planning`).
- Exploración de código: priorizar `codebase-memory-mcp` (`search_graph`, `trace_path`, `get_code_snippet`) y `/graphify` antes de grepear a ciegas.
- Auditoría de seguridad bajo demanda: `/cyber-neo .`.
