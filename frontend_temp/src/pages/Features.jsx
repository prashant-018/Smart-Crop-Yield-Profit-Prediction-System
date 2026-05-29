import React, { useState, useEffect } from 'react'
import DiseaseDetection from '../components/DiseaseDetection'
import WeatherWidget from '../components/WeatherWidget'
import VoiceInput from '../components/VoiceInput'
import PredictionCharts from '../components/PredictionCharts'

const Features = () => {
  const [activeSection, setActiveSection] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleWeatherData = (data) => {
    console.log('Weather data:', data)
    // You can add toast notification here
  }

  const handleVoiceInput = (data) => {
    console.log('Voice input:', data)
  }

  const features = [
    {
      id: 1,
      icon: 'fa-robot',
      title: 'AI Chatbot',
      description: '24/7 intelligent farming assistant to answer all your agricultural questions instantly',
      color: 'from-purple-500 to-pink-500',
      badge: '24/7 Support'
    },
    {
      id: 2,
      icon: 'fa-map-marker-alt',
      title: 'GPS Location',
      description: 'Auto-detect your location for hyper-local weather and soil condition predictions',
      color: 'from-blue-500 to-cyan-500',
      badge: 'Auto-Detect'
    },
    {
      id: 3,
      icon: 'fa-chart-line',
      title: 'Advanced Analytics',
      description: 'Visual charts and trends for yield predictions, profit analysis, and market insights',
      color: 'from-orange-500 to-red-500',
      badge: 'Real-Time'
    },
    {
      id: 4,
      icon: 'fa-microphone-alt',
      title: 'Voice Input',
      description: 'Speak your farming data naturally in Hindi or English for quick form filling',
      color: 'from-green-500 to-emerald-500',
      badge: 'Multi-Lingual'
    },
    {
      id: 5,
      icon: 'fa-language',
      title: 'Multi-Language',
      description: 'Full support for Hindi, English, and Marathi languages for better accessibility',
      color: 'from-indigo-500 to-purple-500',
      badge: '3 Languages'
    },
    {
      id: 6,
      icon: 'fa-camera',
      title: 'Disease Detection',
      description: 'AI-powered leaf disease identification using computer vision technology',
      color: 'from-red-500 to-pink-500',
      badge: '95% Accuracy'
    }
  ]

  const stats = [
    { value: '95%', label: 'Detection Accuracy', icon: 'fa-chart-line' },
    { value: '50K+', label: 'Farmers Using', icon: 'fa-users' },
    { value: '10+', label: 'Languages', icon: 'fa-language' },
    { value: '24/7', label: 'AI Support', icon: 'fa-headset' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 py-20 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Sticky Navigation */}
      {scrolled && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 bg-slate-900/95 backdrop-blur-xl rounded-full border border-green-500/30 shadow-2xl px-6 py-2 hidden lg:flex gap-4 animate-fadeInDown">
          <button onClick={() => document.getElementById('weather')?.scrollIntoView({ behavior: 'smooth' })} className="px-4 py-2 text-sm text-slate-300 hover:text-green-400 transition-colors">Weather</button>
          <button onClick={() => document.getElementById('voice')?.scrollIntoView({ behavior: 'smooth' })} className="px-4 py-2 text-sm text-slate-300 hover:text-green-400 transition-colors">Voice</button>
          <button onClick={() => document.getElementById('disease')?.scrollIntoView({ behavior: 'smooth' })} className="px-4 py-2 text-sm text-slate-300 hover:text-green-400 transition-colors">Disease</button>
          <button onClick={() => document.getElementById('charts')?.scrollIntoView({ behavior: 'smooth' })} className="px-4 py-2 text-sm text-slate-300 hover:text-green-400 transition-colors">Analytics</button>
        </div>
      )}

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-20 animate-fadeInUp">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <i className="fas fa-crown text-green-400 text-xs" />
            <span className="text-green-400 text-sm font-medium">Premium Features</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Advanced Features
            </span>
          </h1>
          <p className="text-slate-400 text-xl max-w-3xl mx-auto">
            Cutting-edge AI technology for modern agriculture — revolutionizing farming with intelligent solutions
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="group relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 text-center hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="w-12 h-12 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <i className={`fas ${stat.icon} text-white text-xl`} />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-slate-400 text-sm mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-16">
          {/* Weather Widget */}
          <section id="weather" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <i className="fas fa-cloud-sun-rain text-white text-xl" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-100">Live Weather Detection</h2>
                <p className="text-slate-400 text-sm">Real-time weather data integration</p>
              </div>
            </div>
            <div className="transform hover:scale-[1.01] transition-all duration-500">
              <WeatherWidget onWeatherData={handleWeatherData} />
            </div>
          </section>

          {/* Voice Input */}
          <section id="voice" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                <i className="fas fa-microphone-alt text-white text-xl" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-100">Voice Input Assistant</h2>
                <p className="text-slate-400 text-sm">Speak naturally in multiple languages</p>
              </div>
            </div>
            <div className="transform hover:scale-[1.01] transition-all duration-500">
              <VoiceInput onVoiceInput={handleVoiceInput} />
            </div>
          </section>

          {/* Disease Detection */}
          <section id="disease" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/20">
                <i className="fas fa-leaf text-white text-xl" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-100">Crop Disease Detection</h2>
                <p className="text-slate-400 text-sm">AI-powered leaf disease identification</p>
              </div>
            </div>
            <div className="transform hover:scale-[1.01] transition-all duration-500">
              <DiseaseDetection />
            </div>
          </section>

          {/* Prediction Charts */}
          <section id="charts" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                <i className="fas fa-chart-pie text-white text-xl" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-slate-100">Analytics & Insights</h2>
                <p className="text-slate-400 text-sm">Visual data analysis and trends</p>
              </div>
            </div>
            <div className="transform hover:scale-[1.01] transition-all duration-500">
              <PredictionCharts />
            </div>
          </section>

          {/* Feature Grid */}
          <section className="mt-16">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-4">
                <i className="fas fa-gem text-green-400 text-xs" />
                <span className="text-green-400 text-sm font-medium">Complete Suite</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-100 mb-4">Everything You Need</h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                A comprehensive platform with all the tools modern farmers need to succeed
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.id}
                  className="group relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-500 hover:transform hover:-translate-y-2 cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Animated gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-emerald-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                      {feature.badge}
                    </span>
                  </div>

                  <div className="relative">
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <i className={`fas ${feature.icon} text-white text-2xl`} />
                    </div>
                    <h3 className="text-xl font-bold text-green-400 mb-2">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                    
                    {/* Learn more link */}
                    <div className="mt-4 flex items-center text-green-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Learn more</span>
                      <i className="fas fa-arrow-right ml-2 text-xs group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-16 bg-gradient-to-r from-green-600/10 to-emerald-600/10 rounded-3xl p-12 text-center border border-green-500/30">
            <h3 className="text-3xl font-bold text-slate-100 mb-4">Ready to Transform Your Farming?</h3>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Join thousands of farmers already using Smart Crop to increase yields and maximize profits
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-green-500/30 transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
              Get Started Now
              <i className="fas fa-arrow-right" />
            </button>
          </section>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.5;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .animate-fadeInDown {
          animation: fadeInDown 0.5s ease-out;
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .scroll-mt-24 {
          scroll-margin-top: 6rem;
        }
      `}</style>
    </div>
  )
}

export default Features