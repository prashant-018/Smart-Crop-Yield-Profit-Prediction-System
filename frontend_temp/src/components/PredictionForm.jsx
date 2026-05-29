import React, { useState } from 'react'
import { predictCrop } from '../services/api'
import Loader from './Loader'
import ResultCard from './ResultCard'

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    rainfall: '',
    temperature: '',
    humidity: '',
    soil_type: '',
    crop_type: '',
    area: ''
  })

  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [touched, setTouched] = useState({})

  const soilTypes = [
    { value: 'Loamy', icon: '🏔️', description: 'Ideal for most crops' },
    { value: 'Sandy', icon: '🏖️', description: 'Good drainage, low nutrients' },
    { value: 'Clay', icon: '🧱', description: 'High nutrients, poor drainage' },
    { value: 'Silty', icon: '🌾', description: 'Fertile, moisture retentive' },
    { value: 'Peaty', icon: '🌿', description: 'High organic matter' },
    { value: 'Chalky', icon: '🪨', description: 'Alkaline, stony' },
    { value: 'Saline', icon: '🧂', description: 'High salt content' }
  ]

  const cropTypes = [
    { value: 'Rice', icon: '🍚', season: 'Kharif', temp: '20-37°C' },
    { value: 'Wheat', icon: '🌾', season: 'Rabi', temp: '15-25°C' },
    { value: 'Maize', icon: '🌽', season: 'Kharif', temp: '18-27°C' },
    { value: 'Cotton', icon: '👕', season: 'Kharif', temp: '21-30°C' },
    { value: 'Sugarcane', icon: '🍬', season: 'Year-round', temp: '20-32°C' },
    { value: 'Soybean', icon: '🫘', season: 'Kharif', temp: '20-30°C' },
    { value: 'Potato', icon: '🥔', season: 'Rabi', temp: '15-20°C' },
    { value: 'Tomato', icon: '🍅', season: 'Year-round', temp: '20-25°C' },
    { value: 'Onion', icon: '🧅', season: 'Rabi', temp: '13-25°C' },
    { value: 'Groundnut', icon: '🥜', season: 'Kharif', temp: '25-30°C' }
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError(null)

    // Mark field as touched
    setTouched(prev => ({
      ...prev,
      [name]: true
    }))
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({
      ...prev,
      [name]: true
    }))
  }

  const validateField = (name, value) => {
    if (!value && touched[name]) return 'This field is required'
    if (name === 'humidity' && value && (value < 0 || value > 100)) return 'Humidity must be between 0-100%'
    if (name === 'temperature' && value && (value < -10 || value > 60)) return 'Temperature seems unrealistic (-10°C to 60°C)'
    if (name === 'rainfall' && value && value < 0) return 'Rainfall cannot be negative'
    if (name === 'area' && value && value < 0) return 'Area cannot be negative'
    return null
  }

  const getFieldError = (name) => {
    return validateField(name, formData[name])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Mark all fields as touched
    const allTouched = {}
    Object.keys(formData).forEach(key => {
      allTouched[key] = true
    })
    setTouched(allTouched)

    // Validate all fields
    const requiredFields = ['rainfall', 'temperature', 'humidity', 'soil_type', 'crop_type', 'area']
    const missingFields = requiredFields.filter(field => !formData[field])

    if (missingFields.length > 0) {
      setError(`Please fill in all fields: ${missingFields.join(', ')}`)
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const payload = {
        ...formData,
        rainfall: parseFloat(formData.rainfall),
        temperature: parseFloat(formData.temperature),
        humidity: parseFloat(formData.humidity),
        area: parseFloat(formData.area)
      }

      const response = await predictCrop(payload)
      setResult(response)

      // Smooth scroll to result
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to get prediction. Please try again.')
      console.error('Prediction error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      rainfall: '',
      temperature: '',
      humidity: '',
      soil_type: '',
      crop_type: '',
      area: ''
    })
    setResult(null)
    setError(null)
    setTouched({})
  }

  const getSelectedCropInfo = () => {
    const crop = cropTypes.find(c => c.value === formData.crop_type)
    return crop
  }

  const getSelectedSoilInfo = () => {
    const soil = soilTypes.find(s => s.value === formData.soil_type)
    return soil
  }

  return (
    <section id="prediction-form" className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-40 right-20 w-64 h-64 bg-green-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fadeInUp">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <i className="fas fa-chart-line text-green-400 text-sm" />
            <span className="text-green-400 text-sm font-medium">Smart Prediction Engine</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent">
              Make Your Prediction
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Enter your farm details to get accurate yield and profit predictions powered by advanced AI
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-6 md:p-8 shadow-2xl hover:shadow-green-500/10 transition-all duration-500">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Weather Inputs */}
            <div>
              <h3 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                <i className="fas fa-cloud-sun-rain" />
                Weather Conditions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Rainfall */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-slate-300 font-medium text-sm">
                    <i className="fas fa-tint text-blue-400" />
                    Rainfall (mm)
                  </label>
                  <input
                    type="number"
                    name="rainfall"
                    value={formData.rainfall}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g., 800"
                    step="0.01"
                    className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300 ${getFieldError('rainfall') && touched.rainfall
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-700 focus:border-green-500 focus:ring-green-500/20'
                      }`}
                  />
                  {touched.rainfall && getFieldError('rainfall') && (
                    <p className="text-red-400 text-xs flex items-center gap-1">
                      <i className="fas fa-exclamation-circle" />
                      {getFieldError('rainfall')}
                    </p>
                  )}
                </div>

                {/* Temperature */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-slate-300 font-medium text-sm">
                    <i className="fas fa-thermometer-half text-orange-400" />
                    Temperature (°C)
                  </label>
                  <input
                    type="number"
                    name="temperature"
                    value={formData.temperature}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g., 25"
                    step="0.01"
                    className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300 ${getFieldError('temperature') && touched.temperature
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-700 focus:border-green-500 focus:ring-green-500/20'
                      }`}
                  />
                  {touched.temperature && getFieldError('temperature') && (
                    <p className="text-red-400 text-xs flex items-center gap-1">
                      <i className="fas fa-exclamation-circle" />
                      {getFieldError('temperature')}
                    </p>
                  )}
                </div>

                {/* Humidity */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-slate-300 font-medium text-sm">
                    <i className="fas fa-water text-cyan-400" />
                    Humidity (%)
                  </label>
                  <input
                    type="number"
                    name="humidity"
                    value={formData.humidity}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g., 70"
                    step="0.01"
                    min="0"
                    max="100"
                    className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300 ${getFieldError('humidity') && touched.humidity
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-700 focus:border-green-500 focus:ring-green-500/20'
                      }`}
                  />
                  {touched.humidity && getFieldError('humidity') && (
                    <p className="text-red-400 text-xs flex items-center gap-1">
                      <i className="fas fa-exclamation-circle" />
                      {getFieldError('humidity')}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Soil and Crop Selection */}
            <div>
              <h3 className="text-lg font-semibold text-green-400 mb-4 flex items-center gap-2">
                <i className="fas fa-seedling" />
                Field Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Soil Type */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-slate-300 font-medium text-sm">
                    <i className="fas fa-mountain text-amber-400" />
                    Soil Type
                  </label>
                  <select
                    name="soil_type"
                    value={formData.soil_type}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-slate-200 focus:outline-none focus:ring-2 transition-all duration-300 cursor-pointer ${getFieldError('soil_type') && touched.soil_type
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-700 focus:border-green-500 focus:ring-green-500/20'
                      }`}
                  >
                    <option value="">Select soil type</option>
                    {soilTypes.map(soil => (
                      <option key={soil.value} value={soil.value}>
                        {soil.icon} {soil.value} - {soil.description}
                      </option>
                    ))}
                  </select>
                  {getSelectedSoilInfo() && (
                    <p className="text-slate-400 text-xs">
                      <i className="fas fa-info-circle mr-1" />
                      {getSelectedSoilInfo().description}
                    </p>
                  )}
                </div>

                {/* Crop Type */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-slate-300 font-medium text-sm">
                    <i className="fas fa-wheat-alt text-green-400" />
                    Crop Type
                  </label>
                  <select
                    name="crop_type"
                    value={formData.crop_type}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-slate-200 focus:outline-none focus:ring-2 transition-all duration-300 cursor-pointer ${getFieldError('crop_type') && touched.crop_type
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : 'border-slate-700 focus:border-green-500 focus:ring-green-500/20'
                      }`}
                  >
                    <option value="">Select crop type</option>
                    {cropTypes.map(crop => (
                      <option key={crop.value} value={crop.value}>
                        {crop.icon} {crop.value} ({crop.season}) - {crop.temp}
                      </option>
                    ))}
                  </select>
                  {getSelectedCropInfo() && (
                    <p className="text-slate-400 text-xs flex items-center gap-2">
                      <span><i className="fas fa-calendar-alt mr-1" />Season: {getSelectedCropInfo().season}</span>
                      <span><i className="fas fa-thermometer-half mr-1" />Ideal: {getSelectedCropInfo().temp}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Area */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-slate-300 font-medium text-sm">
                <i className="fas fa-chart-area text-purple-400" />
                Area (hectares)
              </label>
              <input
                type="number"
                name="area"
                value={formData.area}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g., 10"
                step="0.01"
                className={`w-full px-4 py-3 bg-slate-900/50 border rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300 ${getFieldError('area') && touched.area
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                    : 'border-slate-700 focus:border-green-500 focus:ring-green-500/20'
                  }`}
              />
              <p className="text-slate-500 text-xs">1 hectare = 2.47 acres</p>
              {touched.area && getFieldError('area') && (
                <p className="text-red-400 text-xs flex items-center gap-1">
                  <i className="fas fa-exclamation-circle" />
                  {getFieldError('area')}
                </p>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 animate-shake">
                <p className="text-red-400 flex items-center gap-2">
                  <i className="fas fa-exclamation-triangle" />
                  {error}
                </p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="group relative flex-1 px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold overflow-hidden shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-chart-line" />
                      Get Prediction
                      <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300" />
                    </>
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-4 bg-slate-700/50 border border-slate-600 text-slate-300 rounded-xl font-semibold hover:bg-slate-700 hover:border-green-500/50 hover:text-green-400 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <i className="fas fa-redo-alt group-hover:rotate-180 transition-transform duration-500" />
                Reset Form
              </button>
            </div>
          </form>

          {/* Loading State */}
          {loading && (
            <div className="mt-8 py-12 border-t border-slate-700/50">
              <Loader />
            </div>
          )}

          {/* Result */}
          {result && (
            <div id="result-section" className="mt-8 pt-8 border-t border-slate-700/50 animate-fadeInUp">
              <ResultCard result={result} />
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.5s ease-out;
        }
        
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </section>
  )
}

export default PredictionForm