"use client"

import { useEffect, useRef, useState } from "react"
import AerialTransportVisual from "./aerial-transport-video"

/** 2px top reading-progress bar driven by page scroll. */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`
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

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent">
      <div ref={barRef} className="h-full origin-left scale-x-0 bg-mint-300 will-change-transform" />
    </div>
  )
}

/** Scroll-driven word illumination: words light up progressively as the block crosses the viewport. */
export function WordHighlight({
  text,
  emphasis,
  className = "",
}: {
  text: string
  emphasis?: string
  className?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [progress, setProgress] = useState(1)

  const words = text.split(" ")
  const emphasisWords = emphasis ? emphasis.split(" ") : []
  const total = words.length + emphasisWords.length

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.88
      const end = vh * 0.28
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.45)))
      setProgress(p)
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

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const threshold = i / total
        const lit = Math.min(1, Math.max(0.2, (progress - threshold) * 8 + 0.2))
        return (
          <span key={`w-${i}`} style={{ opacity: lit }} className="transition-opacity duration-75">
            {w}{" "}
          </span>
        )
      })}
      {emphasisWords.map((w, i) => {
        const idx = words.length + i
        const threshold = idx / total
        const lit = Math.min(1, Math.max(0.2, (progress - threshold) * 8 + 0.2))
        return (
          <span key={`e-${i}`} style={{ opacity: lit }} className="text-forest-800 transition-opacity duration-75">
            {w}{i < emphasisWords.length - 1 ? " " : ""}
          </span>
        )
      })}
    </p>
  )
}

/** 3D scroll-driven zoomed green European truck passing left-to-right across the sentences, lighting words in its wake. */
export function TruckScrollPass({
  text,
  emphasis,
}: {
  text: string
  emphasis: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const words = text.split(" ")
  const emphasisWords = emphasis.split(" ")
  const total = words.length + emphasisWords.length

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when block enters bottom of screen, 1 when block approaches top
      const p = Math.min(1, Math.max(0, (vh * 0.92 - rect.top) / (vh * 0.85 + rect.height * 0.55)))
      setProgress(p)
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

  // Giant tractor + transparent striped cargo rig drives edge-to-edge left -> right across entire screen
  const txVw = -115 + progress * 235
  const centerFactor = Math.sin(progress * Math.PI)
  const scale = 1.0 + centerFactor * 0.06
  const rotateY = (progress - 0.5) * 8

  return (
    <div
      ref={wrapRef}
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip pb-10 pt-24 sm:pb-12 sm:pt-32 lg:pb-14 lg:pt-44"
      style={{ perspective: "1400px" }}
    >
      {/* Underlying long sentence readable right through the transparent striped cargo */}
      <div className="mx-auto max-w-[1280px] px-6 pb-20 sm:pb-24 lg:px-10 lg:pb-28">
        <p className="relative z-10 max-w-4xl text-2xl font-medium leading-[1.38] tracking-[-0.02em] text-forest-950 sm:text-3xl lg:text-[2.2rem]">
          {words.map((w, i) => {
            const threshold = (i / total) * 0.85
            const lit = Math.min(1, Math.max(0.18, (progress - threshold) * 7 + 0.18))
            return (
              <span key={`w-${i}`} style={{ opacity: lit }} className="transition-opacity duration-75">
                {w}{" "}
              </span>
            )
          })}
          {emphasisWords.map((w, i) => {
            const idx = words.length + i
            const threshold = (idx / total) * 0.85
            const lit = Math.min(1, Math.max(0.18, (progress - threshold) * 7 + 0.18))
            return (
              <span key={`e-${i}`} style={{ opacity: lit }} className="text-forest-800 transition-opacity duration-75">
                {w}
                {i < emphasisWords.length - 1 ? " " : ""}
              </span>
            )
          })}
        </p>
      </div>

      {/* Giant standalone 3D green European tractor pulling a transparent striped cargo trailer grounded on the road */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[22px] left-0 z-20 flex items-end will-change-transform sm:bottom-[26px] lg:bottom-[30px]"
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${txVw}vw, 0, 40px) scale(${scale}) rotateY(${rotateY}deg)`,
          transformOrigin: "bottom center",
        }}
      >
        {/* Transparent striped cargo trailer (sentences show right through it) */}
        <div className="relative -mr-[18%] mb-[2%] flex h-[270px] w-[520px] shrink-0 flex-col justify-between sm:h-[380px] sm:w-[740px] lg:h-[470px] lg:w-[920px]">
          {/* Translucent corrugated vertical-striped cargo box */}
          <div
            className="relative h-[72%] w-full border-[3px] border-forest-900/55 bg-forest-900/[0.06] backdrop-blur-[1px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(6,55,42,0.16) 0px, rgba(6,55,42,0.16) 10px, rgba(134,221,183,0.06) 10px, transparent 10px, transparent 28px)",
            }}
          >
            {/* Top & bottom structural aluminum/forest rails */}
            <div className="absolute inset-x-0 top-0 h-2.5 bg-forest-950/65" />
            <div className="absolute inset-x-0 bottom-0 h-2.5 bg-forest-950/75" />
            {/* Subtle diagonal glass specular sheen */}
            <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_25%,rgba(255,255,255,0.28)_42%,transparent_54%)]" />
          </div>

          {/* Trailer under-chassis beam + 3 realistic photorealistic spinning axles */}
          <div className="relative flex h-[28%] w-full items-end pl-[9%] pr-[20%]">
            {/* Metallic dark-charcoal chassis rail */}
            <div className="absolute inset-x-0 top-0 h-3.5 bg-gradient-to-b from-neutral-700 to-neutral-950 shadow-md" />
            {/* Rear bumper + amber/red tail marker */}
            <div className="absolute left-0 top-3.5 h-5 w-2.5 bg-neutral-900">
              <div className="h-2.5 w-full bg-red-600/90" />
            </div>
            {/* 3-axle photorealistic European trailer wheels (matched 1:1 to cab tires + scroll-driven spin) */}
            <div className="relative z-10 flex items-center gap-2 sm:gap-3 lg:gap-3.5">
              {[0, 1, 2].map((w) => (
                <img
                  key={w}
                  src="/images/euro-truck-wheel.png"
                  alt=""
                  loading="lazy"
                  style={{ transform: `rotate(${progress * 1440}deg)` }}
                  className="h-[78px] w-[78px] shrink-0 select-none drop-shadow-[0_14px_12px_rgba(0,0,0,0.42)] sm:h-[110px] sm:w-[110px] lg:h-[136px] lg:w-[136px]"
                />
              ))}
            </div>
            {/* Side underrun guard + landing gear leg */}
            <div className="mb-8 ml-5 hidden h-2.5 flex-1 bg-gradient-to-b from-neutral-500 to-neutral-700 sm:block" />
            <div className="ml-auto mr-[8%] h-[78%] w-2.5 bg-gradient-to-r from-neutral-800 to-neutral-950" />
          </div>
        </div>

        {/* Giant 3D standalone green European cab pulling the transparent cargo */}
        <img
          src="/images/green-euro-cab.png"
          alt=""
          loading="lazy"
          className="relative z-10 h-[300px] w-auto max-w-none shrink-0 select-none drop-shadow-[0_20px_18px_rgba(0,0,0,0.45)] sm:h-[420px] lg:h-[520px]"
        />
      </div>

      {/* Full-bleed thin black-and-white road grounding the truck tires */}
      <div aria-hidden="true" className="relative z-10 h-10 w-full overflow-hidden bg-neutral-950 shadow-sm sm:h-11">
        <div className="absolute inset-x-0 top-1.5 h-[1.5px] bg-white/85" />
        <div
          className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #ffffff 0px, #ffffff 30px, transparent 30px, transparent 58px)",
          }}
        />
        <div className="absolute inset-x-0 bottom-1.5 h-[1.5px] bg-white/85" />
      </div>
    </div>
  )
}

