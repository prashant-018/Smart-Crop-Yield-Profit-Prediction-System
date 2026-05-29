import React, { useState, useRef, useEffect } from 'react'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! I am your Smart Crop Assistant. How can I help you today?' }
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { type: 'user', text: input }
    setMessages(prev => [...prev, userMessage])

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(input)
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }])
    }, 1000)

    setInput('')
  }

  const getBotResponse = (query) => {
    const lowerQuery = query.toLowerCase()

    if (lowerQuery.includes('weather') || lowerQuery.includes('mausam')) {
      return 'For weather information, please check the weather section in the prediction form. It automatically fetches data based on your location.'
    } else if (lowerQuery.includes('crop') || lowerQuery.includes('fasal')) {
      return 'We support multiple crops including Rice, Wheat, Maize, Cotton, Sugarcane, and more. Which crop would you like to know about?'
    } else if (lowerQuery.includes('soil') || lowerQuery.includes('mitti')) {
      return 'We analyze different soil types: Loamy, Sandy, Clay, Silty, Peaty, Chalky, and Saline. Each affects crop yield differently.'
    } else if (lowerQuery.includes('profit') || lowerQuery.includes('munafa')) {
      return 'Our AI predicts profit based on crop type, weather conditions, soil quality, and market trends. Fill the prediction form to get accurate estimates.'
    } else if (lowerQuery.includes('disease') || lowerQuery.includes('bimari')) {
      return 'You can upload crop leaf images for disease detection. Our AI will identify diseases and suggest treatments.'
    } else {
      return 'I can help you with crop predictions, weather information, soil analysis, and farming tips. What would you like to know?'
    }
  }

  const quickQuestions = [
    'What crops can I grow?',
    'How to check soil type?',
    'Weather forecast',
    'Crop disease detection'
  ]

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full shadow-2xl shadow-green-500/50 flex items-center justify-center text-white hover:scale-110 transition-all duration-300 z-50"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-slate-900 border border-green-500/30 rounded-2xl shadow-2xl flex flex-col z-50 animate-fadeIn">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-t-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Smart Crop Assistant</h3>
                <p className="text-green-100 text-xs">Online • Always here to help</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.type === 'user'
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-200'
                  }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(q)}
                  className="text-xs px-3 py-1 bg-slate-800 text-green-400 rounded-full hover:bg-slate-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-800">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your question..."
                className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-green-500"
              />
              <button
                onClick={handleSend}
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Chatbot
