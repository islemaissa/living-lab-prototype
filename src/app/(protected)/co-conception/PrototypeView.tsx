"use client";

import React from "react";

interface PrototypeViewProps {
  title: string;
  features: string[];
}

const PrototypeView: React.FC<PrototypeViewProps> = ({ title, features }) => {
  return (
    <div className="mt-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-2 h-2 rounded-full bg-slate-900 dark:bg-slate-50" />
          <h4 className="text-sm font-light tracking-wide text-slate-600 dark:text-slate-400 uppercase">
            Prototype Basse Fidélité
          </h4>
        </div>
        <h3 className="text-lg font-light text-slate-900 dark:text-slate-50 mt-2">
          {title}
        </h3>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="group relative p-6 bg-white dark:bg-slate-900/50 rounded-md border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md"
            >
              {/* Accent corner */}
              <div className="absolute top-0 right-0 w-0.5 h-0.5 bg-slate-900 dark:bg-slate-50 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed block">
                {f}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrototypeView;