/** Smooth number count-up transition (0 -> target) triggered whenever scrolled into view. */
export function CounterRoll({
  target,
  prefix = "",
  suffix = "",
  delay = 0,
  duration = 2000,
  className = "",
  showBar = false,
}: {
  target: number
  prefix?: string
  suffix?: string
  delay?: number
  duration?: number
  className?: string
  showBar?: boolean
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [display, setDisplay] = useState(0)
  const [ratio, setRatio] = useState(0)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    let raf = 0
    let timer = 0

    const startCount = () => {
      if (timer) clearTimeout(timer)
      if (raf) cancelAnimationFrame(raf)
      setDisplay(0)
      setRatio(0)
      timer = window.setTimeout(() => {
        const t0 = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / duration)
          const eased = 1 - Math.pow(1 - t, 4)
          setDisplay(Math.round(target * eased))
          setRatio(eased)
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      }, delay)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startCount()
        } else {
          if (timer) clearTimeout(timer)
          if (raf) cancelAnimationFrame(raf)
          setDisplay(0)
          setRatio(0)
        }
      },
      { threshold: 0.1 },
    )

    io.observe(el)
    return () => {
      io.disconnect()
      if (timer) clearTimeout(timer)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [target, delay, duration])

  return (
    <div ref={rootRef}>
      <span className={`block tabular-nums ${className}`}>
        {prefix}
        {display.toLocaleString("en-US")}
        {suffix}
      </span>
      {showBar && (
        <div aria-hidden="true" className="mt-5 h-[2px] w-full bg-forest-900/10">
          <div
            className="h-full origin-left bg-forest-700 will-change-transform"
            style={{ transform: `scaleX(${ratio})` }}
          />
        </div>
      )}
    </div>
  )
}

