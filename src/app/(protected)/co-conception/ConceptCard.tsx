"use client";

import React from "react";

interface ConceptCardProps {
  title: string;
  description: string;
  features: string[];
}

const ConceptCard: React.FC<ConceptCardProps> = ({ title, description, features }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700">
      {/* Gradient accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-slate-900 to-slate-600 dark:from-blue-400 dark:to-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="p-8">
        {/* Title */}
        <h3 className="text-xl font-light tracking-tight text-slate-900 dark:text-slate-50 mb-3 group-hover:text-slate-700 dark:group-hover:text-slate-100 transition-colors">
          {title}
        </h3>

        {/* Divider */}
        <div className="w-8 h-0.5 bg-slate-300 dark:bg-slate-700 mb-4 group-hover:w-12 transition-all duration-300" />

        {/* Description */}
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
          {description}
        </p>

        {/* Features */}
        <div className="space-y-2">
          {features.map((f, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 flex-shrink-0 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500" />
              </span>
              <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {f}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConceptCard;
