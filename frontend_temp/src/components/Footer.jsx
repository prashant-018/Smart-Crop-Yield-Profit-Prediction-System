import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/", icon: "fa-home" },
    { name: "About", href: "/about", icon: "fa-info-circle" },
    { name: "Features", href: "#features", icon: "fa-star" },
    { name: "How It Works", href: "#how-it-works", icon: "fa-cogs" },
    { name: "Documentation", href: "#", icon: "fa-book" },
    { name: "Privacy Policy", href: "#", icon: "fa-shield-alt" }
  ];

  const socialLinks = [
    { name: "Twitter", icon: "fa-twitter", href: "#", color: "hover:text-[#1DA1F2]" },
    { name: "GitHub", icon: "fa-github", href: "#", color: "hover:text-[#333]" },
    { name: "LinkedIn", icon: "fa-linkedin", href: "#", color: "hover:text-[#0077B5]" },
    { name: "Facebook", icon: "fa-facebook", href: "#", color: "hover:text-[#1877F2]" }
  ];

  const services = [
    { name: "Crop Prediction", icon: "fa-seedling" },
    { name: "Yield Analysis", icon: "fa-chart-line" },
    { name: "Weather Integration", icon: "fa-cloud-sun" },
    { name: "Market Insights", icon: "fa-chart-bar" }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 border-t border-green-500/20 mt-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] animate-pulse delay-1000" />

      {/* Decorative line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand Section - Enhanced */}
          <div className="space-y-5">
            <div className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-leaf text-2xl text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent animate-gradient">
                Smart Crop
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI-powered crop yield and profit prediction system revolutionizing modern agriculture with precision and intelligence.
            </p>

            {/* Social Links */}
            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 rounded-full bg-slate-800/50 border border-slate-700/50 flex items-center justify-center text-slate-400 transition-all duration-300 hover:scale-110 hover:border-green-500/50 ${social.color}`}
                >
                  <i className={`fab ${social.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - Enhanced */}
          <div>
            <h3 className="text-green-400 font-semibold mb-5 text-lg flex items-center gap-2">
              <i className="fas fa-link text-sm" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-slate-400 hover:text-green-400 transition-all duration-300 hover:translate-x-1"
                  >
                    <i className={`fas ${link.icon} text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services - New Section */}
          <div>
            <h3 className="text-green-400 font-semibold mb-5 text-lg flex items-center gap-2">
              <i className="fas fa-cog text-sm" />
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, idx) => (
                <li key={idx}>
                  <div className="flex items-center gap-2 text-slate-400 group cursor-default">
                    <i className={`fas ${service.icon} text-green-400 text-sm w-5`} />
                    <span className="group-hover:text-green-300 transition-colors duration-300">
                      {service.name}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section - Enhanced */}
          <div>
            <h3 className="text-green-400 font-semibold mb-5 text-lg flex items-center gap-2">
              <i className="fas fa-address-card text-sm" />
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 group">
                <i className="fas fa-envelope text-green-400 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                <a href="mailto:info@smartcrop.com" className="text-sm hover:text-green-400 transition-colors duration-300 break-all">
                  info@smartcrop.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400 group">
                <i className="fas fa-phone-alt text-green-400 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                <a href="tel:+15551234567" className="text-sm hover:text-green-400 transition-colors duration-300">
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400 group">
                <i className="fas fa-map-marker-alt text-green-400 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm">
                  Agriculture Tech Hub<br />
                  Silicon Valley, CA 94301
                </span>
              </li>
            </ul>

            {/* Newsletter Signup */}
            <div className="mt-6 pt-4 border-t border-slate-800/50">
              <p className="text-slate-400 text-xs mb-3">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-300 placeholder-slate-500 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/50 transition-all"
                />
                <button className="px-3 py-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white text-sm font-medium hover:shadow-lg hover:shadow-green-500/30 transition-all duration-300 hover:scale-105">
                  <i className="fas fa-paper-plane" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Enhanced */}
        <div className="border-t border-slate-800/50 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 text-slate-500 text-sm">
              <i className="fas fa-copyright text-xs" />
              <p>{currentYear} Smart Crop Prediction. All rights reserved.</p>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-500 hover:text-green-400 text-xs transition-colors duration-300 flex items-center gap-1">
                <i className="fas fa-shield-alt text-xs" />
                Terms
              </a>
              <a href="#" className="text-slate-500 hover:text-green-400 text-xs transition-colors duration-300 flex items-center gap-1">
                <i className="fas fa-lock text-xs" />
                Privacy
              </a>
              <a href="#" className="text-slate-500 hover:text-green-400 text-xs transition-colors duration-300 flex items-center gap-1">
                <i className="fas fa-cookie-bite text-xs" />
                Cookies
              </a>
            </div>

            {/* Back to Top Button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-400 text-sm hover:border-green-500/50 hover:text-green-400 transition-all duration-300 hover:-translate-y-1"
            >
              <i className="fas fa-arrow-up text-xs group-hover:animate-bounce" />
              Back to Top
            </button>
          </div>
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
    </footer>
  );
};

export default Footer;