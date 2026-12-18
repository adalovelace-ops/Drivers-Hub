"use client"

import { useState } from "react"
import BrandLogo from "./brand-logo"
import { useOnboarding } from "./onboarding-modal"
import { ArrowRight, Building2, ShieldCheck, Steering } from "./icons"

const DRIVER_GROUPS = [
  { name: "Active drivers", note: "Actively looking for their next opportunity" },
  { name: "Passive drivers", note: "Open to the right offer, privately" },
  { name: "Future drivers", note: "Entering driving via financed training" },
]

const COMPANY_POINTS = [
  { name: "Targeted reach", note: "Reach relevant C / CE driver segments" },
  { name: "Transparent offers", note: "Clear salary, routes & home-time" },
  { name: "Future workforce", note: "Sponsor new drivers into your fleet" },
]

export default function RoadInfographic() {
  const [activeRow, setActiveRow] = useState<number | null>(null)
  const { open } = useOnboarding()

  return (
    <div className="mt-14">
      {/* Full-bleed edge-to-edge 3-row alternating showcase: [← Image | D], [DH | → Green Logo], [← Image | TC] */}
      <div
        onMouseLeave={() => setActiveRow(null)}
        className="relative left-1/2 w-screen -translate-x-1/2 divide-y divide-forest-900/15 border-y border-forest-900/15"
      >
        {/* ROW 1: [ ← Driver Hero Image ] | [ D — Drivers ] */}
        <article
          onMouseEnter={() => setActiveRow(0)}
          onClick={() => setActiveRow(activeRow === 0 ? null : 0)}
          className="group relative flex min-h-[260px] cursor-pointer flex-col-reverse overflow-hidden bg-white transition-colors duration-300 lg:flex-row"
        >
          {/* Left expanding visual panel (slides open to the left on hover) */}
          <div
            className={`relative overflow-hidden bg-neutral-900 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${activeRow === 0
              ? "h-60 w-full opacity-100 lg:h-auto lg:w-[52%]"
              : "h-0 w-full opacity-0 lg:h-auto lg:w-[14%] lg:opacity-35"
              }`}
          >
            <img
              src="/images/hero-driver-eu.jpg"
              alt="European truck driver checking his phone in front of a dark green European truck"
              loading="lazy"
              className={`h-full w-full object-cover object-[72%_center] transition-transform duration-700 ${activeRow === 0 ? "scale-100" : "scale-110"
                }`}
            />
          </div>

          {/* Right content column (D) */}
          <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Steering className="h-5 w-5 text-forest-800" aria-hidden="true" />
                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-forest-950 sm:text-3xl">Drivers</h3>
                </div>
                <span className="text-[12px] font-medium text-forest-700">01</span>
              </div>

              <ul className="mt-6 grid gap-5 sm:grid-cols-3">
                {DRIVER_GROUPS.map((g) => (
                  <li key={g.name} className="border-t border-forest-900/10 pt-3">
                    <p className="text-[14px] font-medium text-forest-950">{g.name}</p>
                    <p className="mt-1 text-[13px] leading-snug text-forest-900/65">{g.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                open("driver")
              }}
              className="mt-7 inline-flex w-fit items-center gap-2 text-[13px] font-medium text-forest-800 transition-colors hover:text-forest-950"
            >
              I&rsquo;m a driver
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* ROW 2: [ DH — Drivers Hub ] | [ → Deep Green Logo Panel ] */}
        <article
          onMouseEnter={() => setActiveRow(1)}
          onClick={() => setActiveRow(activeRow === 1 ? null : 1)}
          className="group relative flex min-h-[260px] cursor-pointer flex-col overflow-hidden bg-forest-950 text-white transition-colors duration-300 lg:flex-row"
        >
          {/* Left content column (DH) */}
          <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-mint-300" aria-hidden="true" />
                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">Our platform</h3>
                </div>
                <span className="text-[12px] font-medium text-mint-300">02</span>
              </div>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/80">
                One transparent European network connecting today&rsquo;s drivers, future drivers, and fleets &mdash;
                with salary upfront and full driver privacy.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-[13px] text-mint-200">
                <li>&bull; Direct connections, zero job-board spam</li>
                <li>&bull; Salary &amp; home-time shown on every role</li>
                <li>&bull; Employer-funded C / CE licence pathway</li>
              </ul>
            </div>

            <p className="mt-6 text-[12px] font-medium uppercase tracking-[0.16em] text-mint-300">
              European driver network
            </p>
          </div>

          {/* Right expanding deep-green logo showcase panel (slides open to the right on hover) */}
          <div
            className={`relative flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#0E5E47_0%,#06372A_60%,#03241B_100%)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${activeRow === 1
              ? "h-56 w-full opacity-100 lg:h-auto lg:w-[52%]"
              : "h-0 w-full opacity-0 lg:h-auto lg:w-[14%] lg:border-l lg:border-white/10 lg:opacity-45"
              }`}
          >
            <div
              className={`px-8 transition-all duration-500 ${activeRow === 1 ? "scale-100 opacity-100" : "scale-75 opacity-60"
                }`}
            >
              <BrandLogo tone="light" className="h-20 w-auto sm:h-24" />
            </div>
          </div>
        </article>

        {/* ROW 3: [ ← Transport Companies Image ] | [ TC — Transport Companies ] */}
        <article
          onMouseEnter={() => setActiveRow(2)}
          onClick={() => setActiveRow(activeRow === 2 ? null : 2)}
          className="group relative flex min-h-[260px] cursor-pointer flex-col-reverse overflow-hidden bg-white transition-colors duration-300 lg:flex-row"
        >
          {/* Left expanding visual panel (slides open to the left on hover) */}
          <div
            className={`relative overflow-hidden bg-neutral-900 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${activeRow === 2
              ? "h-60 w-full opacity-100 lg:h-auto lg:w-[52%]"
              : "h-0 w-full opacity-0 lg:h-auto lg:w-[14%] lg:opacity-35"
              }`}
          >
            <img
              src="/images/tc-terminal.jpg"
              alt="European intermodal container terminal with green and terracotta container stacks"
              loading="lazy"
              className={`h-full w-full object-cover object-center transition-transform duration-700 ${activeRow === 2 ? "scale-100" : "scale-110"
                }`}
            />
          </div>

          {/* Right content column (TC) */}
          <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-forest-800" aria-hidden="true" />
                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-forest-950 sm:text-3xl">
                    Transport Companies
                  </h3>
                </div>
                <span className="text-[12px] font-medium text-forest-700">03</span>
              </div>

              <ul className="mt-6 grid gap-5 sm:grid-cols-3">
                {COMPANY_POINTS.map((p) => (
                  <li key={p.name} className="border-t border-forest-900/10 pt-3">
                    <p className="text-[14px] font-medium text-forest-950">{p.name}</p>
                    <p className="mt-1 text-[13px] leading-snug text-forest-900/65">{p.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                open("company")
              }}
              className="mt-7 inline-flex w-fit items-center gap-2 text-[13px] font-medium text-forest-800 transition-colors hover:text-forest-950"
            >
              Join the pilot
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>

      {/* Trusted by seamless infinite right-to-left logo carousel */}
      <div className="mt-14">
        <p className="text-center text-[12px] font-medium uppercase tracking-[0.2em] text-forest-900/45">
          Trusted by
        </p>
        <div
          className="relative mt-7 overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div className="logo-marquee flex w-max items-center">
            {[0, 1].map((dup) => (
              <div key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24">
                {[1, 2, 3, 4, 5, 6].map((slot) => (
                  <img
                    key={`${dup}-${slot}`}
                    src="/images/drivers-hub-logo-dark.png"
                    alt={`Partner ${slot}`}
                    loading="lazy"
                    className="h-10 w-auto shrink-0 select-none object-contain grayscale opacity-45 transition-opacity duration-200 hover:opacity-80"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
