"use client"

import { useEffect, useRef, useState } from "react"

/** Edge-to-edge thin black-and-white road with 3D green EU truck driving right-to-left on scroll. */
export default function RoadTruckDivider() {
  const roadRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = roadRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.min(1, Math.max(0, (vh * 0.95 - rect.top) / (vh * 0.9 + rect.height)))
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

  const txVw = 102 - progress * 160
  const rotateY = (0.5 - progress) * 10

  return (
    <div
      ref={roadRef}
      className="relative w-full overflow-x-clip bg-white pt-20 sm:pt-28"
      style={{ perspective: "1400px" }}
    >
      {/* 3D Green European Truck flipped to face LEFT, driving Right -> Left all the way across viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[18px] left-0 z-20 will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${txVw}vw, 0, 32px) rotateY(${rotateY}deg)`,
        }}
      >
        <img
          src="/images/green-euro-truck.png"
          alt=""
          loading="lazy"
          className="w-[56vw] max-w-[560px] -scale-x-100 select-none drop-shadow-[0_14px_12px_rgba(0,0,0,0.45)]"
        />
      </div>

      {/* Full-bleed thin black road with crisp white edge & dashed center markings */}
      <div aria-hidden="true" className="relative z-10 h-9 w-full overflow-hidden bg-neutral-950 shadow-sm">
        <div className="absolute inset-x-0 top-1 h-[1.5px] bg-white/85" />
        <div
          className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, #ffffff 0px, #ffffff 28px, transparent 28px, transparent 54px)",
          }}
        />
        <div className="absolute inset-x-0 bottom-1 h-[1.5px] bg-white/85" />
      </div>
    </div>
  )
}
