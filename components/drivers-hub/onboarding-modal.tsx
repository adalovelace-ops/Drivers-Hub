"use client"

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react"
import { Building2, Check, Handshake, Steering, X } from "./icons"

export type Audience = "driver" | "company" | "partner"

type Ctx = { open: (a: Audience) => void }
const OnboardingContext = createContext<Ctx | null>(null)

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error("useOnboarding must be used inside <OnboardingProvider>")
  return ctx
}

const META: Record<Audience, { title: string; intro: string; submit: string; icon: ComponentType<{ className?: string }> }> = {
  driver: {
    title: "Join the Driver Community",
    intro: "Two minutes. Your contact details stay private until you choose to share them.",
    submit: "Join the Driver Community",
    icon: Steering,
  },
  company: {
    title: "Join the Pilot",
    intro: "Tell us about your fleet and the drivers you need. We will reach out about the pilot programme.",
    submit: "Join the Pilot",
    icon: Building2,
  },
  partner: {
    title: "Become a Partner",
    intro: "Industry, education, community or investment. Let us find the right way to work together.",
    submit: "Let's Talk",
    icon: Handshake,
  },
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [audience, setAudience] = useState<Audience>("driver")
  const [sent, setSent] = useState(false)
  const ref = useRef<HTMLDialogElement>(null)

  const open = useCallback((a: Audience) => {
    setAudience(a)
    setSent(false)
    ref.current?.showModal()
  }, [])

  const close = () => ref.current?.close()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close()
    }
    d.addEventListener("click", onClick)
    return () => d.removeEventListener("click", onClick)
  }, [])

  const m = META[audience]
  const Icon = m.icon

  return (
    <OnboardingContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={ref}
        aria-labelledby="onboarding-title"
        className="m-auto w-[min(560px,calc(100vw-24px))] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-xl bg-white p-0 text-ink shadow-2xl backdrop:bg-forest-950/70 backdrop:backdrop-blur-sm open:animate-in open:fade-in-0 open:zoom-in-95"
      >
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-lg text-forest-900 transition-colors hover:bg-mint-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-forest-700"
          >
            <X className="h-5 w-5" />
          </button>

          {sent ? (
            <div className="py-10 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-mint-100 text-forest-800">
                <Check className="h-7 w-7" />
              </span>
              <h2 className="mt-6 text-2xl font-bold tracking-tight">You are on the list.</h2>
              <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-forest-900/70">
                Thank you. We will be in touch soon with next steps for the founding network.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-8 inline-flex h-11 items-center rounded-lg bg-forest-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <Icon className="h-6 w-6 text-forest-800" />
              <h2 id="onboarding-title" className="mt-4 text-2xl font-bold tracking-tight">
                {m.title}
              </h2>
              <p className="mt-2 pr-8 text-[15px] leading-relaxed text-forest-900/70">{m.intro}</p>

              <form
                className="mt-7 grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
              >
                {audience === "driver" && <DriverFields />}
                {audience === "company" && <CompanyFields />}
                {audience === "partner" && <PartnerFields />}

                <label className="mt-1 flex items-start gap-3 text-[13px] leading-snug text-forest-900/75">
                  <input type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-forest-800" />
                  I agree that Drivers Hub may store these details to contact me about the platform. I can withdraw
                  consent at any time.
                </label>

                <button
                  type="submit"
                  className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-lg bg-forest-900 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-700"
                >
                  {m.submit}
                </button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </OnboardingContext.Provider>
  )
}

/* ---------- Buttons ---------- */

export function JoinButton({
  audience,
  children,
  variant = "solid",
  className = "",
}: {
  audience: Audience
  children: ReactNode
  variant?: "solid" | "outline" | "light" | "ghost"
  className?: string
}) {
  const { open } = useOnboarding()
  const styles = {
    solid: "bg-forest-900 text-white hover:bg-forest-800",
    outline: "border border-forest-900/20 text-forest-950 hover:border-forest-900 hover:bg-forest-900 hover:text-white",
    light: "bg-mint-300 text-forest-950 hover:bg-mint-200",
    ghost: "border border-white/25 text-white hover:border-white hover:bg-white hover:text-forest-950",
  }[variant]

  return (
    <button
      type="button"
      onClick={() => open(audience)}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg px-6 text-[13px] font-semibold uppercase tracking-[0.08em] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-300 active:scale-[0.98] ${styles} ${className}`}
    >
      {children}
    </button>
  )
}

/* ---------- Fields ---------- */

const input =
  "h-11 w-full rounded-lg border border-forest-900/15 bg-paper px-3.5 text-[15px] text-ink placeholder:text-forest-900/35 transition-colors focus:border-forest-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-mint-200"

function Field({ label, children, optional }: { label: string; children: ReactNode; optional?: boolean }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[13px] font-semibold text-forest-950">
        {label}
        {optional && <span className="ml-1 font-normal text-forest-900/50">(optional)</span>}
      </span>
      {children}
    </label>
  )
}

function Select({ options, name }: { options: string[]; name: string }) {
  return (
    <select name={name} required defaultValue="" className={`${input} appearance-none bg-[length:16px] bg-[right_14px_center] bg-no-repeat`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2306372A' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
      <option value="" disabled>
        Select
      </option>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  )
}

function Chips({ name, options, type = "radio" }: { name: string; options: string[]; type?: "radio" | "checkbox" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <label key={o} className="cursor-pointer">
          <input type={type} name={name} value={o} required={type === "radio" && i === 0} className="peer sr-only" />
          <span className="inline-flex h-10 items-center rounded-md border border-forest-900/15 px-3.5 text-[13px] font-medium text-forest-900 transition-colors peer-checked:border-forest-900 peer-checked:bg-forest-900 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-mint-200">
            {o}
          </span>
        </label>
      ))}
    </div>
  )
}

const COUNTRIES = ["Austria", "Belgium", "Bulgaria", "Croatia", "Czechia", "Denmark", "France", "Germany", "Hungary", "Italy", "Netherlands", "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden", "Other"]

function DriverFields() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Country">
          <Select name="country" options={COUNTRIES} />
        </Field>
        <Field label="Age range">
          <Select name="age" options={["18–24", "25–34", "35–44", "45–54", "55+"]} />
        </Field>
      </div>
      <Field label="Licence">
        <Chips name="licence" options={["B", "C", "CE"]} />
      </Field>
      <Field label="Code 95">
        <Chips name="code95" options={["Yes", "No"]} />
      </Field>
      <Field label="Current status">
        <Chips name="status" options={["Professional driver", "Former driver", "Interested in becoming a driver"]} />
      </Field>
      <Field label="Preferred work countries">
        <input name="workCountries" className={input} placeholder="e.g. Austria, Germany" required />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email">
          <input type="email" name="email" autoComplete="email" className={input} required />
        </Field>
        <Field label="Phone" optional>
          <input type="tel" name="phone" autoComplete="tel" className={input} />
        </Field>
      </div>
    </>
  )
}

function CompanyFields() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company name">
          <input name="company" autoComplete="organization" className={input} required />
        </Field>
        <Field label="Country">
          <Select name="country" options={COUNTRIES} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Fleet size">
          <Select name="fleet" options={["1–10 trucks", "11–50 trucks", "51–200 trucks", "200+ trucks"]} />
        </Field>
        <Field label="Drivers needed now">
          <input type="number" min={0} name="needed" inputMode="numeric" className={input} required />
        </Field>
      </div>
      <Field label="Countries where drivers are needed">
        <input name="needCountries" className={input} placeholder="e.g. Austria, Netherlands" required />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Contact person">
          <input name="contact" autoComplete="name" className={input} required />
        </Field>
        <Field label="Email">
          <input type="email" name="email" autoComplete="email" className={input} required />
        </Field>
      </div>
      <Field label="Interested in our pilot?">
        <Chips name="pilot" options={["Yes", "Maybe"]} />
      </Field>
    </>
  )
}

function PartnerFields() {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company / organisation">
          <input name="org" autoComplete="organization" className={input} required />
        </Field>
        <Field label="Industry">
          <input name="industry" className={input} required />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Country">
          <Select name="country" options={COUNTRIES} />
        </Field>
        <Field label="Contact person">
          <input name="contact" autoComplete="name" className={input} required />
        </Field>
      </div>
      <Field label="Email">
        <input type="email" name="email" autoComplete="email" className={input} required />
      </Field>
      <Field label="Type of partnership">
        <Chips name="type" options={["Industry", "Education", "Community", "Investment", "Other"]} />
      </Field>
    </>
  )
}
