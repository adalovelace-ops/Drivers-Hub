"use client"

import { useEffect, useState } from "react"
import { useOnboarding } from "./onboarding-modal"
import { ArrowRight } from "./icons"

const SLIDES = [
  {
    id: "industry",
    title: "Industry partners",
    text: "Truck manufacturers, truck equipment manufacturers, technology providers and other organisations supporting the European road transport ecosystem.",
    image: "/images/tc-terminal.jpg",
    alt: "European intermodal transport and logistics terminal",
  },
  {
    id: "education",
    title: "Education partners",
    text: "Truck driving schools, vocational institutions and professional training providers helping new generations enter the profession.",
    image: "/images/future-driver.jpg",
    alt: "Trainee driver at the wheel of a European driving-school truck with instructor",
  },
  {
    id: "community",
    title: "Community partners",
    text: "Brands and organisations interested in supporting and engaging Europe's professional driver community.",
    image: "/images/model-partners.jpg",
    alt: "European Union flags flying in front of a modern glass building",
  },
] as const

const INTERVAL_MS = 5500

export default function PartnersStageSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const { open } = useOnboarding()

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [paused, index])

  const active = SLIDES[index]

  return (
    <div className="relative w-full">
      {/* Compact overlapping stage wrap slider */}
      <div className="relative pt-2">
        {/* Right-aligned compact photo stage (1000ms smooth cross-fade + settle) */}
        <div className="relative ml-auto h-[270px] w-full overflow-hidden bg-forest-900 sm:h-[320px] sm:w-[86%]">
          {SLIDES.map((s, i) => {
            const isCurrent = i === index
            return (
              <div
                key={s.id}
                role="group"
                aria-label={`${i + 1} / ${SLIDES.length}`}
                aria-hidden={!isCurrent}
                style={{ transitionDuration: "1000ms" }}
                className={`absolute inset-0 transition-all ease-out ${
                  isCurrent ? "z-10 scale-100 opacity-100" : "z-0 scale-[1.04] opacity-0"
                }`}
              >
                <img src={s.image} alt={s.alt} loading="lazy" className="h-full w-full object-cover object-center" />
                <div aria-hidden="true" className="absolute inset-0 bg-black/15" />
              </div>
            )
          })}
        </div>

        {/* Left overlapping frosted editorial panel (matches reference overlap) */}
        <div className="relative z-20 -mt-14 w-[92%] bg-white/95 p-6 text-forest-950 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] backdrop-blur-md sm:absolute sm:left-0 sm:top-8 sm:mt-0 sm:w-[54%] sm:p-7">
          <div key={active.id} className="animate-in fade-in-0 duration-700">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-700">
              0{index + 1} / 0{SLIDES.length}
            </p>
            <h3 className="mt-2.5 text-2xl font-semibold leading-[1.1] tracking-[-0.025em] text-forest-950 sm:text-[1.75rem]">
              {active.title}
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-forest-900/80">{active.text}</p>
            <button
              type="button"
              onClick={() => open("partner")}
              aria-label={`Partner as ${active.title}`}
              className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-forest-800 transition-colors hover:text-forest-950"
            >
              <span>Partner with us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 3 overlapping slide selector tiles + animated progress underline */}
      <div className="relative z-30 mt-4 grid grid-cols-3 gap-2.5 sm:-mt-8 sm:gap-3 sm:pl-14">
        {SLIDES.map((s, i) => {
          const isCurrent = i === index
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`group relative flex flex-col justify-between bg-white px-3.5 py-3.5 text-left transition-all duration-300 sm:px-4 sm:py-4 ${
                isCurrent
                  ? "text-forest-950 shadow-lg"
                  : "bg-white/90 text-forest-900/70 hover:bg-white hover:text-forest-950"
              }`}
            >
              <span className="text-[12px] font-semibold leading-snug tracking-[-0.01em] sm:text-[13px]">
                {s.title}
              </span>
              <ArrowRight
                className={`mt-3 h-3.5 w-3.5 transition-transform duration-200 ${
                  isCurrent ? "translate-x-0.5 text-forest-800" : "text-forest-900/40 group-hover:translate-x-0.5"
                }`}
                aria-hidden="true"
              />
              {/* Bottom hairline + active live progress bar */}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2.5px] bg-forest-900/15">
                {isCurrent && (
                  <span
                    key={`${index}-${paused}`}
                    className={`block h-full origin-left bg-forest-800 ${paused ? "scale-x-100" : "stage-progress"}`}
                    style={{ animationDuration: `${INTERVAL_MS}ms` }}
                  />
                )}
              </span>
            </button>
          )
        })}
      </div>

      {/* Bottom-right subtle pause / play toggle matching reference */}
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slider" : "Pause slider"}
          className="grid h-7 w-7 place-items-center rounded-full border border-white/35 text-white/80 transition-colors hover:border-mint-300 hover:text-mint-300"
        >
          {paused ? (
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 fill-current" aria-hidden="true">
              <polygon points="3,1.5 10,6 3,10.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 fill-current" aria-hidden="true">
              <rect x="2.5" y="2" width="2.2" height="8" />
              <rect x="7.3" y="2" width="2.2" height="8" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
