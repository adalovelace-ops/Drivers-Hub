"use client"

import { useEffect, useState, type ComponentType } from "react"
import { JoinButton } from "./onboarding-modal"
import BeyondRecruitmentStage from "./beyond-stage"
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Euro,
  Handshake,
  Lock,
  Megaphone,
  Steering,
  Truck,
  UserPlus,
  Users,
} from "./icons"

/* ------------------------------------------------------------------ */
/* 4. HOW IT WORKS (Icon-focused 4-step hover-reveal workflow cards)   */
/* ------------------------------------------------------------------ */

type Tab = "drivers" | "companies"
type StepItem = { title: string; text: string; icon: ComponentType<{ className?: string; strokeWidth?: number }> }

const STEPS: Record<Tab, StepItem[]> = {
  drivers: [
    {
      title: "Create your profile",
      text: "Tell us about your licence category, experience, preferred countries and working preferences.",
      icon: UserPlus,
    },
    {
      title: "Receive relevant opportunities",
      text: "Get vacancies matching your profile and preferences instead of irrelevant job advertising.",
      icon: BadgeCheck,
    },
    {
      title: "Compare transparent offers",
      text: "See salary information, working schedule, home-time arrangements and key employment conditions before deciding whether you're interested.",
      icon: Euro,
    },
    {
      title: "Stay in control",
      text: "Your personal contact information isn't automatically provided to transport companies. You decide which opportunities interest you and when you want to make contact.",
      icon: Lock,
    },
  ],
  companies: [
    {
      title: "Create your company profile",
      text: "Introduce your company, fleet, operations and employment proposition.",
      icon: Building2,
    },
    {
      title: "Publish transparent vacancies",
      text: "Provide the information drivers actually want to know — including salary, working schedule, location, route type and home-time arrangements.",
      icon: Megaphone,
    },
    {
      title: "Reach relevant drivers",
      text: "Vacancies are distributed to driver segments matching your requirements.",
      icon: Users,
    },
    {
      title: "Connect with interested candidates",
      text: "Drivers who find your opportunity attractive can take the next step and connect with your company.",
      icon: Handshake,
    },
  ],
}

