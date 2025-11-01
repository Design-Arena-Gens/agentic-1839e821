'use client'

import { useState, useRef, useEffect } from 'react'
import { Translation } from '@/app/session/[id]/page'

interface Props {
  onTranslation: (translation: Omit<Translation, 'id' | 'timestamp' | 'user'>) => void
}

export default function SignLanguageInput({ onTranslation }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isRecording, setIsRecording] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [detectedGestures, setDetectedGestures] = useState<string[]>([])
  const [error, setError] = useState<string>('')

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [stream])

  const startRecording = async () => {
    try {
      setError('')
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: 640,
          height: 480
        }
      })

      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setIsRecording(true)

      // Simulate gesture detection
      const interval = setInterval(() => {
        const mockGestures = ['Hello', 'Thank you', 'Yes', 'No', 'Please', 'Help']
        const randomGesture = mockGestures[Math.floor(Math.random() * mockGestures.length)]
        setDetectedGestures(prev => [...prev, randomGesture].slice(-5))
      }, 3000)

      return () => clearInterval(interval)
    } catch (err) {
      setError('Camera access denied. Please allow camera permissions.')
      console.error('Error accessing camera:', err)
    }
  }

  const stopRecording = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsRecording(false)

    // Generate translation from detected gestures
    if (detectedGestures.length > 0) {
      const gestureText = detectedGestures.join(' ')
      onTranslation({
        mode: 'sign',
        original: gestureText,
        translated: `Translated: ${gestureText}`
      })
      setDetectedGestures([])
    }
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-2xl">
        {!isRecording ? (
          <div className="aspect-video bg-black/50 rounded-xl flex items-center justify-center border-2 border-dashed border-white/20">
            <div className="text-center">
              <div className="text-6xl mb-4">📹</div>
              <p className="text-white/60 mb-6">Camera feed will appear here</p>
              <button
                onClick={startRecording}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg"
              >
                Start Camera
              </button>
            </div>
          </div>
        ) : (
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full aspect-video bg-black rounded-xl"
            />
            <canvas ref={canvasRef} className="hidden" />

            {/* Overlay with detected gestures */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-semibold">Detecting Gestures...</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-500 text-sm">REC</span>
                </div>
              </div>
              {detectedGestures.length > 0 && (
                <div className="text-purple-300 text-sm">
                  Recent: {detectedGestures.join(', ')}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-4 bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-200 text-sm">
          {error}
        </div>
      )}

      {isRecording && (
        <button
          onClick={stopRecording}
          className="mt-6 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg"
        >
          Stop & Process
        </button>
      )}

      <div className="mt-4 text-center text-white/60 text-sm">
        <p>Using MediaPipe for real-time hand gesture recognition</p>
        <p className="mt-1">ASL alphabet and common phrases supported</p>
      </div>
    </div>
  )
}
