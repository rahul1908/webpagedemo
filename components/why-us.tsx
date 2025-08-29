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
    <section id="knowledge" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-slate-800 bg-clip-text text-transparent">
              Why Choose PCG & MindRift?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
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
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-slate-800/20 group-hover:from-blue-600/30 group-hover:to-slate-800/30 transition-colors duration-300">
                <benefit.icon className="h-10 w-10 text-blue-600" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {benefit.title}
              </h3>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {benefit.description}
              </p>
              
              <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/20 to-slate-800/20 text-blue-600 font-semibold text-sm">
                {benefit.metric}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-gradient-to-r from-blue-600/5 to-slate-800/5 rounded-3xl p-8 lg:p-12"
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/20 to-slate-800/20 text-blue-600 text-sm font-medium">
                <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                Success Story
              </div>
            </div>
            
            <blockquote className="text-xl lg:text-2xl font-medium text-foreground mb-6 leading-relaxed">
              "PCG & MindRift transformed our customer support operations, reducing response times by 70% 
              and increasing customer satisfaction scores from 3.2 to 4.8 within 6 months."
            </blockquote>
            
            <div className="flex items-center justify-center gap-4">
              <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                <span className="text-muted-foreground font-semibold">JD</span>
              </div>
              <div className="text-left">
                <div className="font-semibold text-foreground">Jane Doe</div>
                <div className="text-sm text-muted-foreground">CTO, TechCorp Inc.</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
