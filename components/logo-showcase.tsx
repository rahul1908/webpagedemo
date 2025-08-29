"use client"

import { motion } from 'framer-motion'

export function LogoShowcase() {
  return (
    <section className="py-12 bg-gradient-to-r from-gray-50 to-white border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
                     {/* Main Logo Banner */}
           <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-8 lg:p-12">
             <div className="flex flex-col items-center text-center space-y-8">
               <img 
                 src="/PCG_MindRift_Co_Logo-06.jpg" 
                 alt="PCG POREE CONSULTING GROUP & MindRift" 
                 className="h-36 w-auto object-contain"
               />
               <div className="space-y-4">
                 <h3 className="text-4xl font-bold text-gray-800">PCG & MindRift</h3>
                 <p className="text-xl text-gray-600">POREE CONSULTING GROUP</p>
                 <div className="flex flex-col items-center justify-center gap-3 text-sm font-semibold tracking-wide">
                   <span className="text-blue-600 px-4 py-2 bg-blue-50 rounded-full">INNOVATE | INTEGRATE | ELEVATE</span>
                   <span className="text-slate-700 px-4 py-2 bg-slate-50 rounded-full">COURAGE TO TRANSFORM. POWER TO EVOLVE</span>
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
             className="text-center mt-8"
           >
             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
               United in delivering intelligent digital solutions that transform businesses 
               and drive sustainable growth through innovation and strategic thinking.
             </p>
           </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
