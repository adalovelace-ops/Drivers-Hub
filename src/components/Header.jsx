"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Search, User, Menu, X, Phone } from "lucide-react"

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navigationItems = [
    { name: "INVENTORY", path: "/inventory" },
    { name: "FINANCING", path: "/financing" },
    { name: "LOCATIONS", path: "/locations" },
    { name: "SERVICE", path: "/service" },
    { name: "THE LIFT SHOP", path: "/lift-shop" },
    { name: "HOW WE'RE DIFFERENT", path: "/how-different" },
  ]

  return (
    <header className="bg-black text-white relative z-50 sticky top-0">
      {/* Top contact bar */}
      <div className="hidden md:flex justify-between items-center px-6 py-2 text-sm border-b border-gray-800">
        <div className="flex items-center gap-4">
          <span className="text-orange-500">🚚 FREE NATIONWIDE SHIPPING</span>
          <span className="text-gray-400">|</span>
          <span className="text-orange-500">⭐ 30+ YEARS IN BUSINESS</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <span className="font-bold">LIFTED TRUCKS:</span> 844-702-2401
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <span className="font-bold">THE LIFT SHOP:</span> 844-622-5123
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center">
          <img
            src="/placeholder.svg?height=80&width=120&text=Lifted+Trucks+30th"
            alt="Lifted Trucks 30th Anniversary"
            className="h-16 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`hover:text-orange-500 transition-colors font-medium text-sm ${
                location.pathname === item.path ? "text-orange-500" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}

          <div className="flex items-center space-x-4 ml-8">
            <button className="text-white hover:text-orange-500 transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button className="text-white hover:text-orange-500 transition-colors">
              <User className="h-5 w-5" />
            </button>
          </div>
        </nav>

        {/* Mobile menu button */}
        <button className="lg:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-black border-t border-gray-800">
          <nav className="flex flex-col p-6 space-y-4">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="hover:text-orange-500 transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 pt-4 border-t border-gray-800">
              <button className="text-white hover:text-orange-500 transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="text-white hover:text-orange-500 transition-colors">
                <User className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
