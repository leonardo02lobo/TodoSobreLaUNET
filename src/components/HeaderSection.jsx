import React from 'react';

const HeaderSection = ({ title, subTitle, description, children }) => {
    return (
        <div className="mb-12 phase-panel-enter">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-linear-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-sm shadow-emerald-500/20 shrink-0 mt-1">
                        {children}
                    </div>
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                            {title}{' '}
                            <span className="text-emerald-600">
                                {subTitle}
                            </span>
                        </h1>
                        <p className="text-base sm:text-lg text-slate-600 mt-2 max-w-2xl leading-relaxed">
                            {description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeaderSection;
