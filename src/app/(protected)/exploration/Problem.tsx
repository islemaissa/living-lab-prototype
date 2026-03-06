'use client'

import { AlertCircle } from 'lucide-react'

export default function Problem({ problem }: any) {
  if (!problem) return null

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card rounded-xl p-8 border border-border shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 p-2 text-white">
              <AlertCircle className="w-full h-full" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Insight identifié
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {problem}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
