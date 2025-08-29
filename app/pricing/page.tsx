import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-6">
            Pricing Plans
          </h1>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Choose the perfect plan for your business needs. All plans include our core features 
            with flexible scaling options as you grow.
          </p>

          <div className="bg-muted/50 rounded-3xl p-8 lg:p-12">
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Coming Soon
            </h2>
            <p className="text-muted-foreground mb-8">
              We're currently finalizing our pricing structure to ensure the best value for our customers. 
              Our team is working hard to create flexible, transparent pricing that scales with your business.
            </p>
            
            <div className="space-y-4 text-left max-w-md mx-auto">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-foreground">Transparent pricing with no hidden fees</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-foreground">Flexible plans for businesses of all sizes</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-foreground">Custom enterprise solutions available</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-foreground">30-day money-back guarantee</span>
              </div>
            </div>

            <div className="mt-12">
              <Button asChild size="lg" className="px-8 py-3 h-12">
                <Link href="/contact">Get Early Access</Link>
              </Button>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-6">
              Have questions about pricing or need a custom solution?
            </p>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Sales Team</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
