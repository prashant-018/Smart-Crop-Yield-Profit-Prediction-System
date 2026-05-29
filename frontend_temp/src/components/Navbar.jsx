import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import LanguageSwitcher from './LanguageSwitcher'

const Navbar = () => {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-green-500/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <span className="text-2xl">🌾</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              Smart Crop
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${isActive('/')
                  ? 'bg-green-500/20 text-green-400 font-semibold'
                  : 'text-slate-300 hover:text-green-400 hover:bg-green-500/10'
                }`}
            >
              Home
            </Link>
            <Link
              to="/features"
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${isActive('/features')
                  ? 'bg-green-500/20 text-green-400 font-semibold'
                  : 'text-slate-300 hover:text-green-400 hover:bg-green-500/10'
                }`}
            >
              Features
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${isActive('/about')
                  ? 'bg-green-500/20 text-green-400 font-semibold'
                  : 'text-slate-300 hover:text-green-400 hover:bg-green-500/10'
                }`}
            >
              About
            </Link>
            <LanguageSwitcher />
            <button className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-green-500/30">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-300 hover:text-green-400 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-fadeIn">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition-all duration-300 ${isActive('/')
                  ? 'bg-green-500/20 text-green-400 font-semibold'
                  : 'text-slate-300 hover:text-green-400 hover:bg-green-500/10'
                }`}
            >
              Home
            </Link>
            <Link
              to="/features"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition-all duration-300 ${isActive('/features')
                  ? 'bg-green-500/20 text-green-400 font-semibold'
                  : 'text-slate-300 hover:text-green-400 hover:bg-green-500/10'
                }`}
            >
              Features
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-lg transition-all duration-300 ${isActive('/about')
                  ? 'bg-green-500/20 text-green-400 font-semibold'
                  : 'text-slate-300 hover:text-green-400 hover:bg-green-500/10'
                }`}
            >
              About
            </Link>
            <button className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
