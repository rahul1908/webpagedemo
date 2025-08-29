"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !consent) {
      toast({
        title: "Validation Error",
        description: "Please provide your email and accept the terms.",
        variant: "destructive",
      })
      return
    }

    if (!email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setEmail('')
      setConsent(false)
      
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter. Welcome aboard!",
      })
    }, 1500)
  }

  if (isSubmitted) {
    return (
      <section className="py-20 sm:py-32 bg-[#0A2540] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#00B894]/20 border border-[#00B894]/40">
              <CheckCircle className="h-10 w-10 text-[#00B894]" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
              Welcome to Our Community!
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Thank you for subscribing! You'll receive our latest insights, product updates, 
              and industry news directly in your inbox.
            </p>
            <Button 
              onClick={() => setIsSubmitted(false)}
              variant="outline"
              className="px-8 py-3 h-12 border-[#00B894] text-[#00B894] hover:bg-[#00B894] hover:text-white transition-all duration-200"
            >
              Subscribe Another Email
            </Button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 sm:py-32 bg-[#0A2540] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#00B894]/20 border border-[#00B894]/40">
            <Mail className="h-10 w-10 text-[#00B894]" />
          </div>
          
          <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
            Stay Updated with PCG & MindRift
          </h2>
          
          <p className="text-lg text-white/80 mb-8">
            Get the latest insights on business technology, industry trends, and product updates. 
            Join thousands of professionals who trust us for their digital transformation journey.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 text-base bg-white/10 border-white/20 text-white placeholder:text-white/50"
                required
              />
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="h-12 px-8 bg-[#00B894] hover:bg-[#00B894]/90 text-white transition-all duration-200"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Subscribing...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Subscribe
                  </div>
                )}
              </Button>
            </div>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="consent"
                checked={consent}
                onCheckedChange={(checked) => setConsent(checked as boolean)}
                className="mt-1"
              />
              <label 
                htmlFor="consent" 
                className="text-sm text-white/70 leading-relaxed"
              >
                I agree to receive email communications from PCG & MindRift. 
                I can unsubscribe at any time. We respect your privacy and will never share your information.
              </label>
            </div>
          </form>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#00B894]" />
              <span>No spam, ever</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-white" />
              <span>Unsubscribe anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#00B894]" />
              <span>Industry insights</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
