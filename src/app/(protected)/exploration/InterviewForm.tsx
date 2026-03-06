'use client'

import { useState } from 'react'
import { CheckCircle, MessageSquare } from 'lucide-react'

const questions = [
  {
    id: 'q1',
    label: 'Décrivez une journée typique',
    placeholder: 'Comment se déroule normalement une journée pour vous ?',
  },
  {
    id: 'q2',
    label: "Qu'est-ce qui vous a frustré ?",
    placeholder: 'Quels sont les principaux obstacles ou frustrations que vous rencontrez ?',
  },
  {
    id: 'q3',
    label: 'Comment avez-vous contourné le problème ?',
    placeholder: 'Quelles solutions avez-vous mises en place pour résoudre les problèmes ?',
  },
  {
    id: 'q4',
    label: 'Si vous pouviez changer une chose',
    placeholder: 'Si vous aviez un pouvoir magique, qu\'amélioreriez-vous en premier ?',
  },
]

export default function InterviewForm({ setActors, setPersona, setProblem }: any) {
  const [answers, setAnswers] = useState({
    q1: '',
    q2: '',
    q3: '',
    q4: '',
  })
  const [isProcessing, setIsProcessing] = useState(false)

  const handleChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }))
  }

  const isComplete = Object.values(answers).every((v) => v.trim() !== '')

  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (!isComplete) {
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
      setPersona({
        name: 'Utilisateur type',
        ...answers,
      })
      setProblem(
        `Problématique identifiée : ${answers.q2}. Solution possible : ${answers.q4}`
      )
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* En-tête du formulaire */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 p-2 text-white">
            <MessageSquare className="w-full h-full" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Entretien structuré
            </h2>
            <p className="text-sm text-muted-foreground">
              Partagez votre expérience et vos insights
            </p>
          </div>
        </div>

        {/* Questions */}
        {questions.map((question, index) => (
          <div key={question.id} className="bg-card rounded-2xl p-8 shadow-sm border border-border">
            <label className="block">
              <div className="mb-4 flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <span className="text-lg font-semibold text-foreground block">
                    {question.label}
                  </span>
                </div>
              </div>

              <textarea
                placeholder={question.placeholder}
                value={answers[question.id as keyof typeof answers]}
                onChange={(e) => handleChange(question.id, e.target.value)}
                className="w-full h-28 p-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground placeholder:text-muted-foreground resize-none"
              />
            </label>

            {/* Indicateur de progression */}
            <div className="mt-3 text-xs text-muted-foreground">
              {answers[question.id as keyof typeof answers].length} caractères
            </div>
          </div>
        ))}

        {/* Résumé du formulaire */}
        <div className="bg-secondary/30 rounded-2xl p-6 border border-border">
          <p className="text-sm text-muted-foreground text-center">
            Vous avez répondu à{' '}
            <span className="font-semibold text-foreground">
              {Object.values(answers).filter((v) => v.trim() !== '').length}/
              {questions.length}
            </span>{' '}
            questions
          </p>
        </div>

        {/* Bouton soumettre */}
        <button
          type="submit"
          disabled={!isComplete || isProcessing}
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
              Soumettre mes réponses
            </>
          )}
        </button>
      </form>
    </div>
  )
}
