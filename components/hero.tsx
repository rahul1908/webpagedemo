"use client"

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0A2540] text-white pt-36 pb-20 sm:pt-44 sm:pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Solving Business Problems with{' '}
            <span className="bg-gradient-to-r from-[#00B894] to-[#00B894]/80 bg-clip-text text-transparent">
              Intelligent Digital Solutions
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 text-lg text-white/80 sm:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed"
          >
            We combine strategic thinking with cutting-edge technology to deliver measurable business outcomes. 
            From process automation to AI-powered insights, we help businesses scale efficiently and stay ahead of the competition.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button asChild size="lg" className="text-base px-8 py-3 h-12 bg-[#00B894] hover:bg-[#00B894]/90 text-white border-0 transition-all duration-200">
              <Link href="/contact" className="flex items-center gap-2">
                Book a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base px-8 py-3 h-12 border-2 border-white text-white hover:bg-white hover:text-[#0A2540] transition-all duration-200">
              <Link href="/pricing" className="flex items-center gap-2">
                View Pricing
                <Play className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-white/70"
          >
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#00B894]" />
              <span>Trusted by 500+ companies</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-white" />
              <span>99.9% uptime guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#00B894]" />
              <span>24/7 expert support</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
