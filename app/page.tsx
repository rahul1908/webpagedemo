import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { LogoShowcase } from '@/components/logo-showcase'
import { SolutionsGrid } from '@/components/solutions-grid'
import { WhyUs } from '@/components/why-us'
import { CtaBand } from '@/components/cta-band'
import { NewsletterForm } from '@/components/newsletter-form'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoShowcase />
      <SolutionsGrid />
      <WhyUs />
      <CtaBand />
      <NewsletterForm />
      <Footer />
    </main>
  )
}
