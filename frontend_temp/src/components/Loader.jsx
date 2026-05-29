import React from 'react'

const Loader = () => {
  const loadingMessages = [
    "Analyzing soil conditions...",
    "Processing weather data...",
    "Calculating yield predictions...",
    "Optimizing recommendations...",
    "Almost there..."
  ];

  const [messageIndex, setMessageIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-8">
      {/* Enhanced Loader Animation */}
      <div className="relative">
        {/* Outer pulsing rings */}
        <div className="absolute inset-0 -m-4">
          <div className="absolute inset-0 rounded-full border-2 border-green-500/20 animate-ping-slow" />
          <div className="absolute inset-0 rounded-full border-2 border-green-500/20 animate-ping-slower" />
        </div>

        {/* Main Loader Container */}
        <div className="relative w-24 h-24">
          {/* Background ring */}
          <div className="absolute inset-0 rounded-full border-4 border-green-500/10" />

          {/* Gradient outer ring */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-500/20 via-emerald-500/20 to-green-500/20 animate-spin-slow">
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-green-500" />
          </div>

          {/* Multiple spinning rings */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-b-green-400 animate-spin-reverse" />

          {/* Inner ring */}
          <div className="absolute inset-2 rounded-full border-2 border-transparent border-l-emerald-500 animate-spin" />

          {/* Center dot with ripple effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-ping" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        {/* Floating particles */}
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-green-400 rounded-full animate-float-particle" />
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-emerald-500 rounded-full animate-float-particle animation-delay-1000" />
        <div className="absolute top-1/2 -right-3 w-2 h-2 bg-green-300 rounded-full animate-float-particle animation-delay-2000" />
      </div>

      {/* Text Section with enhanced animations */}
      <div className="text-center space-y-3">
        <div className="relative">
          <p className="text-transparent bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text font-bold text-lg animate-gradient bg-[length:200%_auto]">
            {loadingMessages[messageIndex]}
          </p>
          {/* Animated underline */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full animate-pulse-width" />
        </div>

        <p className="text-slate-400 text-sm flex items-center justify-center gap-2">
          <i className="fas fa-microchip text-green-500/50 animate-pulse" />
          <span>AI processing in real-time</span>
          <span className="inline-flex gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </span>
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-64 mt-2">
        <div className="relative h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-emerald-500 to-green-500 rounded-full animate-progress bg-[length:200%_auto]" />
        </div>
        <div className="flex justify-between text-xs text-slate-500 mt-2">
          <span>Initializing</span>
          <span>Processing</span>
          <span>Complete</span>
        </div>
      </div>

      {/* Tip section */}
      <div className="mt-4 p-3 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl max-w-xs">
        <div className="flex items-start gap-2">
          <i className="fas fa-lightbulb text-yellow-500/70 text-sm mt-0.5" />
          <p className="text-xs text-slate-400">
            <span className="text-green-400 font-medium">Pro Tip:</span> Our AI analyzes multiple data points for accurate predictions
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          75%, 100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
        
        @keyframes ping-slower {
          0% {
            transform: scale(1);
            opacity: 0.6;
          }
          75%, 100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateY(-15px) scale(1.5);
            opacity: 0.5;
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
        
        @keyframes pulse-width {
          0%, 100% {
            width: 12px;
            opacity: 0.5;
          }
          50% {
            width: 48px;
            opacity: 1;
          }
        }
        
        @keyframes progress {
          0% {
            background-position: 100% 50%;
            width: 0%;
          }
          50% {
            width: 70%;
          }
          100% {
            background-position: 0% 50%;
            width: 100%;
          }
        }
        
        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .animate-ping-slower {
          animation: ping-slower 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 2s linear infinite;
        }
        
        .animate-float-particle {
          animation: float-particle 2s ease-in-out infinite;
        }
        
        .animate-gradient {
          animation: gradient 2s ease infinite;
        }
        
        .animate-pulse-width {
          animation: pulse-width 1.5s ease-in-out infinite;
        }
        
        .animate-progress {
          animation: progress 3s ease-in-out infinite;
          background-size: 200% auto;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default Loader;