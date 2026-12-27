import { useState, useEffect } from 'react';

const Card = ({
    title,
    content,
    depa = false,
    hora,
    dias,
    correo,
    jefe_departamento
}) => {
    const [showModal, setShowModal] = useState(false);
    const [copied, setCopied] = useState(false);

    const hasOverflow = Boolean(content && content.length > 130);
    const truncatedContent = hasOverflow ? `${content.substring(0, 130)}...` : content;

    useEffect(() => {
        if (!showModal) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setShowModal(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [showModal]);

    const handleCopyEmail = async (e) => {
        e.stopPropagation();
        if (!correo) return;
        try {
            await navigator.clipboard.writeText(correo);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Fallback silencioso si el navegador bloquea clipboard
        }
    };

    return (
        <>
            <article
                className={`bg-white rounded-2xl p-6 border border-slate-200 hover:border-emerald-400 transition-colors duration-200 group flex flex-col min-h-[260px] w-full shadow-xs ${
                    hasOverflow && !depa ? 'cursor-pointer' : ''
                }`}
                onClick={() => {
                    if (hasOverflow && !depa) setShowModal(true);
                }}
            >
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                    <span className="font-mono text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/80">
                        {depa ? 'departamento' : 'normativa'}
                    </span>
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                </div>

                <h2 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {title}
                </h2>

                <div className="grow flex flex-col justify-between">
                    {depa ? (
                        <div className="text-slate-600 text-sm space-y-2.5 w-full">
                            <div className="flex items-start gap-2">
                                <span className="font-mono text-xs text-slate-400 shrink-0 mt-0.5">Jefe:</span>
                                <span className="text-slate-800 font-medium">{jefe_departamento}</span>
                            </div>
                            <div className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/80">
                                <span className="font-mono text-xs text-slate-700 truncate">{correo}</span>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="font-mono text-xs font-semibold text-emerald-700 hover:text-emerald-800 shrink-0 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 cursor-pointer"
                                >
                                    {copied ? 'Copiado ✓' : 'Copiar'}
                                </button>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="font-mono text-xs text-slate-400 shrink-0 mt-0.5">Días:</span>
                                <span className="text-slate-700">{dias}</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <span className="font-mono text-xs text-slate-400 shrink-0 mt-0.5">Horario:</span>
                                <span className="text-slate-700">{hora}</span>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col justify-between grow">
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {truncatedContent}
                            </p>
                            {hasOverflow && (
                                <div className="mt-4 pt-3 border-t border-slate-100">
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowModal(true);
                                        }}
                                        className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold text-sm cursor-pointer"
                                    >
                                        <span>Leer documento</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </article>

            {showModal && (
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="doc-modal-title"
                    onClick={() => setShowModal(false)}
                >
                    <div
                        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden phase-panel-enter"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-slate-900 text-slate-100 px-6 py-4 flex items-center justify-between border-b border-emerald-500/30">
                            <div className="flex items-center gap-3 min-w-0">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                                <h3 id="doc-modal-title" className="text-base sm:text-lg font-bold text-white truncate">
                                    {title}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                                aria-label="Cerrar modal"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="p-6 sm:p-8 overflow-y-auto grow">
                            <p className="text-slate-700 leading-relaxed whitespace-pre-line text-base">
                                {content}
                            </p>
                        </div>

                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
                            <span className="font-mono text-xs text-slate-500">Esc para cerrar</span>
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-colors cursor-pointer"
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Card;
