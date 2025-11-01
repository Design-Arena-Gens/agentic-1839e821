'use client'

import { useState } from 'react'
import { Translation } from '@/app/session/[id]/page'

interface Props {
  onTranslation: (translation: Omit<Translation, 'id' | 'timestamp' | 'user'>) => void
}

export default function TextInput({ onTranslation }: Props) {
  const [text, setText] = useState('')
  const [targetLang, setTargetLang] = useState('es')

  const languages = [
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!text.trim()) return

    // Simulate translation (in production, this would call an API)
    const mockTranslations: Record<string, string> = {
      es: 'Traducción al español',
      fr: 'Traduction en français',
      de: 'Deutsche Übersetzung',
      zh: '中文翻译',
      ja: '日本語訳',
      ar: 'الترجمة العربية',
      hi: 'हिंदी अनुवाद',
      pt: 'Tradução em português',
    }

    const translated = mockTranslations[targetLang] || text

    onTranslation({
      mode: 'text',
      original: text,
      translated: `[${languages.find(l => l.code === targetLang)?.name}] ${translated}`
    })

    setText('')
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Language selector */}
          <div>
            <label className="block text-white font-semibold mb-3">
              Translate to:
            </label>
            <div className="grid grid-cols-4 gap-2">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setTargetLang(lang.code)}
                  className={`py-3 px-4 rounded-lg font-medium transition-all ${
                    targetLang === lang.code
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'bg-white/10 text-white/60 hover:text-white hover:bg-white/20'
                  }`}
                >
                  <div className="text-2xl mb-1">{lang.flag}</div>
                  <div className="text-xs">{lang.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Text input area */}
          <div>
            <label className="block text-white font-semibold mb-3">
              Your message:
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your message here..."
              rows={8}
              className="w-full px-4 py-3 bg-white/10 border-2 border-white/20 rounded-xl text-white placeholder-white/40 focus:border-purple-500 focus:outline-none focus:bg-white/15 transition-all resize-none"
            />
            <div className="mt-2 text-right text-white/60 text-sm">
              {text.length} characters
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={!text.trim()}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Translate & Send
          </button>
        </form>

        <div className="mt-6 text-center text-white/60 text-sm">
          <p>Instant text translation to multiple languages</p>
          <p className="mt-1">Powered by AI translation models</p>
        </div>
      </div>
    </div>
  )
}
