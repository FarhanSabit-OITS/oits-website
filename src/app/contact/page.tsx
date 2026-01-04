'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Header from '@/components/site/header'
import Footer from '@/components/site/footer'
import Toast from '@/components/ui/toast'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', budget: '' })
  const [toastMessage, setToastMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Mock Submission
    setTimeout(() => {
      setToastMessage('Message sent successfully!')
      setIsSubmitting(false)
      setFormData({ name: '', email: '', message: '', budget: '' })
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-white">
<Header />
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* Left: Info */}
            <div>
              <h1 className="text-4xl font-bold mb-6 text-gray-900">Let's start a conversation.</h1>
              <p className="text-xl text-gray-600 mb-8">Have a project in mind? Fill out the form and we'll get back to you within 24 hours.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded bg-blue-50 flex items-center justify-center text-primer-blue shrink-0"><Mail className="w-5 h-5" /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Email Us</h3>
                    <p className="text-sm text-gray-500">hello@techfirm.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded bg-green-50 flex items-center justify-center text-primer-green shrink-0"><Phone className="w-5 h-5" /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Call Us</h3>
                    <p className="text-sm text-gray-500">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded bg-purple-50 flex items-center justify-center text-primer-purple shrink-0"><MapPin className="w-5 h-5" /></div>
                  <div>
                    <h3 className="font-bold text-gray-900">Visit Office</h3>
                    <p className="text-sm text-gray-500">123 Tech Blvd, Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="bg-white border border-primer-border rounded-xl p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                  <Input required placeholder="John Doe" className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                  <Input type="email" required placeholder="john@example.com" className="w-full" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Budget Range</label>
                  <Select defaultValue="Under $5k">
                    <SelectTrigger className="w-full"><SelectValue placeholder="Select a budget" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Under $5k">Under $5k</SelectItem>
                      <SelectItem value="$5k - $15k">$5k - $15k</SelectItem>
                      <SelectItem value="$15k - $50k">$15k - $50k</SelectItem>
                      <SelectItem value="$50k+">$50k+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                  {/* Using a textarea for simplicity, can be styled with textarea component */}
                  <textarea required rows={4} placeholder="Tell us about your project..." className="w-full rounded-md border-gray-300 bg-primer-subtle px-3 py-2 text-sm focus:border-primer-blue focus:ring-2 focus:ring-primer-blue/20 outline-none" />
                </div>
                <Button disabled={isSubmitting} type="submit" className="w-full h-12 bg-primer-green text-white font-semibold hover:bg-primer-greenHover border border-transparent shadow-sm">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
      
      {/* Floating Toast */}
      {toastMessage && <Toast message={toastMessage} />}
    </div>
  )
}