'use client'

import Header from "@/components/site/header"
import Footer from "@/components/site/footer"
import TestimonialCard from "@/components/ui/testimonial-card"
import { motion } from "framer-motion"

const testimonials = [
  { name: "Sarah Jenkins", role: "CTO", company: "FinTech Startups", quote: "TechFirm transformed our infrastructure. They handled the migration to Next.js flawlessly." },
  { name: "Michael Chang", role: "Product Manager", company: "HealthTrack", quote: "The attention to detail in the mobile app design was incredible. Users love the new interface." },
  { name: "Elena Rodriguez", role: "Founder", company: "SaaS Ventures", quote: "Fastest agency I've ever worked with. Delivered our MVP in 4 weeks." },
]

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-white">
      <Header activePage="/testimonials" />
      
      <section className="pt-24 pb-16 bg-primer-subtle border-b border-primer-border">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Loved by developers & founders.
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. See what our partners have to say about our work.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <TestimonialCard {...item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}