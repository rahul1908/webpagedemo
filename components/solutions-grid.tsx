"use client"

import { motion } from 'framer-motion'
import { SolutionCard } from './solution-card'
import { Headphones, Truck, Users, Brain } from 'lucide-react'

const solutions = [
  {
    icon: Headphones,
    title: 'Helpdesk',
    description: 'Deliver exceptional support experiences with our intelligent helpdesk solution. Streamline ticket management, automate responses, and provide 24/7 customer assistance.',
    features: ['Smart ticket routing', 'Knowledge base integration', 'Performance analytics'],
    cta: 'View Pricing & Demo'
  },
  {
    icon: Truck,
    title: 'ePOD',
    description: 'Real-time delivery confirmation and proof of delivery management. Track shipments, capture signatures, and ensure complete delivery transparency for your customers.',
    features: ['Digital signatures', 'Real-time tracking', 'Delivery notifications'],
    cta: 'View Pricing & Demo'
  },
  {
    icon: Users,
    title: 'CRM',
    description: 'Build stronger customer relationships with our comprehensive CRM platform. Manage leads, track interactions, and optimize your sales pipeline for maximum conversion.',
    features: ['Lead management', 'Sales automation', 'Customer insights'],
    cta: 'View Pricing & Demo'
  },
  {
    icon: Brain,
    title: 'AI Portal',
    description: 'Automate, analyze, and accelerate your business processes with AI-powered insights. Leverage machine learning to optimize operations and drive growth.',
    features: ['Process automation', 'Predictive analytics', 'Intelligent workflows'],
    cta: 'View Pricing & Demo'
  }
]

export function SolutionsGrid() {
  return (
    <section id="solutions" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
                     {/* Brand Logo */}
           <div className="flex items-center justify-center mb-8">
             <img 
               src="/PCG_MindRift_Co_Logo-06.jpg" 
               alt="PCG POREE CONSULTING GROUP & MindRift" 
               className="h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
             />
           </div>
          
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-slate-800 bg-clip-text text-transparent">
              Comprehensive Business Solutions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our suite of digital solutions addresses every aspect of modern business operations, 
            from customer support to AI-powered automation.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <SolutionCard {...solution} />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Ready to transform your business operations?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            Schedule a consultation
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
