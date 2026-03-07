"use client";

import React from "react";

interface WireframeLayoutProps {
  title: string;
  wireframes: {
    name: string;
    sections: {
      height: "sm" | "md" | "lg";
      label: string;
      type: "header" | "content" | "sidebar" | "footer" | "action";
    }[];
  }[];
}

const WireframeLayout: React.FC<WireframeLayoutProps> = ({ title, wireframes }) => {
  const getHeightClass = (height: "sm" | "md" | "lg") => {
    const heights = {
      sm: "h-12",
      md: "h-20",
      lg: "h-32",
    };
    return heights[height];
  };

  const getColorClass = (type: string) => {
    const colors: Record<string, string> = {
      header: "bg-slate-700 dark:bg-slate-800",
      sidebar: "bg-slate-100 dark:bg-slate-800",
      content: "bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-700",
      action: "bg-blue-100 dark:bg-blue-950 border border-blue-300 dark:border-blue-700",
      footer: "bg-slate-600 dark:bg-slate-800",
    };
    return colors[type] || "bg-slate-100 dark:bg-slate-900";
  };

  const getTextColorClass = (type: string) => {
    const colors: Record<string, string> = {
      header: "text-white dark:text-slate-100",
      sidebar: "text-slate-700 dark:text-slate-300",
      content: "text-slate-600 dark:text-slate-400",
      action: "text-blue-700 dark:text-blue-300",
      footer: "text-slate-50 dark:text-slate-200",
    };
    return colors[type] || "text-slate-600 dark:text-slate-400";
  };

  return (
    <div className="space-y-12">
      <div>
        <p className="text-xs font-light tracking-widest text-slate-600 dark:text-slate-400 uppercase mb-6">
          {title}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {wireframes.map((wf, wfIdx) => (
            <div
              key={wfIdx}
              className="space-y-4 p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
            >
              {/* Wireframe title */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-slate-900 dark:bg-slate-50" />
                <h4 className="text-sm font-light text-slate-900 dark:text-slate-50">
                  {wf.name}
                </h4>
              </div>

              {/* Wireframe preview */}
              <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-3 space-y-2">
                {wf.sections.map((section, sIdx) => (
                  <div
                    key={sIdx}
                    className={`${getHeightClass(section.height)} ${getColorClass(
                      section.type
                    )} rounded flex items-center justify-center transition-all duration-300 hover:shadow-md`}
                  >
                    <span className={`text-xs font-light tracking-wide ${getTextColorClass(section.type)}`}>
                      {section.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WireframeLayout;
