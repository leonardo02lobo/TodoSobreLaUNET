# Proposal: Redesign Integral del Módulo CEII UNET (`redesign-ceii-module`)

## Resumen
Rediseñar todo el módulo web de **TodoSobreLaUNET (CEII UNET)** para unificar la experiencia visual con la maqueta de colores del Centro de Estudiantes de Ingeniería en Informática (ya iniciada en `Header.jsx` y `Footer.astro`), eliminar patrones genéricos propios de plantillas de IA, incorporar animaciones orquestadas por fase y acoplar cada perspectiva estudiantil con sus mejores herramientas interactivas.

## Motivación y Ventajas
1. **Coherencia Visual Total**: Actualmente `Header.jsx` y `Footer.astro` usan la identidad CEII (`slate-50`/`white` + `emerald`/`teal`/`cyan` + consola `slate-900`), mientras que `index.astro`, `Main.astro`, `CardInformation.astro`, `BenefitsLetter.astro`, `HeaderSection.jsx`, `Card.jsx`, `Button.astro` y las páginas internas usan gradientes `indigo`/`purple`/`blue`/`red`/`pink` desconectados.
2. **Diseño Auténtico (Anti-AI-Slop)**: Se reemplazan los blobs difuminados repetitivos (`animate-pulse-slow`), las tarjetas SaaS idénticas y los efectos `hover:scale-105` uniformes por una arquitectura visual de ingeniería: rejilla estructural sutil, jerarquía tipográfica clara (`Plus Jakarta Sans` + `JetBrains Mono`), superficies diferenciadas y detalles funcionales.
3. **Acoplamiento de Perspectivas y Herramientas**: Cada perfil de estudiante encuentra su herramienta óptima sin fricción:
   - **Nuevo Ingreso / Bienestar**: Normas de estudio con lectura en modal, Beca Estudiantil, Beca Francia, Carnet y Correo UNET.
   - **Trayectoria Académica**: Explorador interactivo del Pensum (filtro por semestre, búsqueda, conteo de UC, detalle de materia) y Directorio de Departamentos con copia rápida de correo.
   - **Comunidad y Desarrollo**: Showcase de Proyectos con filtro/navegación, Eventos (`Hello World Cup`) y contacto CEII.
4. **Animaciones por Fase**: Transiciones intencionales en cada fase del recorrido (arranque de terminal, cambio de perspectiva, revelación por scroll con `IntersectionObserver`, modales y feedback de acciones), respetando `prefers-reduced-motion`.

## Alcance
- `src/styles/global.css` y `src/layout/Layout.astro`
- Componentes compartidos: `HeaderSection.jsx`, `Button.astro`, `CardInformation.astro`, `BenefitsLetter.astro`, `Card.jsx`, `Main.astro`
- Nuevo componente de perspectivas: `src/components/PerspectiveHub.jsx`
- Páginas y herramientas: `index.astro`, `NormasDeEstudio.astro`, `Pensum.astro`, `PlanEstudios.jsx`, `Departamentos.astro`, `BecaFrancia.astro`, `BecaAndCorreo.astro`, `Proyectos.astro`, `Carrucel.jsx`, `Eventos.astro`, `HelloWorldCup.astro`, `AcercaDe.astro`, `404.astro`
