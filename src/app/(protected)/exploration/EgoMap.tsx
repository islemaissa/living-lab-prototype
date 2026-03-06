'use client'

import { Network } from 'lucide-react'

export default function EgoMap({ actors }: any) {
  if (actors.length === 0) return null

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        {/* En-tête */}
        <div className="flex items-center gap-3 px-8 py-6 border-b border-border bg-secondary/30">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 p-2 text-white">
            <Network className="w-full h-full" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Cartographie des acteurs
            </h2>
            <p className="text-xs text-muted-foreground">
              Votre écosystème de projet
            </p>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Actor Central (EGO) */}
            <div className="md:col-span-2 lg:col-span-3 mb-8">
              <div className="flex justify-center">
                <div className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white rounded-2xl px-8 py-4 font-semibold shadow-lg">
                  🎯 Projet / Association
                </div>
              </div>
            </div>

            {/* Actors */}
            {actors.map((actor: any, index: number) => (
              <div
                key={index}
                className="group bg-secondary/30 rounded-xl p-6 border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center font-semibold text-sm group-hover:scale-110 transition-transform">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                      {actor.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {actor.role}
                    </p>
                  </div>
                </div>

                {/* Ligne de connexion visuelle */}
                <div className="mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                  ↔️ Connecté au projet
                </div>
              </div>
            ))}
          </div>

          {/* Légende */}
          <div className="mt-8 pt-6 border-t border-border text-xs text-muted-foreground text-center">
            <p>Vous avez identifié {actors.length} acteur{actors.length > 1 ? 's' : ''} clé{actors.length > 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
