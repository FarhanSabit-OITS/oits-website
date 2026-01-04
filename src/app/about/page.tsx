'use client'

import { motion } from "framer-motion"
import Header from "@/components/shared/header"
import Footer from "@/components/shared/footer"

export default function About() {
  return (
    <div className="min-h-screen bg-white">
<Header />
      {/* Hero */}
      <section className="pt-24 pb-16 bg-primer-subtle border-b border-primer-border">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Building the future of software.
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            We are a team of passionate engineers, designers, and strategists dedicated to delivering excellence.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="mb-6 text-primer-blue font-bold text-sm uppercase tracking-wider">Our Mission</div>
              <h2 className="text-3xl font-bold mb-4">To empower businesses through code.</h2>
              <p className="text-gray-600 leading-relaxed">
                We believe that great software shouldn't be reserved for tech giants. Our mission is to provide enterprise-grade solutions to startups and SMEs, leveling the playing field and enabling innovation everywhere.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-6 text-primer-purple font-bold text-sm uppercase tracking-wider">Our Vision</div>
              <h2 className="text-3xl font-bold mb-4">To be the partner of choice for digital transformation.</h2>
              <p className="text-gray-600 leading-relaxed">
                We envision a world where technical debt is a thing of the past. By creating scalable, maintainable, and secure architectures, we aim to help our clients focus on what they do best: running their business.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}