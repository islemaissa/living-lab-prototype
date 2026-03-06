'use client'

import { useState, useRef, useEffect } from 'react'
import { Mic, Square, Play, Trash2, CheckCircle } from 'lucide-react'

export default function VoiceForm({ setActors, setPersona, setProblem }: any) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const animationIdRef = useRef<number | null>(null)

  const [isRecording, setIsRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [visualizerData, setVisualizerData] = useState<Uint8Array | null>(null)
  const [recordingTime, setRecordingTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [description, setDescription] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null)

  // Initialiser l'enregistrement audio
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      // Configuration de l'Audio Context pour la visualisation
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
        }

        // Correction ici : createMediaStreamSource au lieu de createMediaStreamAudioSource
        const source = audioContextRef.current.createMediaStreamSource(stream)

        analyserRef.current = audioContextRef.current.createAnalyser()
        analyserRef.current.fftSize = 256
        source.connect(analyserRef.current)

      // Initialiser le MediaRecorder
      chunksRef.current = []
      mediaRecorderRef.current = new MediaRecorder(stream)

      mediaRecorderRef.current.ondataavailable = (e) => {
        chunksRef.current.push(e.data)
      }

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(blob)
        setAudioUrl(url)
        setDuration(recordingTime)

        // Arrêter tous les streams et visualisation
        stream.getTracks().forEach((track) => track.stop())
        if (animationIdRef.current) {
          cancelAnimationFrame(animationIdRef.current)
        }
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)
      setRecordingTime(0)

      // Démarrer le timer
      timerIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)

      // Démarrer la visualisation
      animateVisualizer()
    } catch (error) {
      console.error('Erreur accès au microphone:', error)
      alert('Impossible d\'accéder au microphone. Veuillez vérifier vos permissions.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)

      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current)
      }
    }
  }

  const animateVisualizer = () => {
    if (!analyserRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
    analyserRef.current.getByteFrequencyData(dataArray)

    // Dessiner la visualisation
    ctx.fillStyle = '#f8f6f1'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    const barWidth = canvas.width / dataArray.length
    const barHeight = canvas.height

    ctx.fillStyle = '#2a7d82'
    for (let i = 0; i < dataArray.length; i++) {
      const percent = dataArray[i] / 255
      const height = barHeight * percent
      const x = i * barWidth
      const y = barHeight - height

      ctx.fillRect(x, y, barWidth - 1, height)
    }

    setVisualizerData(dataArray)
    animationIdRef.current = requestAnimationFrame(animateVisualizer)
  }

  const deleteRecording = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl)
      setAudioUrl(null)
      setRecordingTime(0)
      setDuration(0)
      setDescription('')
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (!audioUrl || !description) {
      alert('Veuillez enregistrer et décrire votre contribution')
      return
    }

    setIsProcessing(true)

    // Simuler le traitement
    setTimeout(() => {
      const actors = [
        { name: 'Communauté', role: 'Contributeurs' },
        { name: 'Plateforme', role: 'Collecteur' },
        { name: 'Facilitateur', role: 'Modérateur' },
      ]
      setActors(actors)
      setPersona({
        name: 'Contributeur vocal',
        duration: formatTime(duration),
        description,
      })
      setProblem(`Insight collecté: ${description}`)
      setIsProcessing(false)
    }, 1500)
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section enregistrement */}
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
          <h2 className="text-2xl font-light mb-8 text-foreground">
            <span className="font-semibold">Enregistrement vocal</span>
          </h2>

          {/* Visualiseur */}
          {isRecording && (
            <div className="mb-8 p-6 bg-secondary/30 rounded-xl">
              <canvas
                ref={canvasRef}
                width={300}
                height={80}
                className="w-full h-20 rounded-lg bg-gradient-to-b from-secondary/20 to-secondary/50"
              />
            </div>
          )}

          {/* Affichage du temps */}
          {isRecording && (
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-lg font-semibold text-accent">
                  {formatTime(recordingTime)}
                </span>
              </div>
            </div>
          )}
          <div className="mb-6 text-center">
            <p className="text-base text-muted-foreground">
                Parlez librement pendant 30 secondes pour partager vos idées, vos observations ou tout insight concernant le projet.
                Veillez à être clair et précis afin que la transcription ou le résumé soit compréhensible.
            </p>
            </div>

          {/* Boutons contrôle */}
          <div className="flex gap-4 justify-center mb-8">
            {!isRecording && !audioUrl && (
              <button
                type="button"
                onClick={startRecording}
                className="inline-flex items-center gap-3 px-8 py-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Mic className="w-5 h-5" />
                Démarrer l'enregistrement
              </button>
            )}

            {isRecording && (
              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex items-center gap-3 px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg"
              >
                <Square className="w-5 h-5" />
                Arrêter
              </button>
            )}
          </div>

          {/* Lecteur audio */}
          {audioUrl && (
            <div className="bg-secondary/30 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-accent-foreground fill-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Enregistrement vocal</p>
                    <p className="text-lg font-semibold text-foreground">
                      {formatTime(duration)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={deleteRecording}
                  className="p-2 hover:bg-destructive/20 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5 text-destructive" />
                </button>
              </div>

              <audio
                ref={audioRef}
                src={audioUrl}
                controls
                className="w-full h-10 rounded-lg"
              />
            </div>
          )}
        </div>

        {/* Section description */}
        <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
          <label className="block mb-4">
            <span className="text-lg font-semibold text-foreground mb-3 block">
              Contexte et observations
            </span>
            <textarea
              placeholder="Décrivez brièvement votre enregistrement vocal, le contexte et les insights clés..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-32 p-4 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent bg-background text-foreground placeholder:text-muted-foreground resize-none"
            />
          </label>
        </div>

        {/* Bouton soumettre */}
        <button
          type="submit"
          disabled={!audioUrl || !description || isProcessing}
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
              Soumettre ma contribution
            </>
          )}
        </button>
      </form>
    </div>
  )
}
