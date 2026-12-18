import RoadInfographic from "./road-infographic"
import { JoinButton } from "./onboarding-modal"
import { CounterRoll, TruckScrollPass } from "./scroll-motion"
import { BadgeCheck } from "./icons"

/** Quiet editorial section label (no generic dash-uppercase AI slop). */
export function SectionIndex({ num, label, tone = "dark" }: { num: string; label: string; tone?: "dark" | "light" }) {
  return (
    <p className={`text-[13px] font-medium tracking-tight ${tone === "dark" ? "text-forest-700" : "text-mint-300"}`}>
      <span className="tabular-nums opacity-60">{num}</span>
      <span className="mx-2 opacity-35">/</span>
      {label}
    </p>
  )
}

/* ------------------------------------------------------------------ */
/* 1. HERO                                                             */
/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] overflow-hidden bg-neutral-950 text-white">
      <img
        src="/images/hero-eu-highway.jpg"
        alt="European truck driver standing beside a white and forest-green European semi-truck on a flat European motorway"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[74%_center]"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.44)_44%,rgba(0,0,0,0.1)_72%,rgba(0,0,0,0)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-black/55 to-transparent" />

      <div className="mx-auto flex w-full max-w-[1280px] flex-col justify-between px-6 pb-16 pt-36 lg:flex-row lg:items-end lg:px-10 lg:pb-20">
        {/* Left: main hero copy + three buttons */}
        <div className="max-w-2xl">
          <p className="hero-enter text-[13px] font-medium text-mint-300" style={{ animationDelay: "40ms" }}>
            European driver network
          </p>

          <h1
            className="hero-enter mt-5 text-[2.45rem] font-medium leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.85rem]"
            style={{ animationDelay: "110ms" }}
          >
            Building Europe&rsquo;s
            <br />
            <span className="text-mint-300">Truck Driver</span> Network
          </h1>

          <p
            className="hero-enter mt-6 max-w-xl text-[17px] leading-relaxed text-white/75 sm:text-[18px]"
            style={{ animationDelay: "180ms" }}
          >
            Connecting transport companies with active, passive and future professional drivers &mdash; while helping
            build the next generation of Europe&rsquo;s road transport workforce.
          </p>

          <div className="hero-enter mt-9 flex flex-wrap gap-3" style={{ animationDelay: "250ms" }}>
            <JoinButton audience="driver" variant="light">
              I&rsquo;m a Driver
            </JoinButton>
            <JoinButton audience="company" variant="ghost">
              I&rsquo;m a Transport Company
            </JoinButton>
            <JoinButton audience="partner" variant="ghost">
              Become a Partner
            </JoinButton>
          </div>

          <ul
            className="hero-enter mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/70"
            style={{ animationDelay: "320ms" }}
          >
            {["Transparent opportunities.", "Direct connections.", "Driver privacy."].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-mint-300" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 2. THE PROBLEM                                                      */
/* ------------------------------------------------------------------ */

const STATS = [
  { target: 502000, prefix: "", suffix: "", label: "Unfilled truck driver positions in Europe" },
  { target: 660500, prefix: "", suffix: "", label: "European truck drivers expected to retire by 2030" },
  { target: 33, prefix: "", suffix: "%", label: "of European truck drivers are over 55" },
  { target: 5, prefix: "~", suffix: "%", label: "of European truck drivers are under 25" },
]

export function Problem() {
  return (
    <section id="problem" className="scroll-mt-24 bg-white pt-28 text-ink sm:pt-36">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Commanding header row */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-forest-950 sm:text-5xl lg:text-[3.6rem]">
              Europe doesn&rsquo;t have enough truck drivers.
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-forest-900/70 lg:col-span-4 lg:pb-1">
            And traditional recruitment alone cannot solve the problem.
          </p>
        </div>

        {/* Full-width high-impact animated stat band */}
        <div className="mt-14 border-y border-forest-900/15 bg-mint-50/70">
          <div className="grid grid-cols-1 divide-y divide-forest-900/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`px-6 py-10 sm:px-8 sm:py-12 ${i >= 2 ? "sm:border-t sm:border-forest-900/15 lg:border-t-0" : ""
                  } ${i % 2 === 1 ? "sm:border-l sm:border-forest-900/15 lg:border-l-0" : ""}`}
              >
                <CounterRoll
                  target={s.target}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  delay={i * 130}
                  duration={2000}
                  showBar
                  className="text-5xl font-medium leading-none tracking-[-0.04em] text-forest-900 sm:text-6xl lg:text-[4.1rem]"
                />
                <p className="mt-5 text-[15px] leading-snug text-forest-950/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[13px] text-forest-900/55">
          Source: IRU &ndash; International Road Transport Union, 2023 and 2025 Driver Shortage research.
        </p>

        {/* Scroll-driven 3D green European truck passing through the sentences */}
        <div className="mt-16 border-t border-forest-900/15 pt-8 lg:mt-20">
          <TruckScrollPass
            text="Europe's road transport industry is facing a structural workforce crisis. Transport companies across Europe are competing for a limited and ageing driver workforce. Traditional recruitment platforms mainly move existing drivers from one employer to another. Europe needs more than better recruitment. It needs a stronger driver pipeline."
            emphasis="That's the problem we want to solve."
          />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. THE SOLUTION                                                     */
/* ------------------------------------------------------------------ */

export function Solution() {
  return (
    <section id="solution" className="scroll-mt-24 bg-paper pb-28 pt-12 text-ink sm:pb-36 sm:pt-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-forest-950 sm:text-5xl lg:text-[3.25rem]">
              We&rsquo;re not just another job board or recruitment.
            </h2>
          </div>
          <div className="border-l-2 border-forest-700 pl-6 lg:col-span-6 lg:pb-1">
            <p className="text-lg font-medium leading-relaxed text-forest-950/90 sm:text-[19px]">
              We&rsquo;re building a dedicated European driver community connecting today&rsquo;s professional drivers,
              tomorrow&rsquo;s drivers and the companies that need them.
            </p>
          </div>
        </div>

        <RoadInfographic />
      </div>
    </section>
  )
}
