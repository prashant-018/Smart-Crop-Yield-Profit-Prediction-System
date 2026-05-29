import React, { useState, useEffect, useRef } from 'react'

const WeatherWidget = ({ onWeatherData }) => {
  const [weather, setWeather] = useState(null)
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [cityInput, setCityInput] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const inputRef = useRef(null)

  const API_KEY = '3312ee3cc42bf322f25b159356991442'

  useEffect(() => {
    getLocation()
  }, [])

  const getLocation = () => {
    setLoading(true)
    setError(null)
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLocation({ lat: latitude, lon: longitude })
          fetchWeather(latitude, longitude)
        },
        (error) => {
          let errorMessage = 'Location access denied. Enter city name manually'
          if (error.code === 1) errorMessage = '📍 Location permission denied. Please search for a city.'
          if (error.code === 2) errorMessage = '📍 Location unavailable. Please search for a city.'
          if (error.code === 3) errorMessage = '📍 Location timeout. Please search for a city.'
          
          setError(errorMessage)
          setLoading(false)
        }
      )
    } else {
      setError('🌐 Geolocation not supported by your browser')
      setLoading(false)
    }
  }

  const fetchWeatherByCity = async (cityName) => {
    setLoading(true)
    setError(null)
    setIsRefreshing(true)
    
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      )

      if (!response.ok) {
        throw new Error('City not found')
      }

      const data = await response.json()

      const weatherData = {
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        rainfall: data.rain ? data.rain['1h'] || data.rain['3h'] || 0 : 0,
        location: data.name,
        country: data.sys.country,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        main: data.weather[0].main,
        wind: Math.round(data.wind.speed),
        pressure: data.main.pressure,
        feelsLike: Math.round(data.main.feels_like)
      }

      setWeather(weatherData)
      setLastUpdated(new Date())
      if (onWeatherData) {
        onWeatherData(weatherData)
      }
      setCityInput('')
    } catch (err) {
      setError('❌ City not found. Please check the spelling and try again.')
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }

  const fetchWeather = async (lat, lon) => {
    setIsRefreshing(true)
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      )
      
      if (!response.ok) throw new Error('Weather data unavailable')
      
      const data = await response.json()

      const weatherData = {
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        rainfall: data.rain ? data.rain['1h'] || data.rain['3h'] || 0 : 0,
        location: data.name,
        country: data.sys.country,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        main: data.weather[0].main,
        wind: Math.round(data.wind.speed),
        pressure: data.main.pressure,
        feelsLike: Math.round(data.main.feels_like)
      }

      setWeather(weatherData)
      setLastUpdated(new Date())
      if (onWeatherData) {
        onWeatherData(weatherData)
      }
    } catch (err) {
      setError('⚠️ Failed to fetch weather data. Please try again.')
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }

  const handleCitySearch = (e) => {
    e.preventDefault()
    if (cityInput.trim()) {
      fetchWeatherByCity(cityInput.trim())
    }
  }

  const getWeatherIcon = (iconCode, main) => {
    const iconMap = {
      '01d': 'fa-sun',
      '01n': 'fa-moon',
      '02d': 'fa-cloud-sun',
      '02n': 'fa-cloud-moon',
      '03d': 'fa-cloud',
      '03n': 'fa-cloud',
      '04d': 'fa-cloud',
      '04n': 'fa-cloud',
      '09d': 'fa-cloud-rain',
      '09n': 'fa-cloud-rain',
      '10d': 'fa-cloud-sun-rain',
      '10n': 'fa-cloud-moon-rain',
      '11d': 'fa-bolt',
      '11n': 'fa-bolt',
      '13d': 'fa-snowflake',
      '13n': 'fa-snowflake',
      '50d': 'fa-smog',
      '50n': 'fa-smog'
    }
    return iconMap[iconCode] || 'fa-cloud-sun'
  }

  const getWeatherAdvice = () => {
    if (!weather) return ''
    if (weather.rainfall > 10) return '🌧️ Heavy rainfall expected. Consider delaying planting and ensure proper drainage.'
    if (weather.temperature > 35) return '🔥 Heatwave alert! Ensure adequate irrigation and consider mulching to retain moisture.'
    if (weather.temperature < 10) return '❄️ Frost warning! Protect sensitive crops with covers or consider indoor farming.'
    if (weather.humidity > 80) return '💧 High humidity detected. Watch for fungal diseases and ensure proper air circulation.'
    if (weather.wind > 20) return '💨 Strong winds expected. Secure crop covers, trellises, and greenhouse structures.'
    if (weather.main === 'Clear' && weather.temperature > 25) return '☀️ Perfect weather for fieldwork! Ideal for planting, spraying, and harvesting.'
    if (weather.main === 'Rain') return '🌧️ Good day for rain-fed crops. Check drainage systems and monitor for waterlogging.'
    return '🌱 Weather conditions are favorable. Continue with regular farming activities.'
  }

  const getTemperatureColor = () => {
    if (!weather) return 'text-white'
    if (weather.temperature > 35) return 'text-red-400'
    if (weather.temperature > 30) return 'text-orange-400'
    if (weather.temperature > 25) return 'text-yellow-400'
    if (weather.temperature < 15) return 'text-blue-400'
    return 'text-green-400'
  }

  if (loading && !weather) {
    return (
      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <div className="animate-pulse space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="h-4 bg-slate-700 rounded w-32"></div>
              <div className="h-6 bg-slate-700 rounded w-40"></div>
            </div>
            <div className="h-10 w-10 bg-slate-700 rounded-full"></div>
          </div>
          <div className="h-32 bg-slate-700/50 rounded-2xl"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-slate-800/50 rounded-xl p-4">
                <div className="h-8 w-8 bg-slate-700 rounded-full mx-auto mb-2"></div>
                <div className="h-4 bg-slate-700 rounded w-16 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-green-500/30 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500 overflow-hidden">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/5 to-green-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-cloud-sun-rain text-white text-sm" />
            </div>
            <h3 className="text-green-400 font-semibold text-lg">Live Weather Detection</h3>
          </div>
          <p className="text-slate-400 text-sm">Real-time weather data integration</p>
        </div>
        
        {weather && lastUpdated && (
          <div className="text-right">
            <p className="text-slate-500 text-xs flex items-center gap-1">
              <i className="fas fa-clock" />
              {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
        )}
      </div>

      {/* City Search Input */}
      <form onSubmit={handleCitySearch} className="mb-6">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
            <input
              ref={inputRef}
              type="text"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder="Enter city name (e.g., Bhopal, Indore, Delhi)"
              className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
            />
          </div>
          <button
            type="submit"
            disabled={!cityInput.trim()}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
          >
            <i className="fas fa-search" />
            Search
          </button>
        </div>
        
        <div className="flex items-center justify-between mt-3">
          <button
            type="button"
            onClick={getLocation}
            disabled={isRefreshing}
            className="group text-sm text-slate-400 hover:text-green-400 transition-all duration-300 flex items-center gap-2"
          >
            <i className="fas fa-location-dot group-hover:scale-110 transition-transform" />
            <span>Use my location</span>
          </button>
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <i className="fas fa-sync-alt text-green-500/50 text-xs" />
            Auto-updates
          </span>
        </div>
      </form>

      {/* Error State */}
      {error && !weather && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-4 animate-shake">
          <div className="flex items-center gap-2">
            <i className="fas fa-exclamation-triangle text-yellow-400" />
            <p className="text-yellow-400 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Weather Data Display */}
      {weather && (
        <div className="space-y-6 animate-fadeIn">
          {/* Location Header */}
          <div className="flex items-center justify-between p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center">
                <i className="fas fa-map-marker-alt text-green-400 text-xl" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">{weather.location}</h4>
                <p className="text-slate-400 text-sm capitalize flex items-center gap-1">
                  <i className="fas fa-flag" />
                  {weather.country}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs">{weather.description}</p>
              <div className="flex items-center gap-1 mt-1">
                <i className={`fas ${getWeatherIcon(weather.icon, weather.main)} text-yellow-400 text-lg`} />
              </div>
            </div>
          </div>

          {/* Main Temperature Card */}
          <div className="bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-2xl p-6 border border-green-500/30">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-slate-400 text-sm mb-2 flex items-center gap-1">
                  <i className="fas fa-thermometer-half" />
                  Current Temperature
                </p>
                <div className="flex items-baseline gap-2">
                  <span className={`text-6xl font-bold ${getTemperatureColor()}`}>
                    {weather.temperature}°C
                  </span>
                  <i className="fas fa-temperature-high text-slate-400 text-2xl" />
                </div>
                <p className="text-cyan-400 text-sm mt-2 flex items-center gap-1">
                  <i className="fas fa-feather-alt" />
                  Feels like {weather.feelsLike}°C
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center">
                  <i className={`fas ${getWeatherIcon(weather.icon, weather.main)} text-4xl text-yellow-400`} />
                </div>
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="group/stat bg-slate-800/30 rounded-xl p-4 text-center border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-1">
              <div className="text-2xl mb-2">💧</div>
              <div className="text-slate-400 text-xs mb-1">Humidity</div>
              <div className="text-xl font-bold text-blue-400">{weather.humidity}%</div>
              <div className="mt-2 h-1 bg-slate-700/50 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 rounded-full" style={{ width: `${weather.humidity}%` }} />
              </div>
            </div>

            <div className="group/stat bg-slate-800/30 rounded-xl p-4 text-center border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1">
              <div className="text-2xl mb-2">🌧️</div>
              <div className="text-slate-400 text-xs mb-1">Rainfall</div>
              <div className="text-xl font-bold text-cyan-400">{weather.rainfall}mm</div>
              <p className="text-slate-500 text-xs mt-1">Last 1 hour</p>
            </div>

            <div className="group/stat bg-slate-800/30 rounded-xl p-4 text-center border border-slate-700/50 hover:border-green-500/50 transition-all duration-300 hover:transform hover:-translate-y-1">
              <div className="text-2xl mb-2">💨</div>
              <div className="text-slate-400 text-xs mb-1">Wind Speed</div>
              <div className="text-xl font-bold text-green-400">{weather.wind}km/h</div>
              <p className="text-slate-500 text-xs mt-1">
                {weather.wind < 5 ? 'Light breeze' : weather.wind < 15 ? 'Moderate' : 'Strong'}
              </p>
            </div>

            <div className="group/stat bg-slate-800/30 rounded-xl p-4 text-center border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:-translate-y-1">
              <div className="text-2xl mb-2">🔽</div>
              <div className="text-slate-400 text-xs mb-1">Pressure</div>
              <div className="text-xl font-bold text-purple-400">{weather.pressure}hPa</div>
              <p className="text-slate-500 text-xs mt-1">
                {weather.pressure > 1013 ? 'High' : 'Normal'}
              </p>
            </div>
          </div>

          {/* Farmer's Insight */}
          <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl p-4 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <i className="fas fa-lightbulb text-yellow-400 text-sm" />
              </div>
              <div>
                <h4 className="text-green-400 font-semibold mb-1 flex items-center gap-2">
                  Farmer's Insight
                  <span className="text-xs bg-green-500/20 px-2 py-0.5 rounded-full">AI Generated</span>
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {getWeatherAdvice()}
                </p>
              </div>
            </div>
          </div>

          {/* Refresh indicator */}
          {isRefreshing && (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 text-xs text-green-400">
                <i className="fas fa-spinner fa-spin" />
                Updating weather data...
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default WeatherWidget