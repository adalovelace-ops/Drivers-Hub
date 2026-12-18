"use client"

import { useEffect, useState } from "react"
import BrandLogo from "./brand-logo"
import { ArrowRight, Menu, X } from "./icons"

const NAV = [
  { label: "For Drivers", href: "#for-drivers" },
  { label: "For Transport Companies", href: "#for-companies" },
  { label: "Partners", href: "#partners" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* announcement strip */}
      <div className="bg-mint-300 text-forest-950">
        <a
          href="#join"
          className="mx-auto flex h-9 max-w-[1280px] items-center justify-center gap-2 px-6 text-[12px] font-medium tracking-wide lg:px-10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-forest-900 motion-safe:animate-pulse" aria-hidden="true" />
          Founding network now open for drivers, transport companies and partners
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* main banner */}
      <div
        className={`border-b transition-colors duration-300 ${scrolled ? "border-white/10 bg-forest-950/95 backdrop-blur-md" : "border-transparent bg-forest-950/70 backdrop-blur-sm"
          }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-6 lg:px-10">
          <a href="#top" aria-label="Drivers Hub home" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-mint-300">
            <BrandLogo />
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="py-2 text-[14px] font-medium text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-mint-300"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#join"
              className="hidden min-h-10 items-center gap-2 rounded-lg bg-white px-4 text-[13px] font-semibold text-forest-950 transition-colors hover:bg-mint-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-300 sm:inline-flex"
            >
              Join the network
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* mobile menu */}
      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-108px)] overflow-y-auto bg-forest-950 px-5 pb-10 pt-4 lg:hidden">
          <ul className="divide-y divide-white/10">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 text-xl font-semibold tracking-tight text-white"
                >
                  {n.label}
                  <ArrowRight className="h-5 w-5 text-mint-300" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#join"
            onClick={() => setOpen(false)}
            className="mt-8 flex h-12 items-center justify-center rounded-lg bg-mint-300 text-sm font-semibold uppercase tracking-wider text-forest-950"
          >
            Join the network
          </a>
        </div>
      )}
    </header>
  )
}

