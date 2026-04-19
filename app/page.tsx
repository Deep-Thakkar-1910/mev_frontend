import { Nav } from '@/components/nav'
import { HeroSection } from '@/components/sections/hero'
import { ProblemSection } from '@/components/sections/problem'
import { HowItWorksSection } from '@/components/sections/how-it-works'
import { SearchersSection } from '@/components/sections/searchers'
import { ComparisonSection } from '@/components/sections/comparison'
import { BuiltOnSection, FAQSection, CTABand, Footer } from '@/components/sections/other'

export default function Home() {
  return (
    <>
      <Nav />
      <main className="min-h-screen">
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <SearchersSection />
        <ComparisonSection />
        <BuiltOnSection />
        <FAQSection />
        <CTABand />
      </main>
      <Footer />
    </>
  )
}
