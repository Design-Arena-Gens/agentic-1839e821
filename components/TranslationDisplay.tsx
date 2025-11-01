'use client'

import { useEffect, useRef } from 'react'
import { Translation } from '@/app/session/[id]/page'

interface Props {
  translations: Translation[]
}

export default function TranslationDisplay({ translations }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [translations])

  const getModeIcon = (mode: 'sign' | 'speech' | 'text') => {
    switch (mode) {
      case 'sign':
        return '👋'
      case 'speech':
        return '🎤'
      case 'text':
        return '⌨️'
    }
  }

  const getModeColor = (mode: 'sign' | 'speech' | 'text') => {
    switch (mode) {
      case 'sign':
        return 'from-blue-500 to-cyan-500'
      case 'speech':
        return 'from-purple-500 to-pink-500'
      case 'text':
        return 'from-green-500 to-emerald-500'
    }
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  if (translations.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-white/40">
          <div className="text-6xl mb-4">💬</div>
          <p className="text-lg">No translations yet</p>
          <p className="text-sm mt-2">Start communicating using any input mode</p>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={scrollRef}
      className="h-full overflow-y-auto space-y-4 pr-2"
      style={{ maxHeight: 'calc(100vh - 250px)' }}
    >
      {translations.map((translation) => (
        <div
          key={translation.id}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:border-white/40 transition-all"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className={`bg-gradient-to-r ${getModeColor(translation.mode)} w-8 h-8 rounded-lg flex items-center justify-center`}>
                <span className="text-lg">{getModeIcon(translation.mode)}</span>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">
                  {translation.user}
                </div>
                <div className="text-white/60 text-xs">
                  {translation.mode.charAt(0).toUpperCase() + translation.mode.slice(1)}
                </div>
              </div>
            </div>
            <div className="text-white/60 text-xs">
              {formatTime(translation.timestamp)}
            </div>
          </div>

          {/* Original text */}
          <div className="mb-3">
            <div className="text-white/60 text-xs mb-1 font-semibold">
              Original:
            </div>
            <div className="text-white text-sm bg-black/30 rounded-lg p-3">
              {translation.original}
            </div>
          </div>

          {/* Translated text */}
          <div>
            <div className="text-white/60 text-xs mb-1 font-semibold">
              Translated:
            </div>
            <div className="text-white text-sm bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-3 border border-purple-500/30">
              {translation.translated}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
