"use client"

import { motion } from 'framer-motion'
import { TrendingUp, Zap, Scale, Target } from 'lucide-react'

const benefits = [
  {
    icon: TrendingUp,
    title: 'Measurable ROI',
    description: 'Our solutions deliver quantifiable results with an average 300% ROI within the first year of implementation.',
    metric: '300% ROI'
  },
  {
    icon: Zap,
    title: 'Process Automation',
    description: 'Automate repetitive tasks and workflows, reducing manual effort by up to 80% and improving accuracy.',
    metric: '80% Efficiency'
  },
  {
    icon: Scale,
    title: 'Scalable Growth',
    description: 'Built to grow with your business, supporting from startup to enterprise without performance degradation.',
    metric: 'Unlimited Scale'
  },
  {
    icon: Target,
    title: 'Strategic Optimization',
    description: 'Data-driven insights help optimize operations, reduce costs, and identify new growth opportunities.',
    metric: '25% Cost Reduction'
  }
]

export function WhyUs() {
  return (
    <section id="knowledge" className="py-20 sm:py-32 bg-[#0A2540] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mb-6">
            <span className="bg-gradient-to-r from-white to-[#00B894] bg-clip-text text-transparent">
              Why Choose PCG & MindRift?
            </span>
          </h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto leading-relaxed">
            We don't just implement technology—we transform your business operations 
            with proven strategies and measurable outcomes that drive real growth.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[#00B894]/20 border border-[#00B894]/40 group-hover:bg-[#00B894]/30 group-hover:border-[#00B894]/60 transition-all duration-300">
                <benefit.icon className="h-8 w-8 text-[#00B894]" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3">
                {benefit.title}
              </h3>
              
              <p className="text-white/80 mb-4 leading-relaxed">
                {benefit.description}
              </p>
              
              <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/20 text-white font-semibold text-sm border border-white/30">
                {benefit.metric}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
