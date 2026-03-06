'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Mic, Plus, X } from 'lucide-react'

export interface UserInterview {
  id: string
  name: string
  response: string
  voiceRecorded?: boolean
  timestamp: Date
}

interface Props {
  recordings: UserInterview[]
  addInterview: (interview: Omit<UserInterview, 'id' | 'timestamp'>) => void
  removeInterview: (id: string) => void
}

export default function InterviewsTab({ recordings, addInterview, removeInterview }: Props) {
  const [interviewName, setInterviewName] = useState('')
  const [interviewResponse, setInterviewResponse] = useState('')

  const handleAdd = () => {
    if (!interviewName.trim() || !interviewResponse.trim()) return
    addInterview({ name: interviewName, response: interviewResponse })
    setInterviewName('')
    setInterviewResponse('')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="p-8 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Entretiens Utilisateurs</h2>
          <p className="text-slate-600 mb-6">Recueillez les expériences, besoins et frustrations des utilisateurs en profondeur.</p>

          <div className="space-y-4">
            <div>
              <Label className="text-sm font-semibold text-slate-700 mb-2 block">Nom du participant</Label>
              <Input
                placeholder="Ex: Jean Dupont"
                value={interviewName}
                onChange={(e) => setInterviewName(e.target.value)}
                className="border-slate-300"
              />
            </div>

            <div>
              <Label className="text-sm font-semibold text-slate-700 mb-2 block flex items-center justify-between">
                Réponse à l'entretien
                <button className="text-blue-600 hover:text-blue-700 flex items-center gap-2 text-xs font-medium">
                  <Mic className="w-3 h-3" /> Enregistrer
                </button>
              </Label>
              <Textarea
                placeholder="Décrivez en détail les réponses de l'utilisateur..."
                value={interviewResponse}
                onChange={(e) => setInterviewResponse(e.target.value)}
                className="min-h-24 border-slate-300"
              />
            </div>

            <Button onClick={handleAdd} className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900">
              <Plus className="w-4 h-4 mr-2" /> Ajouter l'entretien
            </Button>
          </div>
        </Card>
      </div>

      {/* List */}
      <div className="lg:col-span-1">
        <Card className="p-6 border border-slate-200">
          <h3 className="font-bold text-slate-900 mb-4">Entretiens collectés ({recordings.length})</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {recordings.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">Aucun entretien collecté</p>
            ) : (
              recordings.map((interview) => (
                <div key={interview.id} className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-slate-900 truncate">{interview.name}</p>
                    <p className="text-xs text-slate-600 line-clamp-2">{interview.response}</p>
                  </div>
                  <button onClick={() => removeInterview(interview.id)} className="text-slate-400 hover:text-red-600 flex-shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}