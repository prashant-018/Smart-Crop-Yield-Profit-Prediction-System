import React from 'react'

const PredictionCharts = ({ data }) => {
  const profitData = [
    { month: 'Jan', profit: 12000, x: 0 },
    { month: 'Feb', profit: 15000, x: 1 },
    { month: 'Mar', profit: 18000, x: 2 },
    { month: 'Apr', profit: 22000, x: 3 },
    { month: 'May', profit: 25000, x: 4 },
    { month: 'Jun', profit: 28000, x: 5 },
    { month: 'Jul', profit: 32000, x: 6 },
    { month: 'Aug', profit: 35000, x: 7 }
  ]

  const maxProfit = 35000
  const minProfit = 12000
  const width = 600
  const height = 300
  const padding = 40

  // Calculate SVG path points
  const points = profitData.map((item, index) => {
    const x = padding + (index / (profitData.length - 1)) * (width - 2 * padding)
    const y = height - padding - ((item.profit - minProfit) / (maxProfit - minProfit)) * (height - 2 * padding)
    return `${x},${y}`
  }).join(' ')

  // Create smooth curve path
  const createSmoothPath = () => {
    let path = ''
    profitData.forEach((item, index) => {
      const x = padding + (index / (profitData.length - 1)) * (width - 2 * padding)
      const y = height - padding - ((item.profit - minProfit) / (maxProfit - minProfit)) * (height - 2 * padding)

      if (index === 0) {
        path += `M ${x} ${y}`
      } else {
        const prevX = padding + ((index - 1) / (profitData.length - 1)) * (width - 2 * padding)
        const prevY = height - padding - ((profitData[index - 1].profit - minProfit) / (maxProfit - minProfit)) * (height - 2 * padding)
        const cpX = (prevX + x) / 2
        path += ` Q ${cpX} ${prevY}, ${x} ${y}`
      }
    })
    return path
  }

  const smoothPath = createSmoothPath()
  const areaPath = `${smoothPath} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`

  return (
    <div className="space-y-6">
      {/* Monthly Profit Chart with SVG */}
      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-green-400 mb-6">💰 Monthly Profit Analysis</h3>

        <div className="relative">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
            {/* Gradient Definition */}
            <defs>
              <linearGradient id="profitGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00ff7b" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#00ff7b" stopOpacity="0.05" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Grid Lines */}
            {[0, 1, 2, 3, 4].map((i) => {
              const y = padding + (i / 4) * (height - 2 * padding)
              return (
                <line
                  key={i}
                  x1={padding}
                  y1={y}
                  x2={width - padding}
                  y2={y}
                  stroke="#334155"
                  strokeWidth="1"
                  strokeDasharray="4"
                />
              )
            })}

            {/* Area Fill */}
            <path
              d={areaPath}
              fill="url(#profitGradient)"
            />

            {/* Line */}
            <path
              d={smoothPath}
              fill="none"
              stroke="#00ff7b"
              strokeWidth="3"
              filter="url(#glow)"
            />

            {/* Data Points */}
            {profitData.map((item, index) => {
              const x = padding + (index / (profitData.length - 1)) * (width - 2 * padding)
              const y = height - padding - ((item.profit - minProfit) / (maxProfit - minProfit)) * (height - 2 * padding)
              return (
                <g key={index}>
                  <circle
                    cx={x}
                    cy={y}
                    r="5"
                    fill="#00ff7b"
                    filter="url(#glow)"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="3"
                    fill="#ffffff"
                  />
                </g>
              )
            })}

            {/* X-Axis Labels */}
            {profitData.map((item, index) => {
              const x = padding + (index / (profitData.length - 1)) * (width - 2 * padding)
              return (
                <text
                  key={index}
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="12"
                >
                  {item.month}
                </text>
              )
            })}

            {/* Y-Axis Labels */}
            {[12, 18, 24, 30, 35].map((value, index) => {
              const y = height - padding - ((value * 1000 - minProfit) / (maxProfit - minProfit)) * (height - 2 * padding)
              return (
                <text
                  key={index}
                  x={padding - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="12"
                >
                  ₹{value}K
                </text>
              )
            })}
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-slate-400 text-sm">Monthly Profit</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-green-500/30 to-green-500/10"></div>
            <span className="text-slate-400 text-sm">Trend</span>
          </div>
        </div>
      </div>

      {/* Weather Impact Analysis */}
      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
        <h3 className="text-xl font-bold text-green-400 mb-6">🌤️ Weather Impact Analysis</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-900/50 rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">☀️</div>
            <div className="text-slate-400 text-sm mb-1">Optimal</div>
            <div className="text-2xl font-bold text-green-400">+15%</div>
            <div className="text-slate-500 text-xs mt-1">Yield increase</div>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">🌧️</div>
            <div className="text-slate-400 text-sm mb-1">Moderate</div>
            <div className="text-2xl font-bold text-yellow-400">+8%</div>
            <div className="text-slate-500 text-xs mt-1">Yield increase</div>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 text-center">
            <div className="text-3xl mb-2">⛈️</div>
            <div className="text-slate-400 text-sm mb-1">Extreme</div>
            <div className="text-2xl font-bold text-red-400">-12%</div>
            <div className="text-slate-500 text-xs mt-1">Yield decrease</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PredictionCharts
