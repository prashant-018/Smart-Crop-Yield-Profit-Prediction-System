import React from 'react'
import HeroSection from '../components/HeroSection'
import PredictionForm from '../components/PredictionForm'

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900">
      <HeroSection />
      <PredictionForm />

      {/* Features Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-sm font-medium">Smart Agriculture</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent">
                Why Choose Smart Crop?
              </span>
            </h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Advanced AI technology for modern agriculture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-brain text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-green-400 mb-4">AI-Powered</h3>
                <p className="text-slate-400 leading-relaxed">
                  Advanced machine learning algorithms trained on thousands of agricultural datasets for accurate predictions.
                </p>
                <div className="mt-6 flex items-center text-green-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <i className="fas fa-arrow-right ml-2 text-xs" />
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-bolt text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-green-400 mb-4">Real-Time</h3>
                <p className="text-slate-400 leading-relaxed">
                  Get instant predictions and insights to make timely decisions for your farming operations.
                </p>
                <div className="mt-6 flex items-center text-green-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <i className="fas fa-arrow-right ml-2 text-xs" />
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-chart-line text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-green-400 mb-4">Data-Driven</h3>
                <p className="text-slate-400 leading-relaxed">
                  Make informed decisions based on comprehensive analysis of weather, soil, and crop data.
                </p>
                <div className="mt-6 flex items-center text-green-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <i className="fas fa-arrow-right ml-2 text-xs" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 via-green-500/5 to-slate-900/0" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
              <i className="fas fa-cog text-green-400 text-xs animate-spin" />
              <span className="text-green-400 text-sm font-medium">Simple Process</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent">
                How It Works
              </span>
            </h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              Simple steps to get your predictions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="group text-center relative">
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-xl shadow-green-500/20 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-3">
                  1
                </div>
                {/* Connector line */}
                <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-gradient-to-r from-green-500/50 to-transparent -translate-y-1/2" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-3">Enter Data</h3>
              <p className="text-slate-400 leading-relaxed">
                Input your farm's weather, soil, and crop information
              </p>
            </div>

            {/* Step 2 */}
            <div className="group text-center relative">
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-xl shadow-green-500/20 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-3">
                  2
                </div>
                <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-gradient-to-r from-green-500/50 to-transparent -translate-y-1/2" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-3">AI Analysis</h3>
              <p className="text-slate-400 leading-relaxed">
                Our ML model processes your data instantly
              </p>
            </div>

            {/* Step 3 */}
            <div className="group text-center relative">
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-xl shadow-green-500/20 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-3">
                  3
                </div>
                <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-gradient-to-r from-green-500/50 to-transparent -translate-y-1/2" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-3">Get Results</h3>
              <p className="text-slate-400 leading-relaxed">
                Receive accurate yield and profit predictions
              </p>
            </div>

            {/* Step 4 */}
            <div className="group text-center">
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center text-3xl font-bold shadow-xl shadow-green-500/20 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-3">
                  4
                </div>
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-3">Take Action</h3>
              <p className="text-slate-400 leading-relaxed">
                Make informed decisions for better profits
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-20">
            <button className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full font-semibold text-white shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/40 transform hover:-translate-y-1 transition-all duration-300">
              <i className="fas fa-seedling mr-2" />
              Start Your Journey
              <i className="fas fa-arrow-right ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Add custom styles for grid pattern */}
      <style jsx>{`
        .bg-grid-white {
          background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
        }
      `}</style>
    </div>
  )
}

export default Home