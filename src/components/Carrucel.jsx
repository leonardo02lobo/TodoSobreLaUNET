import { useState } from 'react';

const ProyectosCarousel = ({ proyectos }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [failedImages, setFailedImages] = useState({});

    const nextProject = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === proyectos.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevProject = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? proyectos.length - 1 : prevIndex - 1
        );
    };

    const goToProject = (index) => {
        setCurrentIndex(index);
    };

    if (!proyectos || proyectos.length === 0) {
        return (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <p className="text-slate-700 text-base font-semibold mb-1">No hay proyectos disponibles</p>
                <p className="text-slate-500 text-sm">Vuelve pronto para ver nuevos proyectos</p>
            </div>
        );
    }

    const proyecto = proyectos[currentIndex];
    const imageFailed = Boolean(!proyecto.imagen || failedImages[proyecto.imagen]);

    const projectHeader = (
        <div className="flex flex-row items-center justify-between gap-4 mb-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                {proyecto.nombre}
            </h2>
            {proyecto.icono && (
                <img
                    key={proyecto.icono}
                    src={proyecto.icono}
                    alt={proyecto.nombre}
                    className="w-12 h-12 object-contain rounded-lg shrink-0"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none';
                    }}
                />
            )}
        </div>
    );

    return (
        <div className="relative max-w-6xl mx-auto">
            <div
                key={`project-${currentIndex}`}
                className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 border border-slate-200 shadow-xs phase-panel-enter"
            >
                {/* Columna izquierda */}
                <div className="flex flex-col justify-between">
                    <div>
                        <div className="mb-3">
                            <span className="font-mono text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                                proyecto {currentIndex + 1} / {proyectos.length}
                            </span>
                        </div>
                        {proyecto.enlace ? (
                            <a href={proyecto.enlace} target="_blank" rel="noopener noreferrer" className="group block">
                                {projectHeader}
                            </a>
                        ) : (
                            projectHeader
                        )}
                        <p className="text-base text-slate-600 mb-6 leading-relaxed">
                            {proyecto.descripcion}
                        </p>
                    </div>

                    <div className="w-full aspect-video bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center">
                        {imageFailed ? (
                            <div className="flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                                <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span className="text-xs font-mono">Imagen no disponible</span>
                            </div>
                        ) : (
                            <img
                                key={proyecto.imagen}
                                src={proyecto.imagen}
                                alt={proyecto.nombre}
                                className="w-full h-full object-contain"
                                loading="lazy"
                                onError={() => {
                                    setFailedImages((prev) => ({ ...prev, [proyecto.imagen]: true }));
                                }}
                            />
                        )}
                    </div>
                </div>

                {/* Columna derecha */}
                <div className="flex flex-col justify-between gap-4">
                    <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                            Ficha Técnica
                        </h3>

                        <div className="space-y-3 text-sm text-slate-600">
                            <div>
                                <span className="font-mono text-xs text-slate-400 block">Materia</span>
                                <span className="font-semibold text-slate-800">{proyecto.materia}</span>
                            </div>
                            <div>
                                <span className="font-mono text-xs text-slate-400 block">Tipo</span>
                                <span className="font-semibold text-slate-800">{proyecto.tipo || "Proyecto académico"}</span>
                            </div>
                            <div>
                                <span className="font-mono text-xs text-slate-400 block">Estado</span>
                                <span className="font-semibold text-emerald-700">{proyecto.estado || "Completado"}</span>
                            </div>
                            {proyecto.periodo && (
                                <div>
                                    <span className="font-mono text-xs text-slate-400 block">Periodo</span>
                                    <span className="font-semibold text-slate-800">{proyecto.periodo}</span>
                                </div>
                            )}
                            {proyecto.link && (
                                <div className="pt-2">
                                    <a
                                        href={proyecto.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
                                    >
                                        <span>Abrir proyecto</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-slate-900 text-slate-100 rounded-xl p-5 border border-emerald-500/30">
                        <h3 className="font-mono text-xs text-emerald-400 mb-3">
                            $ stack --tecnologias
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {proyecto.tecnologias && proyecto.tecnologias.map((tech, index) => (
                                <span
                                    key={index}
                                    className="bg-slate-800 px-3 py-1 rounded-lg font-mono text-xs text-cyan-300 border border-slate-700"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                            <div className="text-xl font-extrabold font-mono text-emerald-700">
                                {proyecto.estadisticas?.participantes || "N/A"}
                            </div>
                            <div className="text-xs font-medium text-emerald-900">Participante(s)</div>
                        </div>
                        <div className="bg-slate-100 rounded-xl p-4 border border-slate-200">
                            <div className="text-xl font-extrabold font-mono text-slate-800">
                                {proyecto.estadisticas?.duracion || "N/A"}
                            </div>
                            <div className="text-xs font-medium text-slate-600">Duración</div>
                        </div>
                    </div>
                </div>
            </div>

            {proyectos.length > 1 && (
                <div className="flex flex-wrap justify-between items-center gap-4 mt-6">
                    <button
                        type="button"
                        onClick={prevProject}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl border border-slate-200 hover:border-emerald-400 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span>Anterior</span>
                    </button>

                    <div className="flex gap-2">
                        {proyectos.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                aria-label={`Proyecto ${index + 1}`}
                                onClick={() => goToProject(index)}
                                className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                                    index === currentIndex
                                        ? 'w-7 bg-emerald-600'
                                        : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={nextProject}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-xl border border-slate-200 hover:border-emerald-400 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
                    >
                        <span>Siguiente</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProyectosCarousel;
