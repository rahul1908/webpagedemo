"use client"

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Solutions', href: '#solutions' },
  { name: 'Knowledge', href: '#knowledge' },
  { name: 'Contact', href: '#contact' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
]

const solutions = [
  { name: 'Helpdesk', href: '/solutions/helpdesk' },
  { name: 'ePOD', href: '/solutions/epod' },
  { name: 'CRM', href: '/solutions/crm' },
  { name: 'AI Portal', href: '/solutions/ai-portal' },
]

const locations = [
     {
     country: 'South Africa',
     city: 'Johannesburg',
     address: '123 Business District, Sandton, 2196',
     phone: '+27 11 123 4567',
     email: 'za@pcgmindrift.com'
   },
   {
     country: 'Cyprus',
     city: 'Limassol',
     address: '456 Tech Street, Limassol, 3030',
     phone: '+357 25 123 456',
     email: 'cy@pcgmindrift.com'
   }
]

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="flex items-center space-x-2">
                <img 
                  src="/PCG_MindRift_Co_Logo-06.jpg" 
                  alt="PCG POREE CONSULTING GROUP & MindRift" 
                  className="h-10 w-auto object-contain"
                />
                <div>
                  <div className="text-sm font-bold text-foreground">PCG & MindRift</div>
                  <div className="text-xs text-muted-foreground">POREE CONSULTING GROUP</div>
                </div>
              </div>
            </div>
                         <p className="text-muted-foreground mb-6 leading-relaxed">
               We transform businesses through intelligent digital solutions, combining strategic thinking 
               with cutting-edge technology to deliver measurable outcomes and drive sustainable growth.
             </p>
             <div className="flex flex-wrap gap-2 mb-4">
               <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full">INNOVATE | INTEGRATE | ELEVATE</span>
               <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs font-semibold rounded-full">COURAGE TO TRANSFORM</span>
             </div>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                  >
                    {link.name}
                    {link.href.startsWith('http') && <ExternalLink className="h-3 w-3" />}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Solutions</h3>
            <ul className="space-y-3">
              {solutions.map((solution) => (
                <li key={solution.name}>
                  <Link 
                    href={solution.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {solution.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                                 <div>
                   <p className="font-medium text-foreground">General Inquiries</p>
                   <a href="mailto:info@pcgmindrift.com" className="text-muted-foreground hover:text-foreground transition-colors">
                     info@pcgmindrift.com
                   </a>
                 </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Support</p>
                  <a href="tel:+1234567890" className="text-muted-foreground hover:text-foreground transition-colors">
                    +1 (234) 567-8900
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Locations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t"
        >
          <h3 className="font-semibold text-foreground mb-6 text-center">Our Locations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {locations.map((location, index) => (
              <div key={location.country} className="text-center">
                <h4 className="font-semibold text-foreground mb-2">{location.city}, {location.country}</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center justify-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {location.address}
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Phone className="h-4 w-4" />
                    {location.phone}
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <Mail className="h-4 w-4" />
                    {location.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 pt-8 border-t text-center"
        >
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} PCG POREE CONSULTING GROUP & MindRift. All rights reserved. 
            Built with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
