"use client"

import { useEffect, useRef, useState } from "react"

const PATHWAY = [
  {
    num: "01",
    title: "Future driver",
    text: "Interested in becoming a professional truck driver",
    video: "/videos/stage-1-truck.mp4",
  },
  {
    num: "02",
    title: "Our platform",
    text: "Connecting future drivers with transport companies offering financial support",
    video: "/videos/step-2-platform.mp4",
  },
  {
    num: "03",
    title: "Transport company",
    text: "Full or partial financing of driving licence and professional qualifications",
    video: "/videos/stage-3-ship.mp4",
  },
  {
    num: "04",
    title: "C / CE + professional qualification",
    text: "Obtaining the required professional qualifications",
    video: "/videos/step-4-handshake.mp4",
  },
  {
    num: "05",
    title: "Professional driver",
    text: "Starting a career with the sponsoring transport company, subject to agreed conditions",
    video: "/videos/stage-2-fleet.mp4",
  },
]

export default function BeyondRecruitmentStage() {
  const pathwayRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [fill, setFill] = useState(0)
  const [manualVideo, setManualVideo] = useState<number | null>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = pathwayRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const anchor = window.innerHeight * 0.45
      const raw = (anchor - rect.top) / Math.max(1, rect.height - 80)
      setFill(Math.min(1, Math.max(0, raw)))

      let best = 0
      itemRefs.current.forEach((node, idx) => {
        if (!node) return
        const r = node.getBoundingClientRect()
        if (r.top <= anchor + 40) best = idx
      })
      setActive(best)
      setManualVideo(null)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // 1-to-1 mapping: each of the 5 steps has its own dedicated stock video
  const currentVideo = manualVideo ?? active

  return (
    <section id="beyond" className="relative isolate scroll-mt-24 bg-forest-950 text-white">
      {/* Entire-section full-bleed sticky background stock videos (1 dedicated clip per step 01..05) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-x-clip">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          {PATHWAY.map((step, idx) => (
            <video
              key={step.video}
              src={step.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                currentVideo === idx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          {/* Clean dark legibility scrim (preserves natural footage while keeping text crisp) */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,20,15,0.72)_0%,rgba(3,20,15,0.58)_50%,rgba(3,20,15,0.82)_100%)]" />
        </div>
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 py-28 sm:py-36 lg:px-10">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-mint-300 sm:text-5xl lg:text-[3.6rem]">
            Beyond Recruitment
          </h2>
          <p className="mt-5 text-2xl font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-3xl lg:text-[2.35rem]">
            Moving drivers between companies doesn&rsquo;t solve the shortage.
          </p>
          <p className="mt-4 text-xl font-medium leading-snug tracking-[-0.015em] text-white/80 sm:text-2xl">
            We want to help grow the driver pool itself.
          </p>
        </div>

        {/* Scroll-driven sponsorship pathway over full-bleed video */}
        <div ref={pathwayRef} className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left sticky column: editorial context */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="space-y-4 text-[15px] leading-relaxed text-white/85">
              <p>
                Europe&rsquo;s transport industry needs a new generation of professional drivers. However, the financial
                cost of obtaining a professional truck driving licence and the required qualifications can represent a
                significant barrier for people considering entering the profession.
              </p>
              <p>
                Our ambition is therefore to connect future drivers directly with transport companies willing to fully
                or partially finance their driving licence and professional qualifications in exchange for a potential
                future employment commitment.
              </p>
              <p>
                By connecting motivated individuals with transport companies willing to invest in their professional
                development, we aim to make the profession more accessible while helping employers build their future
                workforce.
              </p>
            </div>
          </div>

          {/* Right column: 5 pathway chapters + live vertical rail */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="relative pl-8">
              <div aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-px bg-white/25" />
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 w-[2px] -translate-x-[0.5px] origin-top bg-mint-300 transition-transform duration-100 will-change-transform"
                style={{ height: "calc(100% - 16px)", transform: `scaleY(${fill})` }}
              />
              <ol className="space-y-12">
                {PATHWAY.map((step, i) => {
                  const isCurrent = i === active
                  const isPast = i <= active
                  return (
                    <li
                      key={step.title}
                      ref={(el) => {
                        itemRefs.current[i] = el
                      }}
                      onClick={() => setManualVideo(i)}
                      className={`relative cursor-pointer transition-opacity duration-300 ${
                        isPast || currentVideo === i ? "opacity-100" : "opacity-55 hover:opacity-85"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[36.5px] top-1.5 h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                          isCurrent ? "bg-mint-300 ring-4 ring-mint-300/30" : isPast ? "bg-mint-300" : "bg-white/40"
                        }`}
                      />
                      <h3
                        className={`text-xl font-medium tracking-tight ${
                          isCurrent ? "text-mint-300" : "text-white"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/80">{step.text}</p>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
