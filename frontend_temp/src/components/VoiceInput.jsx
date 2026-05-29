import React, { useState } from 'react'

const VoiceInput = ({ onVoiceInput }) => {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input not supported in this browser')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.lang = 'hi-IN' // Hindi
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript
      setTranscript(text)
      parseVoiceInput(text)
      setIsListening(false)
    }

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error)
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  const parseVoiceInput = (text) => {
    const lowerText = text.toLowerCase()
    const data = {}

    // Extract temperature
    const tempMatch = lowerText.match(/(\d+)\s*(degree|डिग्री)/i)
    if (tempMatch) {
      data.temperature = tempMatch[1]
    }

    // Extract humidity
    const humidityMatch = lowerText.match(/(\d+)\s*(percent|प्रतिशत|humidity)/i)
    if (humidityMatch) {
      data.humidity = humidityMatch[1]
    }

    // Extract rainfall
    const rainfallMatch = lowerText.match(/(\d+)\s*(mm|millimeter|बारिश)/i)
    if (rainfallMatch) {
      data.rainfall = rainfallMatch[1]
    }

    if (onVoiceInput) {
      onVoiceInput(data)
    }
  }

  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-red-500 animate-pulse' : 'bg-slate-600'}`}></div>
          <span className="text-slate-300 font-semibold">
            {isListening ? 'Listening...' : 'Voice Input'}
          </span>
        </div>

        <button
          onClick={startListening}
          disabled={isListening}
          className={`p-4 rounded-full transition-all duration-300 ${isListening
              ? 'bg-red-500 animate-pulse'
              : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700'
            }`}
        >
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Animated Sound Waves */}
      {isListening && (
        <div className="flex items-center justify-center space-x-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-green-500 rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 30 + 10}px`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: '0.6s'
              }}
            ></div>
          ))}
        </div>
      )}

      {transcript && (
        <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
          <p className="text-green-400 text-sm">"{transcript}"</p>
        </div>
      )}

      {/* Example Commands */}
      <div className="space-y-2">
        <p className="text-slate-400 text-xs font-semibold">Example Commands:</p>
        <div className="space-y-1">
          <p className="text-slate-500 text-xs">🇬🇧 "Temperature 25 degree, Humidity 70 percent"</p>
          <p className="text-slate-500 text-xs">🇮🇳 "तापमान 25 डिग्री, नमी 70 प्रतिशत"</p>
        </div>
      </div>
    </div>
  )
}

export default VoiceInput
