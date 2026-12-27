import { useState, useMemo, useEffect } from "react";
import plan from "../data/Pensum.json";
import HeaderSection from "./HeaderSection.jsx";

const PlanEstudiosAvanzado = () => {
    const [selectedSemestre, setSelectedSemestre] = useState(plan[0].semestre);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedMateria, setSelectedMateria] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const semestreData = plan.find((s) => s.semestre === selectedSemestre);

    const filteredMaterias = useMemo(() => {
        if (!searchTerm.trim()) return semestreData.materias;

        const q = searchTerm.toLowerCase();
        return semestreData.materias.filter((materia) =>
            materia.nombre.toLowerCase().includes(q) ||
            materia.descripcion.toLowerCase().includes(q) ||
            (materia.profesor && materia.profesor.toLowerCase().includes(q)) ||
            (materia.Codigo && materia.Codigo.toLowerCase().includes(q))
        );
    }, [semestreData.materias, searchTerm]);

    const totalUC = useMemo(() => {
        return semestreData.materias.reduce(
            (total, materia) => total + parseInt(materia.unidad_credito, 10),
            0
        );
    }, [semestreData.materias]);

    useEffect(() => {
        if (!isModalOpen) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") closeModal();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isModalOpen]);

    const openModal = (materia) => {
        setSelectedMateria(materia);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedMateria(null);
    };

    return (
        <div className="min-h-screen bg-slate-50 ceii-grid-bg py-16 px-4">
            <div className="max-w-6xl mx-auto">
                <HeaderSection
                    title="Plan de Estudios"
                    subTitle="Ingeniería Informática"
                    description="Explora las materias de cada semestre, busca por código o nombre y organiza tu trayectoria académica."
                >
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v6l9-5m-9 5l-9-5m9 5l9-5" />
                    </svg>
                </HeaderSection>

                {/* Buscador */}
                <div className="mb-6 max-w-xl mx-auto">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar materia, código o descripción..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-5 py-3.5 pl-11 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-colors bg-white text-slate-800 placeholder-slate-400 shadow-xs outline-none"
                        />
                        <svg
                            className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Selector de semestres */}
                <div className="flex justify-center mb-8 flex-wrap gap-2">
                    {plan.map((semestre) => {
                        const isActive = selectedSemestre === semestre.semestre;
                        return (
                            <button
                                key={semestre.semestre}
                                type="button"
                                className={`px-4 py-2.5 rounded-xl font-mono text-sm font-semibold transition-colors duration-200 border cursor-pointer ${
                                    isActive
                                        ? "bg-slate-900 text-emerald-400 border-emerald-500 shadow-sm"
                                        : "bg-white text-slate-700 hover:bg-emerald-50/60 border-slate-200 hover:border-emerald-300"
                                }`}
                                onClick={() => {
                                    setSelectedSemestre(semestre.semestre);
                                    setSearchTerm("");
                                }}
                            >
                                {semestre.semestre}
                            </button>
                        );
                    })}
                </div>

                {/* Resumen del semestre */}
                <div
                    key={`summary-${selectedSemestre}`}
                    className="bg-slate-900 text-slate-100 rounded-2xl p-5 mb-8 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 phase-panel-enter"
                >
                    <div>
                        <span className="font-mono text-xs text-emerald-400">
                            ceii@unet:~$ pensum --semestre "{selectedSemestre}"
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                            Semestre {selectedSemestre}
                        </h2>
                    </div>
                    <div className="flex flex-wrap gap-4 font-mono text-sm">
                        <span className="bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700 text-slate-200">
                            <strong className="text-emerald-400">{filteredMaterias.length}</strong> materias
                        </span>
                        <span className="bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700 text-slate-200">
                            <strong className="text-cyan-400">{totalUC}</strong> UC totales
                        </span>
                    </div>
                </div>

                {/* Grid de materias */}
                {filteredMaterias.length > 0 ? (
                    <div
                        key={`grid-${selectedSemestre}-${searchTerm}`}
                        className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 phase-panel-enter"
                    >
                        {filteredMaterias.map((materia, index) => (
                            <article
                                key={`${selectedSemestre}-${materia.nombre}-${index}`}
                                className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-400 transition-colors duration-200 cursor-pointer group flex flex-col shadow-xs"
                                onClick={() => openModal(materia)}
                            >
                                <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
                                    <span className="font-mono text-xs text-slate-500">
                                        {materia.Codigo || "UNET"}
                                    </span>
                                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-md font-mono text-xs font-semibold">
                                        {materia.unidad_credito} UC
                                    </span>
                                </div>
                                <div className="grow">
                                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-2">
                                        {materia.nombre}
                                    </h3>
                                    <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                                        {materia.descripcion}
                                    </p>
                                </div>
                                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700 group-hover:text-emerald-800">
                                    <span>Ver detalles</span>
                                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-14 bg-white rounded-2xl border border-slate-200">
                        <p className="text-slate-700 text-base font-semibold mb-1">
                            No se encontraron materias
                        </p>
                        <p className="text-slate-500 text-sm">
                            Prueba con otro código, nombre o cambia de semestre.
                        </p>
                    </div>
                )}

                {/* Modal de detalle */}
                {isModalOpen && selectedMateria && (
                    <div
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
                        role="dialog"
                        aria-modal="true"
                        onClick={closeModal}
                    >
                        <div
                            className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden phase-panel-enter"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-500/30">
                                <div className="flex items-center gap-3 min-w-0">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                                    <span className="font-mono text-xs text-emerald-400 truncate">
                                        {selectedMateria.Codigo || "MATERIA"} • {selectedMateria.unidad_credito} UC
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                                    aria-label="Cerrar"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="p-6 sm:p-8 space-y-4">
                                <h2 className="text-2xl font-bold text-slate-900">
                                    {selectedMateria.nombre}
                                </h2>
                                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                                    {selectedMateria.descripcion}
                                </p>
                            </div>

                            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
                                <span className="font-mono text-xs text-slate-500">Esc para cerrar</span>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-colors cursor-pointer"
                                >
                                    Cerrar
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PlanEstudiosAvanzado;
