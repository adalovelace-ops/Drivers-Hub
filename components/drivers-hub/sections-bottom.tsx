import BrandLogo from "./brand-logo"
import GlobalMapStage from "./global-map-stage"
import PartnersStageSlider from "./partners-stage-slider"
import { JoinButton } from "./onboarding-modal"
import { ArrowUpRight, Handshake, Mail, Steering, Truck } from "./icons"

const CONTACT_EMAIL = "hello@drivershub.eu"

/* ------------------------------------------------------------------ */
/* 6. BUSINESS MODEL + GLOBAL SCALE                                    */
/* ------------------------------------------------------------------ */

const MODEL = [
  {
    who: "Transport companies",
    price: "Subscription",
    badgeClass: "bg-forest-950 text-white",
    text: "Recurring access to vacancy publication, targeted driver distribution, employer visibility and the growing driver community.",
    icon: Truck,
    featured: false,
    audience: "company" as const,
    cta: "Join the pilot",
  },
  {
    who: "Drivers",
    price: "Free",
    badgeClass: "bg-mint-300 text-forest-950 font-semibold",
    text: "Access to relevant and transparent employment opportunities while remaining in control of personal information.",
    icon: Steering,
    featured: true,
    audience: "driver" as const,
    cta: "Join for free",
  },
  {
    who: "Strategic partners",
    price: "Partnership",
    badgeClass: "bg-mint-100 text-forest-950 border border-forest-800/30",
    text: "Opportunities for organisations that want to support, reach and strengthen Europe's professional driver community.",
    icon: Handshake,
    featured: false,
    audience: "partner" as const,
    cta: "Become a partner",
  },
]

