'use client'

import { useState } from 'react'
import { CheckCircle, MapPin } from 'lucide-react'

export default function EgoForm({ setActors, setPersona, setProblem }: any) {
  const [experience, setExperience] = useState('')
  const [goal, setGoal] = useState('')
  const [opportunity, setOpportunity] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (!experience || !goal || !opportunity) {
      alert('Veuillez compléter tous les champs')
      return
    }

    setIsProcessing(true)

    setTimeout(() => {
      const actors = [
        { name: 'Mairie', role: 'Support' },
        { name: 'Association locale', role: 'Accompagnement' },
        { name: 'Citoyens', role: 'Utilisateurs' },
      ]
      setActors(actors)
      setPersona({ name: 'Utilisateur type', experience, goal, opportunity })
      setProblem(`Problématique détectée : ${opportunity}`)
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* En-tête du formulaire */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 p-2 text-white">
            <MapPin className="w-full h-full" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Cartographie EGO
            </h2>
            <p className="text-sm text-muted-foreground">
              Décrivez le contexte et les acteurs de votre projet
            </p>
          </div>
        </div>

        {/* Champ Experience */}
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
          <label className="block">
            <div className="mb-3">
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                📖 Votre expérience
              </span>
              <p className="text-xs text-muted-foreground mt-1">
                Décrivez votre parcours et votre contexte
              </p>
            </div>
            <textarea
              placeholder="Ex: J'ai participé à plusieurs initiatives locales depuis 5 ans..."
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full h-24 p-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground placeholder:text-muted-foreground resize-none"
            />
          </label>
        </div>

        {/* Champ Goal */}
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
          <label className="block">
            <div className="mb-3">
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                🎯 Votre objectif
              </span>
              <p className="text-xs text-muted-foreground mt-1">
                Quel est votre but avec ce projet ?
              </p>
            </div>
            <textarea
              placeholder="Ex: Améliorer la qualité de vie dans le quartier..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full h-24 p-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground placeholder:text-muted-foreground resize-none"
            />
          </label>
        </div>

        {/* Champ Opportunity */}
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
          <label className="block">
            <div className="mb-3">
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                💡 Les opportunités
              </span>
              <p className="text-xs text-muted-foreground mt-1">
                Quelles sont les opportunités identifiées ?
              </p>
            </div>
            <textarea
              placeholder="Ex: Créer un espace de collaboration entre les habitants..."
              value={opportunity}
              onChange={(e) => setOpportunity(e.target.value)}
              className="w-full h-24 p-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground placeholder:text-muted-foreground resize-none"
            />
          </label>
        </div>

        {/* Bouton soumettre */}
        <button
          type="submit"
          disabled={isProcessing}
          className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 disabled:bg-muted text-primary-foreground rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent" />
              Analyse en cours...
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" />
              Générer la cartographie
            </>
          )}
        </button>
      </form>
    </div>
  )
}
