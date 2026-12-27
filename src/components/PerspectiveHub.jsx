import { useState } from 'react';

const PERSPECTIVES = [
    {
        id: 'ingreso',
        label: 'Nuevo Ingreso y Bienestar',
        command: 'ceii@unet:~$ workspace --mode ingreso-bienestar',
        summary: 'Orientación normativa, correo institucional y programas de becas para comenzar con pie derecho en la UNET.',
        tools: [
            {
                name: 'Normas de Estudio',
                tag: 'reglamento',
                description: 'Consulta artículos clave sobre evaluación, permanencia e inscripciones en lectura rápida.',
                href: '/NormasDeEstudio',
                cta: 'Abrir normas',
            },
            {
                name: 'Beca y Correo UNET',
                tag: 'beneficio',
                description: 'Requisitos, pasos y beneficios del correo institucional @unet.edu.ve y becas estudiantiles.',
                href: '/BecaAndCorreo',
                cta: 'Ver requisitos',
            },
            {
                name: 'Beca Francia',
                tag: 'intercambio',
                description: 'Información sobre el programa de intercambio académico en universidades francesas.',
                href: '/BecaFrancia',
                cta: 'Explorar programa',
            },
        ],
    },
    {
        id: 'academica',
        label: 'Trayectoria Académica',
        command: 'ceii@unet:~$ workspace --mode trayectoria-academica',
        summary: 'Planifica cada semestre, verifica unidades de crédito y contacta directamente a los departamentos.',
        tools: [
            {
                name: 'Explorador de Pensum',
                tag: 'planificador',
                description: 'Filtra por semestre, busca materias o profesores y revisa el total de unidades de crédito.',
                href: '/Pensum',
                cta: 'Abrir pensum',
            },
            {
                name: 'Departamentos Académicos',
                tag: 'directorio',
                description: 'Horarios de atención, jefes de departamento y copia rápida del correo oficial.',
                href: '/Departamentos',
                cta: 'Ver directorio',
            },
            {
                name: 'Normativa Académica',
                tag: 'consulta',
                description: 'Reglamentos completos para resolver dudas de prelaciones, retiros o evaluaciones.',
                href: '/NormasDeEstudio',
                cta: 'Consultar',
            },
        ],
    },
    {
        id: 'comunidad',
        label: 'Comunidad y Desarrollo',
        command: 'ceii@unet:~$ workspace --mode comunidad-dev',
        summary: 'Conecta con el ecosistema tecnológico de Informática: proyectos estudiantiles, competencias y el CEII.',
        tools: [
            {
                name: 'Proyectos Estudiantiles',
                tag: 'showcase',
                description: 'Explora herramientas y repositorios construidos por estudiantes de Ingeniería en Informática.',
                href: '/Proyectos',
                cta: 'Ver proyectos',
            },
            {
                name: 'Hello World Cup',
                tag: 'competencia',
                description: 'Ficha técnica y detalles de la competencia anual de programación organizada por el CEII.',
                href: '/Eventos',
                cta: 'Ver evento',
            },
            {
                name: 'Sobre el CEII',
                tag: 'organización',
                description: 'Conoce la misión del centro de estudiantes y los canales directos de contacto.',
                href: '/AcercaDe',
                cta: 'Conocer equipo',
            },
        ],
    },
];

const PerspectiveHub = () => {
    const [activeId, setActiveId] = useState(PERSPECTIVES[0].id);
    const current = PERSPECTIVES.find((p) => p.id === activeId) ?? PERSPECTIVES[0];

    return (
        <section className="bg-white py-16 px-4 border-b border-slate-200/80">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <span className="font-mono text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                            perspectivas // herramientas
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
                            Elige tu perspectiva en la <span className="text-emerald-600">UNET</span>
                        </h2>
                    </div>
                    <p className="text-sm sm:text-base text-slate-600 max-w-md">
                        Cada etapa requiere herramientas distintas. Selecciona tu enfoque para acceder directo a lo que necesitas.
                    </p>
                </div>

                {/* Selector de Perspectivas */}
                <div
                    role="tablist"
                    aria-label="Perspectivas estudiantiles"
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6"
                >
                    {PERSPECTIVES.map((item) => {
                        const isActive = item.id === activeId;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveId(item.id)}
                                className={`text-left px-5 py-4 rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                                    isActive
                                        ? 'bg-slate-900 text-white border-emerald-500 shadow-md shadow-emerald-500/10'
                                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40'
                                }`}
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className={`font-mono text-xs ${isActive ? 'text-emerald-400' : 'text-slate-400'}`}>
                                        {isActive ? '● activo' : '○ modo'}
                                    </span>
                                    <span className={`font-mono text-[11px] ${isActive ? 'text-cyan-400' : 'text-slate-400'}`}>
                                        {item.tools.length} herramientas
                                    </span>
                                </div>
                                <div className="font-bold text-base">{item.label}</div>
                            </button>
                        );
                    })}
                </div>

                {/* Panel de Herramientas Acopladas */}
                <div
                    key={current.id}
                    role="tabpanel"
                    className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 phase-panel-enter"
                >
                    <div className="bg-slate-900 text-slate-100 rounded-xl px-4 py-3 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border border-emerald-500/30">
                        <code className="font-mono text-xs sm:text-sm text-emerald-400">
                            {current.command}
                        </code>
                        <span className="font-mono text-xs text-slate-400">
                            {current.summary}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {current.tools.map((tool) => (
                            <a
                                key={tool.name}
                                href={tool.href}
                                className="group bg-white rounded-xl p-5 border border-slate-200 hover:border-emerald-400 transition-colors duration-200 flex flex-col justify-between shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-mono text-xs text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                                            {tool.tag}
                                        </span>
                                        <svg
                                            className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2">
                                        {tool.name}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {tool.description}
                                    </p>
                                </div>

                                <div className="mt-4 pt-3 border-t border-slate-100 font-mono text-xs font-semibold text-emerald-700 group-hover:text-emerald-800">
                                    {tool.cta}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PerspectiveHub;
