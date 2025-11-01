'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import SignLanguageInput from '@/components/SignLanguageInput'
import SpeechInput from '@/components/SpeechInput'
import TextInput from '@/components/TextInput'
import TranslationDisplay from '@/components/TranslationDisplay'

export interface Translation {
  id: string
  mode: 'sign' | 'speech' | 'text'
  original: string
  translated: string
  timestamp: number
  user: string
}

export default function SessionPage() {
  const params = useParams()
  const sessionId = params.id as string
  const [activeMode, setActiveMode] = useState<'sign' | 'speech' | 'text'>('text')
  const [translations, setTranslations] = useState<Translation[]>([])
  const [isConnected, setIsConnected] = useState(true)

  const addTranslation = (translation: Omit<Translation, 'id' | 'timestamp' | 'user'>) => {
    const newTranslation: Translation = {
      ...translation,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      user: 'You'
    }
    setTranslations(prev => [...prev, newTranslation])
  }

  const copySessionId = () => {
    navigator.clipboard.writeText(sessionId)
    alert('Session ID copied to clipboard!')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">TriConnectAI</h1>
              <p className="text-sm text-white/60">Multi-Modal Translation Session</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-white/60 text-sm">Session:</span>
                <code className="bg-white/10 px-3 py-1 rounded-lg text-white font-mono text-sm">
                  {sessionId}
                </code>
                <button
                  onClick={copySessionId}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                >
                  Copy
                </button>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-white/80 text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-140px)]">
          {/* Input Panel */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 flex flex-col">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-white mb-4">Input Mode</h2>
              <div className="flex gap-2 bg-black/30 p-2 rounded-xl">
                <button
                  onClick={() => setActiveMode('sign')}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                    activeMode === 'sign'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  👋 Sign Language
                </button>
                <button
                  onClick={() => setActiveMode('speech')}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                    activeMode === 'speech'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  🎤 Speech
                </button>
                <button
                  onClick={() => setActiveMode('text')}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                    activeMode === 'text'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  ⌨️ Text
                </button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center">
              {activeMode === 'sign' && <SignLanguageInput onTranslation={addTranslation} />}
              {activeMode === 'speech' && <SpeechInput onTranslation={addTranslation} />}
              {activeMode === 'text' && <TextInput onTranslation={addTranslation} />}
            </div>
          </div>

          {/* Translation Display Panel */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Live Translations</h2>
            <TranslationDisplay translations={translations} />
          </div>
        </div>
      </div>
    </div>
  )
}
