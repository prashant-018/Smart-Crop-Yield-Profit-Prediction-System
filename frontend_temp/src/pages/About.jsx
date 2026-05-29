import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 py-20 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-green-500/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="max-w-5xl mx-auto relative">
        {/* Header with enhanced animation */}
        <div className="text-center mb-20 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
            <span className="text-green-400 text-sm font-medium">About Us</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent animate-gradient">
              About Smart Crop
            </span>
          </h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            Revolutionizing agriculture with artificial intelligence
          </p>
        </div>

        {/* Mission - Enhanced Card */}
        <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 mb-8 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-3xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
          <div className="relative">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-bullseye text-3xl text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Our Mission
              </h2>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed">
              At Smart Crop, we're dedicated to empowering farmers with cutting-edge AI technology.
              Our mission is to make precision agriculture accessible to everyone, helping farmers
              maximize their yields and profits while promoting sustainable farming practices.
            </p>
          </div>
        </div>

        {/* Technology - Enhanced with Stats */}
        <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 mb-8 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-3xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
          <div className="relative">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-microchip text-3xl text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Our Technology
              </h2>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Our platform leverages advanced machine learning algorithms trained on extensive
              agricultural datasets. We analyze multiple factors including:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                "Weather patterns and rainfall data",
                "Soil composition and quality",
                "Crop-specific requirements",
                "Historical yield data",
                "Market trends and pricing",
                "Environmental conditions"
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 text-slate-300 group/item hover:translate-x-1 transition-transform duration-200">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <i className="fas fa-check text-green-400 text-xs" />
                  </div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Features - Grid Layout with Icons */}
        <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 mb-8 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-3xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
          <div className="relative">
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-star text-3xl text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Key Features
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: "fa-chart-line",
                  title: "95%+ Accuracy",
                  desc: "Our ML models achieve exceptional accuracy in yield predictions"
                },
                {
                  icon: "fa-clock",
                  title: "Real-Time Analysis",
                  desc: "Get instant predictions and insights without any delays"
                },
                {
                  icon: "fa-mouse-pointer",
                  title: "User-Friendly",
                  desc: "Simple, intuitive design anyone can use"
                },
                {
                  icon: "fa-database",
                  title: "Comprehensive Data",
                  desc: "Support for multiple crop types and conditions"
                }
              ].map((feature, index) => (
                <div key={index} className="border-l-4 border-green-500 pl-5 py-2 hover:pl-6 transition-all duration-300">
                  <div className="flex items-center mb-2">
                    <i className={`fas ${feature.icon} text-green-400 mr-2 text-lg`} />
                    <h3 className="text-xl font-semibold text-slate-200">{feature.title}</h3>
                  </div>
                  <p className="text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section with Stats */}
        <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 mb-12 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 rounded-3xl group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-500" />
          <div className="relative">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mr-5 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-users text-3xl text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Our Team
              </h2>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              We're a team of agricultural scientists, data scientists, and software engineers
              passionate about using technology to solve real-world farming challenges. Our diverse
              expertise allows us to create solutions that are both technically advanced and
              practically useful for farmers.
            </p>

            {/* Team Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-slate-700/50">
              {[
                { value: "10+", label: "Team Members", icon: "fa-user" },
                { value: "5+", label: "Years Experience", icon: "fa-calendar" },
                { value: "50K+", label: "Farmers Helped", icon: "fa-leaf" },
                { value: "99%", label: "Satisfaction Rate", icon: "fa-smile" }
              ].map((stat, index) => (
                <div key={index} className="text-center group/stat">
                  <i className={`fas ${stat.icon} text-green-400 text-2xl mb-2 block group-hover/stat:scale-110 transition-transform duration-300`} />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced CTA Button */}
        <div className="text-center">
          <a
            href="/"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold text-lg overflow-hidden shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300 hover:-translate-y-1"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <i className="fas fa-seedling text-xl" />
            <span>Try Smart Crop Now</span>
            <i className="fas fa-arrow-right text-xl group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Add custom styles */}
      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        .animate-ping {
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  )
}

export default About