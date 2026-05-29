import React from 'react'

const HeroSection = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById('prediction-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900" />
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-emerald-500/5" />

      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-[30rem] h-[30rem] bg-emerald-500/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow animation-delay-4000" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-8 animate-fadeInUp">
          {/* Enhanced Badge */}
          <div className="inline-flex items-center space-x-2 bg-green-500/10 backdrop-blur-sm border border-green-500/30 rounded-full px-6 py-2.5 shadow-lg shadow-green-500/10 animate-pulse-border">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-green-400 text-sm font-medium tracking-wide">✨ AI-Powered Agriculture 2.0</span>
            <span className="text-green-400/50 text-xs">⚡</span>
          </div>

          {/* Main Heading with enhanced animation */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Smart Crop Yield
              </span>
              <br />
              <span className="text-transparent bg-gradient-to-r from-slate-200 via-white to-slate-300 bg-clip-text">
                & Profit Prediction
              </span>
            </h1>
          </div>

          {/* Description with typewriter effect */}
          <p className="text-slate-300 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed backdrop-blur-sm">
            Harness the power of machine learning to predict crop yields and maximize profits.
            Make data-driven decisions for <span className="text-green-400 font-semibold">sustainable</span> and
            <span className="text-green-400 font-semibold"> profitable</span> farming.
          </p>

          {/* Enhanced CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-6">
            <button
              onClick={scrollToForm}
              className="group relative px-9 py-4.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/40 shadow-xl shadow-green-500/30"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative flex items-center gap-2">
                <i className="fas fa-chart-line text-xl" />
                Start Prediction
                <i className="fas fa-arrow-right text-lg group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>

            <button className="group px-9 py-4.5 bg-slate-800/50 backdrop-blur-sm border-2 border-slate-700 text-slate-300 rounded-2xl font-semibold text-lg hover:bg-slate-800 hover:border-green-500/50 hover:text-green-400 transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center gap-2">
                <i className="fas fa-play-circle text-xl" />
                Learn More
                <i className="fas fa-info-circle text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </span>
            </button>
          </div>

          {/* Enhanced Stats with animations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-20 max-w-4xl mx-auto">
            <div className="group relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">
                  95%
                </div>
                <div className="text-slate-300 font-medium mt-2">Accuracy Rate</div>
                <div className="text-slate-500 text-sm mt-1">±2% margin</div>
                <div className="mt-3 h-1 w-full bg-slate-700/50 rounded-full overflow-hidden">
                  <div className="h-full w-[95%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-slide-in" />
                </div>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">
                  10K+
                </div>
                <div className="text-slate-300 font-medium mt-2">Predictions Made</div>
                <div className="text-slate-500 text-sm mt-1">Global farmers</div>
                <div className="mt-3 flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-leaf text-green-500/40 text-xs animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-green-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-2xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
              <div className="relative">
                <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">
                  50+
                </div>
                <div className="text-slate-300 font-medium mt-2">Crop Types</div>
                <div className="text-slate-500 text-sm mt-1">And growing</div>
                <div className="mt-3 flex flex-wrap justify-center gap-1">
                  {['🌾', '🌽', '🍅', '🌻', '🍎'].map((emoji, i) => (
                    <span key={i} className="text-lg animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
                      {emoji}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
            <div className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={scrollToForm}>
              <span className="text-slate-400 text-xs tracking-wider uppercase">Scroll to explore</span>
              <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center">
                <div className="w-1.5 h-2 bg-green-400 rounded-full mt-2 animate-scroll-down" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles */}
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
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            width: 0%;
          }
          to {
            width: 95%;
          }
        }
        
        @keyframes scrollDown {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(10px);
            opacity: 0;
          }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        
        .animate-slide-in {
          animation: slideIn 1s ease-out;
        }
        
        .animate-scroll-down {
          animation: scrollDown 1.5s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .animate-pulse-border {
          animation: pulse-border 2s ease-in-out infinite;
        }
        
        @keyframes pulse-border {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.2);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(74, 222, 128, 0);
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;