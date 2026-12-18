"use client"

import { useState } from "react"
import { useOnboarding } from "./onboarding-modal"
import { ArrowRight } from "./icons"

const COMMUNITIES = [
  {
    id: "active",
    tag: "01",
    status: "Ready now",
    title: "Active drivers",
    text: "Professional drivers actively looking for their next opportunity.",
    cta: "Join as an active driver",
  },
  {
    id: "passive",
    tag: "02",
    status: "Private & selective",
    title: "Passive drivers",
    text: "Qualified drivers who are not actively job searching but are open to the right opportunity.",
    cta: "Stay open privately",
  },
  {
    id: "future",
    tag: "03",
    status: "Next generation",
    title: "Future drivers",
    text: "People interested in entering professional driving who need information, training and a pathway into the profession.",
    cta: "Explore the pathway",
  },
] as const

export default function CommunityNetwork() {
  const [selected, setSelected] = useState(0)
  const { open } = useOnboarding()

  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-neutral-950/75 text-mint-100 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      {/* 3 clean interactive community rows */}
      <div className="divide-y divide-white/10">
        {COMMUNITIES.map((c, i) => {
          const active = selected === i
          return (
            <div
              key={c.id}
              onMouseEnter={() => setSelected(i)}
              onClick={() => setSelected(i)}
              className={`group relative cursor-pointer px-6 py-6 transition-colors duration-200 sm:px-8 sm:py-7 ${
                active ? "bg-white/[0.07]" : "hover:bg-white/[0.03]"
              }`}
            >
              {/* Subtle left indicator */}
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-200 ${
                  active ? "bg-mint-300 opacity-100" : "opacity-0"
                }`}
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="flex items-baseline gap-4">
                  <span
                    className={`text-[13px] font-medium tabular-nums transition-colors ${
                      active ? "text-mint-300" : "text-mint-300/55"
                    }`}
                  >
                    {c.tag}
                  </span>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-mint-300">{c.title}</h3>
                </div>
                <span className="text-[12px] font-medium text-mint-200/75">{c.status}</span>
              </div>

              <div className="mt-3 sm:pl-9">
                <p className="text-[15px] leading-relaxed text-mint-100/85">{c.text}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    open("driver")
                  }}
                  className={`mt-4 inline-flex items-center gap-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-300 ${
                    active ? "text-mint-300 hover:text-mint-100" : "text-mint-300/75 hover:text-mint-200"
                  }`}
                >
                  {c.cta}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Minimal single-line routing footer */}
      <div className="border-t border-white/15 bg-black/45 px-6 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] font-medium text-mint-200/70">
          <div className="flex items-center gap-2">
            {COMMUNITIES.map((c, i) => (
              <span key={c.id} className="inline-flex items-center gap-2">
                <span className={selected === i ? "text-mint-300" : "text-mint-200/50"}>
                  {c.title.replace(" drivers", "")}
                </span>
                {i < 2 && <span className="text-mint-200/25">/</span>}
              </span>
            ))}
          </div>

          <ArrowRight className="hidden h-3.5 w-3.5 text-mint-300/50 sm:block" aria-hidden="true" />

          <span className="text-mint-300">Drivers Hub Europe</span>

          <ArrowRight className="hidden h-3.5 w-3.5 text-mint-300/50 sm:block" aria-hidden="true" />

          <span className="text-mint-100">Transport companies across Europe</span>
        </div>
      </div>
    </div>
  )
}
