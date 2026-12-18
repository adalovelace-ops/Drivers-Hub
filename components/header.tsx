"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, User, Menu, X, Phone } from "lucide-react"

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const nav = [
    { name: "INVENTORY", href: "/inventory" },
    { name: "FINANCING", href: "/financing" },
    { name: "LOCATIONS", href: "/locations" },
    { name: "SERVICE", href: "/service" },
    { name: "THE LIFT SHOP", href: "/lift-shop" },
    { name: "HOW WE'RE DIFFERENT", href: "/how-different" },
  ]

  return (
    <header className="bg-emerald-950 text-white sticky top-0 z-50">
      {/* top bar */}
      <div className="hidden md:flex justify-between items-center px-6 py-2 text-sm border-b border-emerald-900">
        <div className="flex gap-4">
          <span className="text-emerald-300">{"🚚 FREE NATIONWIDE SHIPPING"}</span>
          <span className="text-emerald-700">{"|"}</span>
          <span className="text-emerald-300">{"⭐ 30+ YEARS IN BUSINESS"}</span>
        </div>

        <div className="flex gap-6">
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

      {/* main nav */}
      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center">
          <img
            src="/placeholder.svg?height=80&width=120"
            alt="Lifted Trucks 30th Anniversary"
            className="h-16 w-auto"
          />
        </Link>

        {/* desktop */}
        <nav className="hidden lg:flex items-center space-x-8">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition-colors hover:text-emerald-300 ${pathname === n.href ? "text-emerald-300" : ""
                }`}
            >
              {n.name}
            </Link>
          ))}

          <div className="flex items-center gap-4 pl-8">
            <button className="hover:text-emerald-300">
              <Search className="h-5 w-5" />
            </button>
            <button className="hover:text-emerald-300">
              <User className="h-5 w-5" />
            </button>
          </div>
        </nav>

        {/* hamburger */}
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="lg:hidden bg-emerald-950 border-t border-emerald-900 px-6 py-4 space-y-4">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block font-medium hover:text-emerald-300"
            >
              {n.name}
            </Link>
          ))}

          <div className="flex items-center gap-4 pt-4 border-t border-emerald-900">
            <button className="hover:text-emerald-300">
              <Search className="h-5 w-5" />
            </button>
            <button className="hover:text-emerald-300">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
