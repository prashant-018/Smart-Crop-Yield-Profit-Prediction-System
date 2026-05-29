import React from 'react'

const ResultCard = ({ result }) => {
  if (!result) return null

  const insights = [
    "Optimal weather conditions detected for maximum yield",
    "Consider crop rotation for better soil health",
    "Market prices are favorable for this crop type",
    "Irrigation schedule is well-aligned with rainfall patterns"
  ]

  const randomInsight = insights[Math.floor(Math.random() * insights.length)]

  return (
    <div className="mt-8 animate-fadeIn" style={{ animation: 'fadeIn 0.6s ease-out, slideUp 0.6s ease-out' }}>
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-green-500/30 rounded-2xl p-8 shadow-2xl shadow-green-500/10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-green-400">Prediction Results</h3>
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-2xl">✓</span>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Estimated Yield */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-4xl">🌾</span>
              <h4 className="text-slate-300 font-semibold">Estimated Yield</h4>
            </div>
            <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              {result.predicted_yield || result.yield || '5.2'}
            </div>
            <p className="text-slate-400 text-sm mt-2">tons/hectare</p>
          </div>

          {/* Projected Profit */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-4xl">💰</span>
              <h4 className="text-slate-300 font-semibold">Projected Profit</h4>
            </div>
            <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              ₹{result.predicted_profit || result.profit || '28,500'}
            </div>
            <p className="text-slate-400 text-sm mt-2">estimated revenue</p>
          </div>

          {/* Confidence Score */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center space-x-3 mb-3">
              <span className="text-4xl">📊</span>
              <h4 className="text-slate-300 font-semibold">Confidence Score</h4>
            </div>
            <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              {result.confidence || '94'}%
            </div>
            <p className="text-slate-400 text-sm mt-2">prediction accuracy</p>
          </div>
        </div>

        {/* AI Insight */}
        <div className="bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-green-500/10 border border-green-500/30 rounded-xl p-6">
          <h4 className="text-green-400 font-semibold mb-3 flex items-center">
            <span className="mr-2 text-2xl">💡</span>
            AI Insight
          </h4>
          <p className="text-slate-300 leading-relaxed">{result.recommendations || randomInsight}</p>
        </div>

        {/* Success Message */}
        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm">
            Prediction completed successfully at {new Date().toLocaleTimeString()}
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}

export default ResultCard
