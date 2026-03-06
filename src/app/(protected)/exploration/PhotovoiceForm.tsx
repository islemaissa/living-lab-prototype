'use client'

import { useState } from 'react'
import { CheckCircle, Camera, X } from 'lucide-react'
import Image from 'next/image'

export default function PhotovoiceForm({ setActors, setPersona, setProblem }: any) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>('')
  const [caption, setCaption] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFileChange = (e: any) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(event.target?.result as string)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const clearFile = () => {
    setFile(null)
    setPreview('')
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (!file || !caption) {
      alert('Veuillez sélectionner une photo et ajouter une description')
      return
    }

    setIsProcessing(true)

    setTimeout(() => {
      const actors = [
        { name: 'Mairie', role: 'Responsable infrastructure' },
        { name: 'Citoyens', role: 'Impactés' },
        { name: 'Association locale', role: 'Support' },
      ]
      setActors(actors)
      setPersona({
        name: 'Contributeur photovoice',
        photo: file.name,
        caption,
      })
      setProblem(`Problème observé : ${caption}`)
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* En-tête du formulaire */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 p-2 text-white">
            <Camera className="w-full h-full" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Photovoice
            </h2>
            <p className="text-sm text-muted-foreground">
              Capturez et racontez vos observations
            </p>
          </div>
        </div>

        {/* Zone de téléchargement de photo */}
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
          {!preview ? (
            <label className="cursor-pointer group">
              <div className="relative border-2 border-dashed border-border group-hover:border-accent rounded-2xl p-12 text-center transition-all duration-300 hover:bg-secondary/30">
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.heic,.gif,.webp"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 p-3 text-white group-hover:scale-110 transition-transform">
                  <Camera className="w-full h-full" />
                </div>

                <p className="text-lg font-semibold text-foreground mb-2">
                  Téléchargez votre photo
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  ou glissez-la ici
                </p>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, GIF, WebP jusqu'à 10MB
                </p>
              </div>
            </label>
          ) : (
            <div className="space-y-4">
              <div className="relative bg-secondary/30 rounded-xl overflow-hidden">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-80 object-cover"
                />
                <button
                  type="button"
                  onClick={clearFile}
                  className="absolute top-3 right-3 p-2 bg-destructive hover:bg-destructive/90 text-white rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                {file?.name}
              </p>
            </div>
          )}
        </div>

        {/* Champ légende narrative */}
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
          <label className="block">
            <div className="mb-3">
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                ✍️ Légende narrative
              </span>
              <p className="text-xs text-muted-foreground mt-1">
                Décrivez ce que vous voyez, ce que cela signifie pour vous
              </p>
            </div>
            <textarea
              placeholder="Ex: Cette image montre comment les habitants utilisent l'espace public... Ce qui m'a frappé c'est..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full h-32 p-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground placeholder:text-muted-foreground resize-none"
            />
          </label>
        </div>

        {/* Bouton soumettre */}
        <button
          type="submit"
          disabled={!file || !caption || isProcessing}
          className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 disabled:bg-muted text-primary-foreground rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary-foreground border-t-transparent" />
              Traitement en cours...
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" />
              Soumettre ma photovoice
            </>
          )}
        </button>
      </form>
    </div>
  )
}
