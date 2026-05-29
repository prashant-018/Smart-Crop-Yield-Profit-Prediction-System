import React, { useState } from 'react'

const DiseaseDetection = () => {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImage(file)
      setResult(null)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const detectDisease = async () => {
    if (!image) return

    setLoading(true)

    // Simulate AI detection (replace with actual API call)
    setTimeout(() => {
      const diseases = [
        {
          name: 'Healthy Leaf',
          confidence: 95,
          isHealthy: true,
          treatment: 'No treatment needed. Continue regular care and monitoring.'
        },
        {
          name: 'Leaf Blight',
          confidence: 92,
          isHealthy: false,
          treatment: 'Apply copper-based fungicide. Remove and destroy affected leaves. Ensure proper spacing for air circulation.'
        },
        {
          name: 'Powdery Mildew',
          confidence: 88,
          isHealthy: false,
          treatment: 'Use sulfur-based spray or neem oil. Improve air circulation and reduce humidity around plants.'
        }
      ]

      const detected = diseases[Math.floor(Math.random() * diseases.length)]
      setResult(detected)
      setLoading(false)
    }, 2000)
  }

  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
      <div className="flex items-center mb-6">
        <div className="text-4xl mr-4">🔬</div>
        <div>
          <h2 className="text-2xl font-bold text-green-400">Crop Disease Detection</h2>
          <p className="text-slate-400">Upload leaf image for AI analysis</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Upload Area */}
        <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-green-500/50 transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="disease-upload"
          />
          <label htmlFor="disease-upload" className="cursor-pointer">
            {preview ? (
              <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
            ) : (
              <div>
                <div className="text-6xl mb-4">📷</div>
                <p className="text-slate-300 mb-2">Click to upload leaf image</p>
                <p className="text-slate-500 text-sm">PNG, JPG up to 10MB</p>
              </div>
            )}
          </label>
        </div>

        {/* Analyze Button */}
        {preview && !result && (
          <button
            onClick={detectDisease}
            disabled={loading}
            className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-green-500/30 disabled:opacity-50"
          >
            {loading ? 'Analyzing...' : 'Detect Disease'}
          </button>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-green-400 mt-4">AI is analyzing the image...</p>
          </div>
        )}

        {/* Result Card */}
        {result && !loading && (
          <div className={`animate-fadeIn bg-slate-900/50 rounded-xl p-6 border-2 ${result.isHealthy ? 'border-green-500' : 'border-red-500'
            }`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex items-center">
                <span className="text-3xl mr-3">{result.isHealthy ? '✅' : '⚠️'}</span>
                Detection Result
              </h3>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${result.isHealthy
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-red-500/20 text-red-400'
                }`}>
                {result.isHealthy ? 'Healthy' : 'Disease Detected'}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-slate-400 text-sm mb-1">Disease Name</p>
                <p className="text-2xl font-bold text-white">{result.name}</p>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-2">Confidence Level</p>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-3 rounded-full transition-all duration-1000 ${result.isHealthy
                          ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                          : 'bg-gradient-to-r from-red-500 to-orange-600'
                        }`}
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>
                  <span className={`font-bold text-lg ${result.isHealthy ? 'text-green-400' : 'text-red-400'
                    }`}>
                    {result.confidence}%
                  </span>
                </div>
              </div>

              <div className={`rounded-lg p-4 border ${result.isHealthy
                  ? 'bg-green-500/10 border-green-500/30'
                  : 'bg-red-500/10 border-red-500/30'
                }`}>
                <p className={`font-semibold mb-2 flex items-center ${result.isHealthy ? 'text-green-400' : 'text-red-400'
                  }`}>
                  <span className="mr-2">💊</span>
                  Treatment Recommendation
                </p>
                <p className="text-slate-300 text-sm">{result.treatment}</p>
              </div>

              <button
                onClick={() => {
                  setResult(null)
                  setPreview(null)
                  setImage(null)
                }}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 text-slate-300 rounded-xl font-semibold hover:bg-slate-700 hover:border-green-500/50 transition-all duration-300"
              >
                Analyze Another Image
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DiseaseDetection
