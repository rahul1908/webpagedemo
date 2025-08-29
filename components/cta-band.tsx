"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Phone } from 'lucide-react'

export function CtaBand() {
  return (
    <section className="py-20 sm:py-32 bg-[#0A2540] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl mb-6">
            Ready to Transform Your Business?
          </h2>
          
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Join hundreds of companies that have already revolutionized their operations 
            with our intelligent digital solutions. Let's discuss how we can help you achieve your goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              asChild 
              size="lg" 
              variant="secondary"
              className="text-base px-8 py-3 h-12 bg-white text-[#0A2540] hover:bg-white/90 transition-all duration-200"
            >
              <Link href="/contact" className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Book a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="text-base px-8 py-3 h-12 border-[#00B894] text-[#00B894] hover:bg-[#00B894] hover:text-white transition-all duration-200"
            >
              <Link href="tel:+1234567890" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Call Us Now
              </Link>
            </Button>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#00B894]" />
              <span>Free consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#00B894]" />
              <span>No commitment required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#00B894]" />
              <span>Custom solution design</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
