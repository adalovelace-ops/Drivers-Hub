import Navbar from "@/components/drivers-hub/navbar"
import { OnboardingProvider } from "@/components/drivers-hub/onboarding-modal"
import { ScrollProgressBar } from "@/components/drivers-hub/scroll-motion"
import { Hero, Problem, Solution } from "@/components/drivers-hub/sections-top"
import { BeyondRecruitment, HowItWorks } from "@/components/drivers-hub/sections-middle"
import GrowthTimeline from "@/components/drivers-hub/growth-timeline"
import RoadTruckDivider from "@/components/drivers-hub/road-truck-divider"
import { BusinessModel, FinalCTA, Founders, Partners, SiteFooter } from "@/components/drivers-hub/sections-bottom"

export default function HomePage() {
  return (
    <OnboardingProvider>
      <ScrollProgressBar />
      <a
        href="#problem"
        className="sr-only z-[60] rounded-lg bg-white px-4 py-2 text-forest-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main className="overflow-x-clip bg-white text-ink antialiased">
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <BeyondRecruitment />
        <GrowthTimeline />
        <BusinessModel />
        <Partners />
        <Founders />
        <RoadTruckDivider />
        <FinalCTA />
      </main>
      <SiteFooter />
    </OnboardingProvider>
  )
}
