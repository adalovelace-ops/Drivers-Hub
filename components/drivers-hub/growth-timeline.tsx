"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Megaphone, School, Users } from "./icons"

/** Full-bleed edge-to-edge winding S-curve road (viewBox 1440x480) */
const ROAD_PATH =
  "M -80 170 H 110 C 175 170 175 316 240 316 H 335 C 400 316 410 170 475 170 H 645 C 710 170 720 316 785 316 H 955 C 1020 316 1030 170 1095 170 H 1265 C 1325 170 1335 280 1395 280 H 1520"

const MILESTONES = [
  {
    num: "01",
    title: "Education partnerships",
    text: "Cooperation with driving schools and professional training providers to promote the platform and raise awareness of employment and employer-funded qualification opportunities.",
    icon: School,
    pinX: 288,
    pinY: 316,
    placement: "below" as const,
    triggerAt: 0.19,
  },
  {
    num: "02",
    title: "Field acquisition",
    text: "Direct engagement with professional drivers at relevant industry locations and events.",
    icon: MapPin,
    pinX: 560,
    pinY: 170,
    placement: "above" as const,
    triggerAt: 0.41,
  },
  {
    num: "03",
    title: "Digital acquisition",
    text: "Social media, targeted campaigns and driver-focused content, including the promotion of employer-funded opportunities for future drivers.",
    icon: Megaphone,
    pinX: 870,
    pinY: 316,
    placement: "below" as const,
    triggerAt: 0.63,
  },
  {
    num: "04",
    title: "Driver referrals",
    text: "Building the community through drivers themselves.",
    icon: Users,
    pinX: 1180,
    pinY: 170,
    placement: "above" as const,
    triggerAt: 0.84,
  },
]