export type PathwayStep = {
  title: string
  text: string
}

/** Sticky scroll-driven pathway: tracks active chapter and fills vertical progress line as user scrolls. */
export function PinnedPathway({ steps }: { steps: PathwayStep[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [fill, setFill] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = containerRef.current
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
  }, [steps.length])

  return (
    <div ref={containerRef} className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-start">
      {/* Left sticky column: top-view aerial transport visual (1 truck -> many trucks -> land to ship) */}
      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <AerialTransportVisual progress={fill} activeStep={active} />
        <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-[13px] text-white/65">
          <span className="font-medium text-white">{steps[active]?.title}</span>
          <span className="tabular-nums text-mint-300">
            0{active + 1} / 0{steps.length}
          </span>
        </div>
      </div>

      {/* Right scrolling chapters with live vertical rail */}
      <div className="lg:col-span-7 lg:pl-6">
        <p className="text-[13px] font-medium text-white/55">The sponsorship pathway</p>
        <div className="relative mt-8 pl-8">
          <div aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-px bg-white/15" />
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 w-[2px] -translate-x-[0.5px] origin-top bg-mint-300 transition-transform duration-100 will-change-transform"
            style={{ height: "calc(100% - 16px)", transform: `scaleY(${fill})` }}
          />
          <ol className="space-y-12">
            {steps.map((step, i) => {
              const isCurrent = i === active
              const isPast = i <= active
              return (
                <li
                  key={step.title}
                  ref={(el) => {
                    itemRefs.current[i] = el
                  }}
                  className={`relative transition-opacity duration-300 ${isPast ? "opacity-100" : "opacity-45"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[36.5px] top-1.5 h-2.5 w-2.5 rounded-full transition-colors duration-300 ${isCurrent ? "bg-mint-300 ring-4 ring-mint-300/25" : isPast ? "bg-mint-300" : "bg-white/30"
                      }`}
                  />
                  <span className="text-[12px] font-medium tabular-nums text-mint-300">0{i + 1}</span>
                  <h3 className={`mt-1 text-xl font-medium tracking-tight ${isCurrent ? "text-mint-300" : "text-white"}`}>
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/70">{step.text}</p>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-14 space-y-4 border-t border-white/15 pt-10 text-[15px] leading-relaxed text-white/70">
          <p>
            Europe&rsquo;s transport industry needs a new generation of professional drivers. However, the financial cost
            of obtaining a professional truck driving licence and the required qualifications can represent a significant
            barrier for people considering entering the profession.
          </p>
          <p>
            Our ambition is therefore to connect future drivers directly with transport companies willing to fully or
            partially finance their driving licence and professional qualifications in exchange for a potential future
            employment commitment.
          </p>
          <p>
            By connecting motivated individuals with transport companies willing to invest in their professional
            development, we aim to make the profession more accessible while helping employers build their future
            workforce.
          </p>
        </div>
      </div>
    </div>
  )
}
