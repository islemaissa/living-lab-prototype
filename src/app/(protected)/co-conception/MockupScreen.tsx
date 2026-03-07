"use client";

import React from "react";

interface MockupScreenProps {
  title: string;
  sections: {
    label: string;
    content: string;
  }[];
  colorTheme?: "blue" | "purple" | "emerald" | "slate";
}

const MockupScreen: React.FC<MockupScreenProps> = ({
  title,
  sections,
  colorTheme = "slate",
}) => {
  const themeColors = {
    blue: { bg: "bg-blue-500", light: "bg-blue-50 dark:bg-blue-950", border: "border-blue-200 dark:border-blue-800" },
    purple: { bg: "bg-purple-500", light: "bg-purple-50 dark:bg-purple-950", border: "border-purple-200 dark:border-purple-800" },
    emerald: { bg: "bg-emerald-500", light: "bg-emerald-50 dark:bg-emerald-950", border: "border-emerald-200 dark:border-emerald-800" },
    slate: { bg: "bg-slate-700", light: "bg-slate-50 dark:bg-slate-950", border: "border-slate-200 dark:border-slate-800" },
  };

  const theme = themeColors[colorTheme];

  return (
    <div className="relative">
      {/* Device frame - Desktop */}
      <div className="relative rounded-2xl overflow-hidden border-[12px] border-slate-800 dark:border-slate-900 bg-slate-900 shadow-2xl">
        {/* Screen notch/bezel effect */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-slate-900 to-transparent z-10 rounded-b-2xl flex items-center justify-center">
          <div className="w-32 h-1 bg-slate-700 rounded-full" />
        </div>

        {/* Screen content */}
        <div className={`${theme.light} min-h-[500px] pt-12`}>
          {/* Header bar */}
          <div className={`${theme.bg} text-white px-8 py-6 flex items-center justify-between`}>
            <div>
              <p className="text-xs font-light tracking-widest uppercase opacity-80">
                Maquette Visuelle
              </p>
              <h3 className="text-2xl font-light tracking-tight mt-1">{title}</h3>
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <div className="w-3 h-3 rounded-full bg-white/20" />
              <div className="w-3 h-3 rounded-full bg-white/10" />
            </div>
          </div>

          {/* Content sections */}
          <div className="p-8 space-y-6">
            {sections.map((section, idx) => (
              <div key={idx} className="space-y-2">
                {/* Section label */}
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${theme.bg}`} />
                  <p className="text-xs font-light tracking-widest text-slate-600 dark:text-slate-400 uppercase">
                    {section.label}
                  </p>
                </div>

                {/* Section content box */}
                <div className={`rounded-lg border-2 ${theme.border} p-6 bg-white dark:bg-slate-900 space-y-4`}>
                  <div className="space-y-3">
                    {section.content.split("\n").map((line, i) => (
                      <div key={i} className="space-y-1">
                        {line.startsWith("•") ? (
                          <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                            <span className="text-sm mt-1">•</span>
                            <span>{line.replace("•", "").trim()}</span>
                          </div>
                        ) : (
                          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                            {line}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer bar */}
          <div className="border-t border-slate-200 dark:border-slate-800 px-8 py-4 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-light">
            <span>Prototype • Design System</span>
            <span>v1.0</span>
          </div>
        </div>
      </div>

      {/* Device shadow */}
      <div className="absolute inset-0 rounded-2xl border border-slate-800 dark:border-slate-700 pointer-events-none opacity-50" />
    </div>
  );
};

export default MockupScreen;
