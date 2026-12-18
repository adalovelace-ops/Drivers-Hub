"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Top-view aerial transport visual for Section 04 (Beyond Recruitment).
 * - Drop a stock clip at `public/videos/beyond-recruitment-aerial.mp4` and it auto-plays in the <video> slot.
 * - While no local MP4 is present, renders a live 60fps top-down aerial sequence transitioning with scroll:
 *   1 single truck on land -> many trucks on multi-lane highway -> coastal port & cargo ship at sea.
 */
export default function AerialTransportVisual({
  progress,
  activeStep,
}: {
  progress: number
  activeStep: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [hasVideo, setHasVideo] = useState(false)
  const progressRef = useRef(progress)
  progressRef.current = progress

  // Check if client supplied public/videos/beyond-recruitment-aerial.mp4
  useEffect(() => {
    let alive = true
    fetch("/videos/beyond-recruitment-aerial.mp4", { method: "HEAD" })
      .then((r) => {
        if (alive && r.ok) setHasVideo(true)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (hasVideo) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let raf = 0
    let t = 0
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth || 440
      const h = canvas.clientHeight || 550
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener("resize", resize)

    const drawTopTruck = (
      x: number,
      y: number,
      scale: number,
      highlight = false,
      alpha = 1,
    ) => {
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(x, y)
      ctx.scale(scale, scale)

      // Soft contact shadow
      ctx.fillStyle = "rgba(0,0,0,0.42)"
      ctx.fillRect(-11, -34, 26, 70)

      // Headlight cones (pointing upward / north)
      const grad = ctx.createLinearGradient(0, -38, 0, -96)
      grad.addColorStop(0, highlight ? "rgba(134,221,183,0.45)" : "rgba(223,245,234,0.28)")
      grad.addColorStop(1, "rgba(134,221,183,0)")
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.moveTo(-8, -36)
      ctx.lineTo(-22, -96)
      ctx.lineTo(22, -96)
      ctx.lineTo(8, -36)
      ctx.closePath()
      ctx.fill()

      // Trailer body (top view)
      ctx.fillStyle = highlight ? "#147558" : "#0A4A38"
      ctx.strokeStyle = highlight ? "#86DDB7" : "rgba(189,235,213,0.45)"
      ctx.lineWidth = 1.2
      ctx.fillRect(-10, -14, 20, 48)
      ctx.strokeRect(-10, -14, 20, 48)

      // Roof ribs
      ctx.strokeStyle = "rgba(255,255,255,0.12)"
      ctx.lineWidth = 0.8
      for (let ry = -6; ry <= 28; ry += 8) {
        ctx.beginPath()
        ctx.moveTo(-9, ry)
        ctx.lineTo(9, ry)
        ctx.stroke()
      }

      // Hitch gap
      ctx.fillStyle = "#031a13"
      ctx.fillRect(-6, -18, 12, 4)

      // Cab-over tractor (top view)
      ctx.fillStyle = highlight ? "#86DDB7" : "#4FC995"
      ctx.fillRect(-9.5, -36, 19, 18)
      // Windshield dark strip
      ctx.fillStyle = "#03241B"
      ctx.fillRect(-8, -34, 16, 4.5)
      // Headlight dots
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(-7.5, -36.5, 3, 1.5)
      ctx.fillRect(4.5, -36.5, 3, 1.5)

      ctx.restore()
    }

    const drawTopShip = (x: number, y: number, alpha: number) => {
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.translate(x, y)

      // Water wake V-lines behind ship
      ctx.strokeStyle = "rgba(134,221,183,0.22)"
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(-26, 70)
      ctx.lineTo(-56, 165)
      ctx.moveTo(26, 70)
      ctx.lineTo(56, 165)
      ctx.stroke()

      // Ship hull (pointed bow at top)
      ctx.fillStyle = "#06372A"
      ctx.strokeStyle = "#86DDB7"
      ctx.lineWidth = 1.6
      ctx.beginPath()
      ctx.moveTo(0, -92)
      ctx.quadraticCurveTo(32, -55, 30, -10)
      ctx.lineTo(30, 74)
      ctx.quadraticCurveTo(30, 86, 16, 88)
      ctx.lineTo(-16, 88)
      ctx.quadraticCurveTo(-30, 86, -30, 74)
      ctx.lineTo(-30, -10)
      ctx.quadraticCurveTo(-32, -55, 0, -92)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()

      // Deck cargo bays (ordered rows of green/mint containers)
      const cols = [-18, -6, 6]
      const rows = [-42, -20, 2, 24]
      rows.forEach((ry, ri) => {
        cols.forEach((cx, ci) => {
          ctx.fillStyle = (ri + ci) % 2 === 0 ? "#147558" : "#0E5E47"
          ctx.fillRect(cx, ry, 10, 18)
          ctx.strokeStyle = "rgba(134,221,183,0.35)"
          ctx.lineWidth = 0.7
          ctx.strokeRect(cx, ry, 10, 18)
        })
      })

      // Bridge superstructure at stern
      ctx.fillStyle = "#DFF5EA"
      ctx.fillRect(-22, 50, 44, 14)
      ctx.fillStyle = "#03241B"
      ctx.fillRect(-18, 52, 36, 4)

      ctx.restore()
    }

    const fleet = [
      { lane: 0, speed: 58, offset: 0.15, appearAt: 0.0, scale: 1.0, main: true },
      { lane: -1, speed: 66, offset: 0.55, appearAt: 0.25, scale: 0.92, main: false },
      { lane: 1, speed: 52, offset: 0.8, appearAt: 0.3, scale: 0.92, main: false },
      { lane: -1, speed: 62, offset: 0.05, appearAt: 0.38, scale: 0.9, main: false },
      { lane: 1, speed: 56, offset: 0.35, appearAt: 0.44, scale: 0.9, main: false },
      { lane: -2, speed: 70, offset: 0.28, appearAt: 0.52, scale: 0.86, main: false },
      { lane: 2, speed: 60, offset: 0.68, appearAt: 0.56, scale: 0.86, main: false },
      { lane: 0, speed: 58, offset: 0.65, appearAt: 0.48, scale: 0.95, main: false },
    ]

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!paused) t += dt

      const w = canvas.clientWidth || 440
      const h = canvas.clientHeight || 550
      const p = progressRef.current
      // Smooth blend: 0..0.35 = 1 truck; 0.35..0.72 = many trucks; 0.72..1 = coast & ship
      const seaBlend = Math.min(1, Math.max(0, (p - 0.62) / 0.32))
      const widenBlend = Math.min(1, Math.max(0, (p - 0.18) / 0.38))

      // Land terrain base (deep forest aerial view)
      ctx.fillStyle = "#04261D"
      ctx.fillRect(0, 0, w, h)

      // Subtle scrolling topographic grid lines on land
      const gridStep = 44
      const scrollY = (t * 48) % gridStep
      ctx.strokeStyle = "rgba(134,221,183,0.06)"
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += gridStep) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = scrollY; y < h; y += gridStep) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Highway corridor (widens from 1-truck road to 5-lane European corridor)
      const cx = w * 0.5 - seaBlend * w * 0.24
      const roadW = 72 + widenBlend * 148

      ctx.fillStyle = "#081411"
      ctx.fillRect(cx - roadW / 2, 0, roadW, h)

      // White road shoulders
      ctx.fillStyle = "rgba(255,255,255,0.45)"
      ctx.fillRect(cx - roadW / 2 + 4, 0, 1.5, h)
      ctx.fillRect(cx + roadW / 2 - 5.5, 0, 1.5, h)

      // Animated dashed lane markings
      const laneSpacing = 38
      const laneCount = widenBlend > 0.5 ? 4 : widenBlend > 0.2 ? 2 : 1
      ctx.strokeStyle = "rgba(255,255,255,0.28)"
      ctx.lineWidth = 1.5
      ctx.setLineDash([16, 22])
      ctx.lineDashOffset = -(t * 95)
      for (let l = 1; l <= laneCount; l++) {
        const lx = cx - roadW / 2 + (roadW * l) / (laneCount + 1)
        ctx.beginPath()
        ctx.moveTo(lx, 0)
        ctx.lineTo(lx, h)
        ctx.stroke()
      }
      ctx.setLineDash([])

      // Trucks moving north along the highway
      fleet.forEach((tr) => {
        const alpha = tr.appearAt === 0 ? 1 : Math.min(1, Math.max(0, (p - tr.appearAt) * 5))
        if (alpha <= 0.02) return
        const laneX = cx + tr.lane * laneSpacing
        if (Math.abs(laneX - cx) > roadW / 2 - 14) return
        const rawY = ((tr.offset * (h + 180) - t * tr.speed) % (h + 180) + (h + 180)) % (h + 180) - 90
        drawTopTruck(laneX, rawY, tr.scale, tr.main, alpha)
      })

      // Coastal port & ocean transition (appears on right side as user reaches step 04-05)
      if (seaBlend > 0.01) {
        const seaX = w - seaBlend * (w * 0.54)
        // Deep sea water
        const seaGrad = ctx.createLinearGradient(seaX, 0, w, 0)
        seaGrad.addColorStop(0, "#05332B")
        seaGrad.addColorStop(1, "#021B18")
        ctx.fillStyle = seaGrad
        ctx.fillRect(seaX, 0, w - seaX, h)

        // Port quay concrete edge
        ctx.fillStyle = "#163B32"
        ctx.fillRect(seaX - 10, 0, 12, h)
        ctx.fillStyle = "rgba(134,221,183,0.45)"
        ctx.fillRect(seaX + 2, 0, 1.5, h)

        // Subtle moving ocean ripples
        ctx.strokeStyle = "rgba(134,221,183,0.09)"
        ctx.lineWidth = 1
        for (let r = 0; r < 10; r++) {
          const ry = ((r * 64 + t * 22) % (h + 40)) - 20
          ctx.beginPath()
          ctx.moveTo(seaX + 18, ry)
          ctx.quadraticCurveTo(seaX + 70, ry - 6, w - 12, ry + 2)
          ctx.stroke()
        }

        // Top-view cargo ship gliding northward through ocean lane
        const shipX = seaX + (w - seaX) * 0.54
        const shipY = h * 0.54 - ((t * 18) % 90) + 45
        drawTopShip(shipX, shipY, seaBlend)
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [hasVideo, paused])

  const stageLabel =
    activeStep <= 1
      ? "Top view · 1 truck on land"
      : activeStep <= 3
        ? "Top view · Growing European fleet"
        : "Top view · Land to sea freight"

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-forest-950 ring-1 ring-white/10">
      {hasVideo ? (
        <video
          src="/videos/beyond-recruitment-aerial.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <canvas ref={canvasRef} className="h-full w-full block" aria-label={stageLabel} />
      )}

      {/* Subtle top-left aerial stage label + pause button */}
      <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
        <span className="bg-forest-950/75 px-2.5 py-1 text-[11px] font-medium text-mint-300 backdrop-blur-sm">
          {stageLabel}
        </span>
        {!hasVideo && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            className="pointer-events-auto bg-forest-950/75 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm transition-colors hover:text-white"
          >
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </div>
    </div>
  )
}
