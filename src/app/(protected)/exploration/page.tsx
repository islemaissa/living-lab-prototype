'use client'

import { useState } from 'react'
import EgoForm from './EgoForm'
import InterviewForm from './InterviewForm'
import PhotovoiceForm from './PhotovoiceForm'
import VoiceForm from './VoiceForm'
import EgoMap from './EgoMap'
import Personas from './Personas'
import Problem from './Problem'
import MethodSelector from './MethodSelector'
import { ArrowLeft, Zap } from 'lucide-react'

export default function ExplorationPage() {
  const [method, setMethod] = useState<string>('')
  const [actors, setActors] = useState<any[]>([])
  const [persona, setPersona] = useState<any>(null)
  const [problem, setProblem] = useState('')

  const handleReset = () => {
    setMethod('')
    setActors([])
    setPersona(null)
    setProblem('')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 flex items-center justify-between">
          {method && (
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary/50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>
          )}
        </div>
     

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!method ? (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full mb-6">
                <span className="text-xs font-semibold text-accent uppercase tracking-wide">
                  Phase 1 : Exploration
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">
                Commençons l'exploration
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choisissez votre méthode de collecte de données pour explorer la réalité et identifier des opportunités
              </p>
            </div>

            {/* Method Selector */}
            <MethodSelector onSelect={setMethod} />
          </div>
        ) : (
          <div className="space-y-12">
            {/* Form Section */}
            <div className="bg-card rounded-3xl p-8 md:p-12 shadow-sm border border-border">
              {method === 'EGO' && (
                <EgoForm
                  setActors={setActors}
                  setPersona={setPersona}
                  setProblem={setProblem}
                />
              )}
              {method === 'Photovoice' && (
                <PhotovoiceForm
                  setActors={setActors}
                  setPersona={setPersona}
                  setProblem={setProblem}
                />
              )}
              {method === 'Interview' && (
                <InterviewForm
                  setActors={setActors}
                  setPersona={setPersona}
                  setProblem={setProblem}
                />
              )}
              {method === 'Vocal' && (
                <VoiceForm
                  setActors={setActors}
                  setPersona={setPersona}
                  setProblem={setProblem}
                />
              )}
            </div>

            {/* Résultats */}
            <div className="space-y-8">
              {actors.length > 0 && <EgoMap actors={actors} />}
              {persona && <Personas persona={persona} />}
              {problem && <Problem problem={problem} />}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm text-muted-foreground">
          <p>Living Lab © 2026 — Plateforme de co-création participative</p>
        </div>
      </footer>
    </div>
  )
}