export default function GrowthTimeline() {
  const trackRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const targetRef = useRef(0)
  const currentRef = useRef(0)
  const [smoothProgress, setSmoothProgress] = useState(0)
  const [truckPose, setTruckPose] = useState({ x: -40, y: 170, angle: 0 })

  // Read scroll progress across the tall sticky track so the truck moves slowly & clearly
  useEffect(() => {
    const readScroll = () => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const p = Math.min(1, Math.max(0, -rect.top / scrollable))
      targetRef.current = p
    }

    readScroll()
    window.addEventListener("scroll", readScroll, { passive: true })
    window.addEventListener("resize", readScroll, { passive: true })

    // Smooth inertial lerp loop so truck glides cleanly across mouse-wheel steps
    let raf = 0
    const loop = () => {
      const diff = targetRef.current - currentRef.current
      if (Math.abs(diff) > 0.0004) {
        currentRef.current += diff * 0.09
        setSmoothProgress(currentRef.current)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", readScroll)
      window.removeEventListener("resize", readScroll)
    }
  }, [])

  // Compute exact truck position & rotation tangent along the full-bleed SVG road
  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const total = path.getTotalLength()
    const dist = Math.min(total, Math.max(0, smoothProgress * total))
    const p1 = path.getPointAtLength(Math.max(0, dist - 2))
    const p2 = path.getPointAtLength(Math.min(total, dist + 2))
    const pt = path.getPointAtLength(dist)
    const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI
    setTruckPose({ x: pt.x, y: pt.y, angle })
  }, [smoothProgress])

  const jumpToPhase = (triggerAt: number) => {
    targetRef.current = Math.min(0.99, triggerAt + 0.02)
  }

  return (
    <section id="growth" className="scroll-mt-24 bg-paper text-ink">
      {/* Desktop: tall sticky scroll-track (260vh) for slow, clear edge-to-edge truck transition */}
      <div ref={trackRef} className="hidden lg:block lg:h-[260vh]">
        <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-x-clip py-12">
          {/* Header aligned to max-w-[1280px] */}
          <div className="mx-auto w-full max-w-[1280px] px-10">
            <h2 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-forest-950 xl:text-5xl">
              How we plan to grow the community
            </h2>
          </div>

          {/* Full-bleed edge-to-edge road stage (zero container/card boundary) */}
          <div className="relative mt-4 w-screen">
            <div className="relative aspect-[1440/480] w-full">
              <svg viewBox="0 0 1440 480" className="h-full w-full overflow-visible" aria-hidden="true">
                <defs>
                  <filter id="road-shadow" x="-5%" y="-15%" width="110%" height="145%">
                    <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#03241B" floodOpacity="0.18" />
                  </filter>

                  <filter id="truck-shadow" x="-30%" y="-40%" width="160%" height="180%">
                    <feDropShadow dx="2" dy="6" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.65" />
                  </filter>

                  <linearGradient id="pin-active-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#147558" />
                    <stop offset="55%" stopColor="#06372A" />
                    <stop offset="100%" stopColor="#031C15" />
                  </linearGradient>

                  <linearGradient id="headlight-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F5FFF9" stopOpacity="0.6" />
                    <stop offset="55%" stopColor="#86DDB7" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#86DDB7" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Realistic elevated dark asphalt highway edge-to-edge */}
                <g filter="url(#road-shadow)">
                  <path d={ROAD_PATH} fill="none" stroke="#0A3A2B" strokeWidth="54" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={ROAD_PATH} fill="none" stroke="#364A43" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={ROAD_PATH} fill="none" stroke="#131918" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={ROAD_PATH} fill="none" stroke="#1C2422" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
                  <path
                    ref={pathRef}
                    d={ROAD_PATH}
                    pathLength={1}
                    fill="none"
                    stroke="#0E5E47"
                    strokeOpacity="0.48"
                    strokeWidth="38"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="1"
                    strokeDashoffset={1 - smoothProgress}
                  />
                  <path d={ROAD_PATH} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="38" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={ROAD_PATH} fill="none" stroke="#151C1B" strokeWidth="35" strokeLinecap="round" strokeLinejoin="round" />
                  <path
                    d={ROAD_PATH}
                    pathLength={1}
                    fill="none"
                    stroke="#147558"
                    strokeOpacity="0.34"
                    strokeWidth="34"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="1"
                    strokeDashoffset={1 - smoothProgress}
                  />
                  <path
                    d={ROAD_PATH}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.88"
                    strokeWidth="2.2"
                    strokeDasharray="14 14"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Photorealistic 3D Top-Down Green EU Semi-Truck driving edge-to-edge */}
                <g transform={`translate(${truckPose.x}, ${truckPose.y}) rotate(${truckPose.angle})`}>
                  <polygon points="54,-8 136,-24 136,-2 54,-4" fill="url(#headlight-beam)" />
                  <polygon points="54,4 136,2 136,24 54,8" fill="url(#headlight-beam)" />
                  <image
                    href="/images/top-euro-truck.png"
                    x="-68"
                    y="-17"
                    width="126"
                    height="34"
                    preserveAspectRatio="xMidYMid meet"
                    filter="url(#truck-shadow)"
                  />
                </g>

                {/* 4 Highway milestone pins */}
                {MILESTONES.map((m) => {
                  const reached = smoothProgress >= m.triggerAt
                  return (
                    <g
                      key={`pin-${m.num}`}
                      transform={`translate(${m.pinX}, ${m.pinY})`}
                      className="cursor-pointer"
                      onClick={() => jumpToPhase(m.triggerAt)}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r={reached ? "8" : "6"}
                        fill="#FFFFFF"
                        stroke={reached ? "#06372A" : "#364A43"}
                        strokeWidth="2.5"
                      />
                      <g
                        transform={reached ? "translate(0, -10) scale(1.08)" : "translate(0, -8) scale(0.94)"}
                        filter="url(#road-shadow)"
                        className="transition-transform duration-500"
                      >
                        <path
                          d="M0 0 C -16 -14 -24 -25 -24 -38 A 24 24 0 1 1 24 -38 C 24 -25 16 -14 0 0 Z"
                          fill={reached ? "url(#pin-active-grad)" : "#FFFFFF"}
                          stroke={reached ? "#FFFFFF" : "#06372A"}
                          strokeWidth="2.5"
                        />
                        <text
                          x="0"
                          y="-32"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="600"
                          fill={reached ? "#86DDB7" : "#06372A"}
                        >
                          {m.num}
                        </text>
                      </g>
                    </g>
                  )
                })}
              </svg>

              {/* Unboxed words positioned directly at each pin, popping up cleanly as truck passes */}
              {MILESTONES.map((m) => {
                const Icon = m.icon
                const reached = smoothProgress >= m.triggerAt
                const isAbove = m.placement === "above"
                return (
                  <div
                    key={`label-${m.num}`}
                    onClick={() => jumpToPhase(m.triggerAt)}
                    style={{
                      left: `${(m.pinX / 1440) * 100}%`,
                      top: isAbove ? `${((m.pinY - 82) / 480) * 100}%` : `${((m.pinY + 38) / 480) * 100}%`,
                    }}
                    className={`absolute z-20 w-[270px] -translate-x-1/2 cursor-pointer text-center transition-all duration-700 ease-[cubic-bezier(0.22,1.2,0.36,1)] ${
                      isAbove ? "-translate-y-full" : ""
                    } ${
                      reached
                        ? "scale-100 opacity-100"
                        : isAbove
                          ? "translate-y-[-82%] scale-95 opacity-15"
                          : "translate-y-5 scale-95 opacity-15"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 text-forest-800">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <h3 className="text-[16px] font-medium tracking-[-0.015em] text-forest-950">{m.title}</h3>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-forest-900/75">{m.text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Closing thesis statement placed well below the road track on desktop */}
      <div className="mx-auto hidden max-w-[1280px] px-10 pb-28 pt-16 lg:block">
        <div className="border-l-4 border-forest-800 py-2 pl-7">
          <p className="max-w-4xl text-2xl font-medium leading-snug tracking-[-0.025em] text-forest-950 xl:text-4xl">
            The objective isn&rsquo;t simply to fill today&rsquo;s vacancies.{" "}
            <span className="text-forest-700">It&rsquo;s to help create tomorrow&rsquo;s drivers.</span>
          </p>
        </div>
      </div>

      {/* Mobile / tablet vertical unboxed road timeline */}
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:hidden">
        <h2 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-forest-950">
          How we plan to grow the community
        </h2>

        <ol className="relative mt-12 space-y-8 border-l-4 border-neutral-900 pl-7">
          {MILESTONES.map((m) => {
            const Icon = m.icon
            return (
              <li key={m.num} className="relative">
                <span className="absolute -left-[42px] top-0.5 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-forest-950 text-[11px] font-semibold text-mint-300 shadow">
                  {m.num}
                </span>
                <div className="flex items-center gap-2.5 text-forest-800">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-lg font-medium text-forest-950">{m.title}</h3>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-forest-900/75">{m.text}</p>
              </li>
            )
          })}
        </ol>

        <div className="mt-16 border-l-4 border-forest-800 py-2 pl-6">
          <p className="text-2xl font-medium leading-snug tracking-[-0.025em] text-forest-950">
            The objective isn&rsquo;t simply to fill today&rsquo;s vacancies.{" "}
            <span className="text-forest-700">It&rsquo;s to help create tomorrow&rsquo;s drivers.</span>
          </p>
        </div>
      </div>
    </section>
  )
}
