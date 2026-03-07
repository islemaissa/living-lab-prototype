"use client";

import React from "react";

interface ScenarioListProps {
  steps: string[];
}

const ScenarioList: React.FC<ScenarioListProps> = ({ steps }) => {
  return (
    <div className="mt-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-50 to-transparent dark:from-slate-900 dark:to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-slate-900 dark:bg-slate-50" />
          <h4 className="text-sm font-light tracking-wide text-slate-600 dark:text-slate-400 uppercase">
            Scénario d'usage
          </h4>
        </div>
      </div>

      {/* Steps */}
      <div className="p-8">
        <div className="space-y-6">
          {steps.map((step, idx) => (
            <div key={idx} className="flex gap-6 group">
              {/* Step number */}
              <div className="flex-shrink-0 flex items-start pt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 text-sm font-light text-slate-600 dark:text-slate-400 group-hover:border-slate-600 dark:group-hover:border-slate-500 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-all duration-300">
                  {idx + 1}
                </div>

                {/* Connector line */}
                {idx < steps.length - 1 && (
                  <div className="absolute left-[18px] top-[48px] w-0.5 h-20 bg-gradient-to-b from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900 group-hover:from-slate-400 dark:group-hover:from-slate-600 transition-colors duration-300" />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 pt-1">
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {step}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScenarioList;
