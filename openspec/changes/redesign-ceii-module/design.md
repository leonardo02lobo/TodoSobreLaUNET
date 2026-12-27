# Design: Sistema Visual CEII UNET, Fases Animadas y Perspectivas

## 1. Maqueta de Colores (Tokens CEII UNET)
Respetando estrictamente la paleta de `Header.jsx` y `Footer.astro`:
- **Canvas Principal**: `#F8FAFC` (`slate-50`) / `#FFFFFF` (`white`)
- **Superficie Secundaria**: `#F1F5F9` (`slate-100`) con bordes `#E2E8F0` (`slate-200`) y `#A7F3D0` (`emerald-200/70`)
- **Primario CEII**: `#059669` (`emerald-600`) / `#10B981` (`emerald-500`) / `#047857` (`emerald-700`) / `#ECFDF5` (`emerald-50`)
- **Acentos Secundarios**: `#0D9488` (`teal-600`) y `#0891B2` (`cyan-600`)
- **Superficie Consola / Código**: `#0F172A` (`slate-900`) y `#1E293B` (`slate-800`) con texto `#34D399` (`emerald-400`) y `#22D3EE` (`cyan-400`)
- **Texto**: `#0F172A` (`slate-900`) títulos, `#334155` (`slate-700`) cuerpo, `#64748B` (`slate-500`) metadatos

## 2. Tipografía
- **Display & Cuerpo**: `'Plus Jakarta Sans', system-ui, sans-serif` (legible, geométrica pero cálida, sin caer en defaults genéricos).
- **Técnica / Etiquetas de Sistema**: `'JetBrains Mono', monospace` para comandos, códigos de materia, UC, estados y navegación técnica.

## 3. Arquitectura de Perspectivas y Herramientas
| Perspectiva | Necesidad del Estudiante | Herramienta Acoplada |
|---|---|---|
| **Nuevo Ingreso & Bienestar** | Orientación normativa, becas, carnet y correo institucional | Buscador/lector modal de `NormasDeEstudio`, guías de `BecaFrancia` y `BecaAndCorreo` |
| **Trayectoria Académica** | Planificar semestres, ver prelaciones/UC y contactar departamentos | `PlanEstudios.jsx` (filtro semestre + búsqueda + modal) y `Departamentos` (copiar correo + horarios) |
| **Comunidad & Desarrollo** | Conocer proyectos estudiantiles y competencias | `Carrucel.jsx` (showcase técnico con filtro/selector) y `HelloWorldCup.astro` (ficha de evento) |

## 4. Sistema de Animaciones por Fase
Todas las animaciones respetan `@media (prefers-reduced-motion: reduce)`:
- **Fase 1 — Boot / Hero**: Aparición escalonada de líneas en terminal `ceii-bash` (`phase-stagger`).
- **Fase 2 — Cambio de Perspectiva**: Transición suave de panel (`phase-panel-enter`) al alternar pestañas en `PerspectiveHub.jsx`.
- **Fase 3 — Revelación de Secciones**: `IntersectionObserver` ligero en `Layout.astro` que activa `.is-visible` en bloques `.reveal-phase` (una sola vez, sin rebotes artificiales).
- **Fase 4 — Micro-interacciones de Herramientas**: Feedback de copiado de correo, apertura/cierre de modales con `Escape`, transición entre semestres y proyectos.