export function BusinessModel() {
  return (
    <section id="model" className="scroll-mt-24 bg-white pt-24 text-ink sm:pt-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-forest-950 sm:text-5xl">
            A scalable model built for Europe.
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3 md:items-center">
          {MODEL.map((m) => (
            <article
              key={m.who}
              className={`group flex flex-col justify-between rounded-2xl border transition-all duration-300 ease-out ${m.featured
                ? "relative z-10 border-forest-800 bg-forest-950 p-9 text-white shadow-[0_32px_70px_-24px_rgba(3,36,27,0.55)] hover:-translate-y-2 hover:border-mint-300/60 hover:shadow-[0_42px_84px_-22px_rgba(3,36,27,0.72)] md:-my-4 md:min-h-[380px] md:p-10"
                : "border-forest-900/12 bg-paper p-8 text-forest-950 hover:-translate-y-2 hover:border-forest-800/45 hover:bg-white hover:shadow-[0_28px_60px_-26px_rgba(3,36,27,0.28)] md:min-h-[320px]"
                }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`grid shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${m.featured
                      ? "h-16 w-16 bg-mint-300/15 text-mint-300"
                      : "h-12 w-12 bg-mint-100 text-forest-800 group-hover:bg-forest-950 group-hover:text-mint-300"
                      }`}
                  >
                    <m.icon className={m.featured ? "h-8 w-8" : "h-6 w-6"} aria-hidden="true" />
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-4 py-1 text-[13px] font-medium ${m.badgeClass}`}
                  >
                    {m.price}
                  </span>
                </div>

                <h3
                  className={`mt-7 font-medium tracking-[-0.025em] ${m.featured ? "text-3xl text-white" : "text-2xl text-forest-950"
                    }`}
                >
                  {m.who}
                </h3>

                <p
                  className={`mt-4 leading-relaxed ${m.featured ? "text-[16px] text-white/80" : "text-[15px] text-forest-900/75"
                    }`}
                >
                  {m.text}
                </p>
              </div>

              <div className="mt-8">
                <JoinButton
                  audience={m.audience}
                  variant={m.featured ? "light" : "outline"}
                  className="w-full"
                >
                  {m.cta}
                </JoinButton>
              </div>
            </article>
          ))}
        </div>

        {/* Global scale: open editorial copy above + big unobstructed Europe dotted map below */}
        <div className="mt-24 border-t border-forest-900/15 pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h3 className="text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-forest-950 sm:text-5xl">
                Built for Europe.
                <br />
                Designed for the World.
              </h3>
            </div>

            <div className="lg:col-span-6 lg:pb-1">
              <p className="text-[16px] leading-relaxed text-forest-900/75">
                The shortage of professional truck drivers is not just a European challenge &mdash; it is a global one.
                While our initial focus is on Europe, our platform is being designed from the beginning with multilingual
                capabilities, cross-border connectivity and global scalability in mind.
              </p>
              <p className="mt-5 text-lg font-medium text-forest-800">Starting in Europe. Thinking globally.</p>
            </div>
          </div>
        </div>
      </div>

      {/* High-quality 3D Europe-to-World animated dotted map */}
      <GlobalMapStage />
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 7. VISION + FOUNDING PARTNERS (Overlapping stage wrap slider)       */
/* ------------------------------------------------------------------ */

export function Partners() {
  return (
    <section id="partners" className="scroll-mt-24 bg-forest-950 py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl">
              Help us build Europe&rsquo;s next generation of drivers.
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-white/75">
              We are currently building our founding network of transport companies, drivers, education providers and
              strategic industry partners.
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-white/75">
              We&rsquo;re looking for organisations that share our belief that Europe&rsquo;s driver shortage requires a
              new, collaborative approach.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <JoinButton audience="partner" variant="light">
                Become a founding partner
              </JoinButton>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Partnership%20discussion`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white hover:text-forest-950"
              >
                Discuss partnership
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PartnersStageSlider />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 8. FOUNDERS + FINAL CTA + FOOTER                                    */
/* ------------------------------------------------------------------ */

const FOUNDERS = [
  { name: "Thea", initials: "T", role: "Co-founder", bio: "Professional background inside the European logistics industry. Profile text and photograph to follow." },
  { name: "Iva", initials: "I", role: "Co-founder", bio: "Professional background inside the European logistics industry. Profile text and photograph to follow." },
]

export function Founders() {
  return (
    <section id="team" className="scroll-mt-24 bg-white py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl">
              Built from inside the logistics industry
            </h2>
          </div>

          <div className="grid gap-10 border-t border-forest-900/15 pt-10 sm:grid-cols-2 lg:col-span-8 lg:border-t-0 lg:pt-0">
            {FOUNDERS.map((f) => (
              <article key={f.name} className="flex flex-col gap-5">
                <div
                  className="grid aspect-[4/3] w-full place-items-center rounded-md bg-gradient-to-br from-forest-800 to-forest-950"
                  role="img"
                  aria-label={`Photo placeholder for ${f.name}`}
                >
                  <span className="text-5xl font-medium tracking-tight text-mint-300/90">{f.initials}</span>
                </div>
                <div>
                  <p className="text-[13px] font-medium text-forest-700">{f.role}</p>
                  <h3 className="mt-1 text-2xl font-medium tracking-tight">{f.name}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-forest-900/70">{f.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function FinalCTA() {
  return (
    <section id="join" className="relative isolate scroll-mt-24 overflow-hidden bg-forest-900 py-24 text-white sm:py-28">
      {/* Crisp dot-matrix background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: "radial-gradient(rgba(134,221,183,0.24) 1.3px, transparent 1.3px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(3,36,27,0.72)_100%)]"
      />

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl">
              Be part of the network from the beginning.
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/70">
              Whether you&rsquo;re a professional driver, transport company, driving school or strategic industry partner
              &mdash; we&rsquo;d like to hear from you.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-white/80 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 text-mint-300" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <JoinButton
            audience="driver"
            variant="light"
            className="min-h-14 w-full text-[13px] hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.55)]"
          >
            I&rsquo;m a Driver
          </JoinButton>
          <JoinButton
            audience="company"
            variant="ghost"
            className="min-h-14 w-full text-[13px] hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.55)]"
          >
            I&rsquo;m a Transport Company
          </JoinButton>
          <JoinButton
            audience="partner"
            variant="ghost"
            className="min-h-14 w-full text-[13px] hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.55)]"
          >
            I Want to Partner
          </JoinButton>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-forest-950 text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between lg:px-10">
        <BrandLogo />
        <nav aria-label="Legal">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/60">
            {["Privacy Policy", "Terms & Conditions", "Cookie Policy"].map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-white">
                  {l}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <p className="text-[13px] text-white/45">&copy; 2026 Drivers Hub</p>
      </div>
    </footer>
  )
}
