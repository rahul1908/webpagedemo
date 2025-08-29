"use client"

import { motion } from 'framer-motion'

export function LogoShowcase() {
  return (
    <section className="py-20 bg-[#0A2540] text-white border-b border-[#0A2540]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Main Logo Banner */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-12 lg:p-16 hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col items-center text-center space-y-10">
              <img 
                src="/PCG_MindRift_Co_Logo-06.jpg" 
                alt="PCG POREE CONSULTING GROUP & MindRift" 
                className="h-64 w-auto object-contain"
              />
              <div className="space-y-6">
                <h3 className="text-5xl font-bold text-white">PCG & MindRift</h3>
                <p className="text-2xl text-white/80 font-medium">POREE CONSULTING GROUP</p>
                <div className="flex flex-col items-center justify-center gap-4 text-base font-semibold tracking-wide">
                  <span className="text-[#00B894] px-6 py-3 bg-[#00B894]/20 rounded-full border border-[#00B894]/40">INNOVATE | INTEGRATE | ELEVATE</span>
                  <span className="text-white px-6 py-3 bg-white/20 rounded-full border border-white/30">COURAGE TO TRANSFORM. POWER TO EVOLVE</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mt-12"
          >
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              United in delivering intelligent digital solutions that transform businesses 
              and drive sustainable growth through innovation and strategic thinking.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
