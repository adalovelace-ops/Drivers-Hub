"use client"

import { useEffect, useRef, useState } from "react"

/** Coordinates in normalized SVG viewBox 0..1000 x 0..500 matching europe-map.png (2465x1237) */
const ORIGIN = { x: 525, y: 158, label: "Europe · Launch Market" }

const DESTINATIONS = [
  { id: "na", label: "North America", x: 205, y: 178, ctrlX: 355, ctrlY: 58, delay: 0.28 },
  { id: "sa", label: "South America", x: 305, y: 355, ctrlX: 380, ctrlY: 220, delay: 0.44 },
  { id: "af", label: "Africa", x: 535, y: 335, ctrlX: 552, ctrlY: 245, delay: 0.56 },
  { id: "me", label: "Middle East", x: 635, y: 228, ctrlX: 588, ctrlY: 162, delay: 0.68 },
  { id: "as", label: "Asia-Pacific", x: 815, y: 195, ctrlX: 685, ctrlY: 72, delay: 0.82 },
  { id: "au", label: "Australia", x: 855, y: 388, ctrlX: 745, ctrlY: 215, delay: 0.96 },
]

export default function GlobalMapStage() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting)
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={stageRef} className="mx-auto mt-14 max-w-[1280px] px-6 pb-24 lg:px-10 lg:pb-32">
      {/* Flat lay transparent map stage directly on white background */}
      <div className="relative aspect-[2465/1237] w-full">
          {/* High-res transparent dotted world map */}
          <img
            src="/images/europe-map.png"
            alt="Dotted world map with Europe highlighted and global network connections"
            loading="lazy"
            className="relative z-10 h-full w-full select-none object-contain contrast-[1.08] saturate-[1.12]"
          />

          {/* Animated SVG global connection arcs originating from Europe */}
          <svg
            viewBox="0 0 1000 500"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hub-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06372A" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#147558" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#4FC995" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {active &&
              DESTINATIONS.map((d) => {
                const path = `M ${ORIGIN.x} ${ORIGIN.y} Q ${d.ctrlX} ${d.ctrlY} ${d.x} ${d.y}`
                const isHover = hoveredId === d.id
                return (
                  <g key={d.id}>
                    {/* Base arc drawing smoothly outward from Europe */}
                    <path
                      d={path}
                      pathLength={1}
                      fill="none"
                      stroke="url(#hub-arc-grad)"
                      strokeWidth={isHover ? 2.4 : 1.5}
                      strokeOpacity={isHover ? 0.95 : 0.5}
                      className="map-arc-draw"
                      style={{ animationDelay: `${d.delay}s` }}
                    />
                    {/* Traveling light pulse packet */}
                    <path
                      d={path}
                      pathLength={1}
                      fill="none"
                      stroke="#06372A"
                      strokeWidth={isHover ? 3 : 2.2}
                      strokeLinecap="round"
                      className="map-arc-packet"
                      style={{ animationDelay: `${d.delay + 0.5}s` }}
                    />
                  </g>
                )
              })}
          </svg>

          {/* Destination continent location pins (pop up as each arc arrives from Europe) */}
          {active &&
            DESTINATIONS.map((d) => {
              const isHover = hoveredId === d.id
              return (
                <div
                  key={d.id}
                  onMouseEnter={() => setHoveredId(d.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    left: `${(d.x / 1000) * 100}%`,
                    top: `${(d.y / 500) * 100}%`,
                    animationDelay: `${d.delay + 0.55}s`,
                  }}
                  className="map-pin-pop absolute z-30 cursor-pointer"
                  aria-label={d.label}
                >
                  {/* Subtle radar pulse ring at pin base */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-1/2 h-5 w-5 -translate-x-1/2 translate-y-1/2 rounded-full border border-forest-700/70 bg-mint-300/30 ${
                      isHover ? "scale-150" : "map-radar"
                    }`}
                  />

                  {/* Ground contact dot */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-forest-900 ring-1 ring-white"
                  />

                  {/* Matching teardrop location pin */}
                  <svg
                    viewBox="0 0 64 82"
                    className={`relative h-9 w-7 drop-shadow-[0_8px_12px_rgba(3,36,27,0.35)] transition-transform duration-200 sm:h-11 sm:w-9 ${
                      isHover ? "scale-115" : "scale-100"
                    }`}
                    aria-hidden="true"
                  >
                    <path
                      d="M32 3C16 3 3 16 3 32c0 20.5 29 46 29 46s29-25.5 29-46C61 16 48 3 32 3Z"
                      fill="#0E5E47"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                      strokeLinejoin="round"
                    />
                    <circle cx="32" cy="31" r="10.5" fill="#86DDB7" />
                    <circle cx="32" cy="31" r="4" fill="#03241B" />
                  </svg>

                  {/* Always-visible continent name */}
                  <span
                    className={`pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-medium transition-colors duration-200 ${
                      isHover
                        ? "bg-forest-950 text-mint-300 shadow-md"
                        : "bg-white/90 text-forest-950 shadow-sm ring-1 ring-forest-900/10"
                    }`}
                  >
                    {d.label}
                  </span>
                </div>
              )
            })}

          {/* Europe oversized pop-up location pin (no label) */}
          {active && (
            <div
              style={{
                left: `${(ORIGIN.x / 1000) * 100}%`,
                top: `${(ORIGIN.y / 500) * 100}%`,
              }}
              className="map-pin-pop pointer-events-none absolute z-40"
              aria-label="Europe origin"
            >
              {/* Dual pulsing radar rings at pin ground point */}
              <span
                aria-hidden="true"
                className="map-radar absolute bottom-0 left-1/2 h-9 w-9 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-forest-800 bg-mint-300/40"
              />
              <span
                aria-hidden="true"
                className="map-radar absolute bottom-0 left-1/2 h-9 w-9 -translate-x-1/2 translate-y-1/2 rounded-full border border-forest-800/60"
                style={{ animationDelay: "1.1s" }}
              />

              {/* Ground contact dot */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-forest-950 ring-2 ring-white"
              />

              {/* Oversized crisp teardrop location pin */}
              <svg
                viewBox="0 0 64 82"
                className="relative h-16 w-12 drop-shadow-[0_14px_18px_rgba(3,36,27,0.45)] sm:h-20 sm:w-16"
                aria-hidden="true"
              >
                <path
                  d="M32 3C16 3 3 16 3 32c0 20.5 29 46 29 46s29-25.5 29-46C61 16 48 3 32 3Z"
                  fill="#06372A"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <circle cx="32" cy="31" r="11" fill="#86DDB7" />
                <circle cx="32" cy="31" r="4.5" fill="#03241B" />
              </svg>
            </div>
          )}
      </div>
    </div>
  )
}
