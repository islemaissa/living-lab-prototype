'use client'

import { Zap, MapPin, Camera, MessageSquare } from 'lucide-react'

interface MethodSelectorProps {
  onSelect: (method: string) => void
}

const methods = [
  {
    id: 'EGO',
    label: 'Cartographie EGO',
    description: 'Mappez les acteurs et les relations autour de votre projet',
    icon: MapPin,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'Photovoice',
    label: 'Photovoice',
    description: 'Capturez la réalité par des images narratives',
    icon: Camera,
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'Interview',
    label: 'Entretien',
    description: 'Collectez des insights par questionnaire structuré',
    icon: MessageSquare,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'Vocal',
    label: 'Dictée Vocal',
    description: 'Enregistrez vos observations en temps réel',
    icon: Zap,
    color: 'from-violet-500 to-purple-500',
  },
]

export default function MethodSelector({ onSelect }: MethodSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-light text-foreground mb-2">
          <span className="font-semibold">Choisissez votre méthode</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Sélectionnez la méthode de collecte de données qui correspond le mieux à votre contexte et vos besoins
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {methods.map((method) => {
          const Icon = method.icon
          return (
            <button
              key={method.id}
              onClick={() => onSelect(method.id)}
              className="group relative overflow-hidden bg-card rounded-2xl p-6 border border-border hover:border-accent transition-all duration-300 text-left hover:shadow-xl hover:scale-105"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10 flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} p-3 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-full h-full" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                    {method.label}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {method.description}
                  </p>
                </div>

                <div className="flex-shrink-0 text-muted-foreground group-hover:text-accent transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