export function HowItWorks() {
  const [tab, setTab] = useState<Tab>("drivers")
  const [activeStep, setActiveStep] = useState<number | null>(null)

  useEffect(() => {
    const sync = () => {
      if (location.hash === "#for-companies") {
        setTab("companies")
        setActiveStep(null)
      }
      if (location.hash === "#for-drivers") {
        setTab("drivers")
        setActiveStep(null)
      }
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  const switchTab = (next: Tab) => {
    setTab(next)
    setActiveStep(null)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const next = tab === "drivers" ? "companies" : "drivers"
      switchTab(next)
      document.getElementById(`tab-${next}`)?.focus()
    }
  }

  const steps = STEPS[tab]
  const progressPct = activeStep === null ? 0 : (activeStep / (steps.length - 1)) * 100

  return (
    <section id="how" className="relative scroll-mt-24 bg-white py-28 text-ink sm:py-36">
      <span id="for-drivers" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <span id="for-companies" className="absolute top-0 scroll-mt-24" aria-hidden="true" />

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header + audience tabs */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-forest-950 sm:text-4xl lg:text-[3rem]">
              Simple for drivers. Powerful for transport companies.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Audience"
            onKeyDown={onKey}
            className="inline-flex shrink-0 self-start border-b border-forest-900/15 lg:self-auto"
          >
            {(
              [
                ["drivers", "For drivers", Steering],
                ["companies", "For transport companies", Building2],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                id={`tab-${key}`}
                role="tab"
                type="button"
                aria-selected={tab === key}
                aria-controls={`panel-${key}`}
                tabIndex={tab === key ? 0 : -1}
                onClick={() => switchTab(key)}
                className={`-mb-px inline-flex min-h-12 items-center gap-2.5 border-b-2 px-5 text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest-700 ${
                  tab === key
                    ? "border-forest-900 text-forest-950"
                    : "border-transparent text-forest-900/50 hover:text-forest-950"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 4-step icon-focused hover-reveal workflow cards */}
        <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-14">
          {/* Desktop workflow connector rail */}
          <div className="relative mb-6 hidden lg:block" aria-hidden="true">
            <div className="h-[2px] w-full bg-forest-900/10">
              <div
                className="h-full bg-forest-800 transition-all duration-300 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <ol
            key={tab}
            onMouseLeave={() => setActiveStep(null)}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((s, i) => {
              const Icon = s.icon
              const isOpen = activeStep === i
              return (
                <li
                  key={s.title}
                  onMouseEnter={() => setActiveStep(i)}
                  onFocus={() => setActiveStep(i)}
                  onClick={() => setActiveStep(isOpen ? null : i)}
                  tabIndex={0}
                  className={`group relative flex min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-lg border p-7 text-center transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest-700 ${
                    isOpen
                      ? "-translate-y-1 items-start justify-between border-forest-900 bg-forest-950 text-left text-white shadow-[0_24px_50px_-24px_rgba(3,36,27,0.5)]"
                      : "border-transparent bg-transparent text-forest-950"
                  }`}
                >
                  {/* Top row: arrow connector */}
                  <div className="flex w-full items-center justify-end">
                    {i < steps.length - 1 && (
                      <ArrowRight
                        className={`h-5 w-5 transition-colors ${
                          isOpen ? "text-mint-300" : "text-forest-900/20"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Hero-scale standalone green icon */}
                  <div className={`my-8 flex w-full transition-all duration-300 ${isOpen ? "my-4 justify-start" : "justify-center"}`}>
                    <Icon
                      strokeWidth={1.2}
                      className={`transition-all duration-300 ${
                        isOpen
                          ? "h-12 w-12 text-mint-300"
                          : "h-28 w-28 text-forest-800 drop-shadow-[0_10px_22px_rgba(6,55,42,0.14)] group-hover:scale-105 group-hover:text-forest-700 sm:h-32 sm:w-32"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Title + hover-revealed description */}
                  <div className="w-full">
                    <h3
                      className={`font-medium tracking-[-0.02em] transition-colors ${
                        isOpen ? "text-lg text-white" : "text-[16px] text-forest-950/90"
                      }`}
                    >
                      {s.title}
                    </h3>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden text-[14px] leading-relaxed text-white/80">{s.text}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-end border-t border-forest-900/10 pt-8">
            {tab === "drivers" ? (
              <JoinButton audience="driver">Join the driver community</JoinButton>
            ) : (
              <JoinButton audience="company">Join the pilot</JoinButton>
            )}
          </div>
        </div>

        {/* Salary transparency split */}
        <div className="mt-24 grid gap-10 border-t border-forest-900/15 pt-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-3xl font-medium leading-tight tracking-[-0.025em] sm:text-4xl">
              No more &ldquo;competitive salary.&rdquo;
            </p>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-forest-900/70">
              We believe drivers deserve meaningful information before considering a job opportunity. Every vacancy on
              our platform will include salary information or a realistic salary range.
            </p>
          </div>

          <div className="lg:col-span-5">
            <article className="border-l-2 border-forest-800 bg-paper p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] font-medium text-forest-900/50">Example vacancy</p>
                  <h3 className="mt-1 text-xl font-medium tracking-tight">CE International Driver</h3>
                </div>
                <Truck className="h-5 w-5 shrink-0 text-forest-800" aria-hidden="true" />
              </div>
              <p className="mt-5 text-3xl font-medium tabular-nums tracking-tight text-forest-900">
                €3,100–€3,500<span className="text-[15px] font-normal text-forest-900/60"> net / month</span>
              </p>
              <p className="mt-4 text-[14px] text-forest-900/75">
                Austria &middot; Home every weekend &middot; International FTL &middot; Full-time
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 5. BEYOND RECRUITMENT (Full-bleed stock video background)           */
/* ------------------------------------------------------------------ */

export function BeyondRecruitment() {
  return <BeyondRecruitmentStage />
}
