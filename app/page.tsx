'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { v4 as uuidv4 } from 'uuid'

export default function Home() {
  const router = useRouter()
  const [sessionId, setSessionId] = useState('')

  const createSession = () => {
    const newSessionId = uuidv4().slice(0, 8)
    router.push(`/session/${newSessionId}`)
  }

  const joinSession = () => {
    if (sessionId.trim()) {
      router.push(`/session/${sessionId.trim()}`)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
            TriConnectAI
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Real-Time Multi-Modal Translation Platform
          </p>
          <p className="text-lg text-white/80 mt-2">
            Bridge communication gaps with seamless translation between Sign Language, Speech, and Text
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-white border border-white/20">
            <div className="text-4xl mb-4">👋</div>
            <h3 className="text-xl font-semibold mb-2">Sign Language</h3>
            <p className="text-white/80">Real-time video recognition using MediaPipe</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-white border border-white/20">
            <div className="text-4xl mb-4">🎤</div>
            <h3 className="text-xl font-semibold mb-2">Speech</h3>
            <p className="text-white/80">Live audio transcription and translation</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-white border border-white/20">
            <div className="text-4xl mb-4">⌨️</div>
            <h3 className="text-xl font-semibold mb-2">Text</h3>
            <p className="text-white/80">Instant text-based communication</p>
          </div>
        </div>

        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Get Started
          </h2>

          <button
            onClick={createSession}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg mb-4"
          >
            Create New Session
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">or</span>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Enter Session ID"
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && joinSession()}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none text-gray-800"
            />
            <button
              onClick={joinSession}
              disabled={!sessionId.trim()}
              className="w-full bg-gray-800 text-white py-3 px-6 rounded-xl font-semibold hover:bg-gray-900 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Join Session
            </button>
          </div>
        </div>

        <div className="mt-16 text-center text-white/80">
          <p className="text-sm">
            Powered by AI/ML • MediaPipe • Web Speech API
          </p>
        </div>
      </div>
    </main>
  )
}
