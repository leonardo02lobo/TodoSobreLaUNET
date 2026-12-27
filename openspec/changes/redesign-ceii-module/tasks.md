# Tasks: Redesign Integral del Módulo CEII UNET

- [x] **T1**: Definir tokens CSS, fuentes (`Plus Jakarta Sans` + `JetBrains Mono`) y animaciones por fase (`reveal-phase`, `phase-panel-enter`, `prefers-reduced-motion`) en `src/styles/global.css` y script de `IntersectionObserver` compatible con `astro:page-load` en `src/layout/Layout.astro`.
- [x] **T2**: Rediseñar componentes base compartidos con la paleta CEII: `HeaderSection.jsx`, `Button.astro`, `CardInformation.astro`, `BenefitsLetter.astro`, `Card.jsx` (incluyendo soporte de copia de correo en departamentos y modal accesible con tecla `Escape`).
- [x] **T3**: Actualizar `Main.astro` y crear `src/components/PerspectiveHub.jsx` acoplando las 3 perspectivas estudiantiles con sus mejores herramientas.
- [x] **T4**: Rediseñar `src/pages/index.astro` integrando las fases animadas, `Main.astro`, `PerspectiveHub`, documentos destacados y ecosistema de beneficios/recursos bajo la maqueta CEII.
- [x] **T5**: Rediseñar herramientas interactivas y páginas internas: `PlanEstudios.jsx`, `Carrucel.jsx`, `HelloWorldCup.astro`, `NormasDeEstudio.astro`, `Departamentos.astro`, `Proyectos.astro`, `BecaFrancia.astro`, `BecaAndCorreo.astro`, `AcercaDe.astro`, `404.astro`.
- [x] **T6**: Verificar compilación (`npm run build`), revisar consistencia de enlaces y colores, y validar ausencia de regresiones.
