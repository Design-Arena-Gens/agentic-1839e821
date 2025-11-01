'use client'

import { useState, useRef, useEffect } from 'react'
import { Translation } from '@/app/session/[id]/page'

interface Props {
  onTranslation: (translation: Omit<Translation, 'id' | 'timestamp' | 'user'>) => void
}

export default function SpeechInput({ onTranslation }: Props) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [error, setError] = useState('')
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

      if (!SpeechRecognition) {
        setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.')
        return
      }

      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'en-US'

      recognition.onresult = (event: any) => {
        let interim = ''
        let final = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            final += transcript + ' '
          } else {
            interim += transcript
          }
        }

        if (final) {
          setTranscript(prev => prev + final)
        }
        setInterimTranscript(interim)
      }

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        if (event.error === 'no-speech') {
          setError('No speech detected. Please try again.')
        } else if (event.error === 'not-allowed') {
          setError('Microphone access denied. Please allow microphone permissions.')
        } else {
          setError(`Error: ${event.error}`)
        }
        setIsListening(false)
      }

      recognition.onend = () => {
        if (isListening) {
          recognition.start()
        }
      }

      recognitionRef.current = recognition
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [isListening])

  const startListening = () => {
    setError('')
    setTranscript('')
    setInterimTranscript('')

    if (recognitionRef.current) {
      try {
        recognitionRef.current.start()
        setIsListening(true)
      } catch (err) {
        console.error('Error starting recognition:', err)
      }
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setIsListening(false)

    const fullTranscript = transcript + interimTranscript
    if (fullTranscript.trim()) {
      onTranslation({
        mode: 'speech',
        original: fullTranscript.trim(),
        translated: `Translated: ${fullTranscript.trim()}`
      })
    }
    setTranscript('')
    setInterimTranscript('')
  }

  const currentText = transcript + interimTranscript

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-2xl">
        <div className="bg-black/50 rounded-xl p-8 border-2 border-white/20 min-h-[300px] flex flex-col items-center justify-center">
          {!isListening ? (
            <div className="text-center">
              <div className="text-6xl mb-4">🎤</div>
              <p className="text-white/60 mb-6">Click to start speaking</p>
              <button
                onClick={startListening}
                disabled={!!error && error.includes('not supported')}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Start Speaking
              </button>
            </div>
          ) : (
            <div className="w-full">
              {/* Listening indicator */}
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="relative">
                  <div className="w-16 h-16 bg-red-500 rounded-full animate-pulse flex items-center justify-center">
                    <span className="text-3xl">🎤</span>
                  </div>
                  <div className="absolute inset-0 w-16 h-16 bg-red-500 rounded-full animate-ping opacity-75"></div>
                </div>
                <span className="text-white font-semibold text-lg">Listening...</span>
              </div>

              {/* Transcript display */}
              <div className="bg-white/10 rounded-lg p-4 min-h-[120px] mb-4">
                {currentText ? (
                  <p className="text-white text-lg leading-relaxed">
                    {transcript}
                    <span className="text-white/60">{interimTranscript}</span>
                  </p>
                ) : (
                  <p className="text-white/40 italic">Speak now...</p>
                )}
              </div>

              {/* Waveform visualization */}
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-purple-500 rounded-full animate-pulse"
                    style={{
                      height: `${Math.random() * 40 + 10}px`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-4 bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm max-w-2xl">
          {error}
        </div>
      )}

      {isListening && (
        <button
          onClick={stopListening}
          className="mt-6 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg"
        >
          Stop & Process
        </button>
      )}

      <div className="mt-4 text-center text-white/60 text-sm">
        <p>Using Web Speech API for real-time transcription</p>
        <p className="mt-1">Multiple languages supported</p>
      </div>
    </div>
  )
}
