'use client'

import { User, Clock, Target, Lightbulb } from 'lucide-react'

export default function Personas({ persona }: any) {
  if (!persona) return null

  const fields = [
    { key: 'experience', label: 'Expérience', icon: User, color: 'from-blue-500 to-cyan-500' },
    { key: 'goal', label: 'Objectif', icon: Target, color: 'from-emerald-500 to-teal-500' },
    { key: 'opportunity', label: 'Opportunité', icon: Lightbulb, color: 'from-amber-500 to-orange-500' },
    { key: 'duration', label: 'Durée', icon: Clock, color: 'from-violet-500 to-purple-500' },
  ]

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-8">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white">
            <User className="w-6 h-6" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Profil généré</h2>
          <p className="text-sm text-muted-foreground">{persona.name}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => {
          const Icon = field.icon
          const value = persona[field.key]
          if (!value) return null

          return (
            <div
              key={field.key}
              className="bg-card rounded-xl p-6 border border-border hover:border-accent transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${field.color} p-2 text-white group-hover:scale-110 transition-transform`}>
                  <Icon className="w-full h-full" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {field.label}
                  </p>
                  <p className="text-foreground mt-2 text-sm leading-relaxed">
                    {value}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
