"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { LucideIcon, ArrowRight } from 'lucide-react'

interface SolutionCardProps {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
  cta: string
}

export function SolutionCard({ icon: Icon, title, description, features, cta }: SolutionCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="h-full border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/10 backdrop-blur-sm rounded-xl">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#00B894]/20 border border-[#00B894]/40">
            <Icon className="h-7 w-7 text-[#00B894]" />
          </div>
          <CardTitle className="text-xl font-semibold text-white">{title}</CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1">
          <CardDescription className="text-base text-white/80 leading-relaxed mb-6">
            {description}
          </CardDescription>
          
          <ul className="space-y-2">
            {features.map((feature, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-2 text-sm text-white/70"
              >
                <div className="h-1.5 w-1.5 rounded-full bg-[#00B894]" />
                {feature}
              </motion.li>
            ))}
          </ul>
        </CardContent>
        
        <CardFooter className="pt-4">
          <Button 
            variant="outline" 
            className="w-full group hover:bg-[#00B894] hover:text-white border-[#00B894] hover:border-[#00B894] transition-all duration-200"
            asChild
          >
            <a href="https://mindrift-portal.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              {cta}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
