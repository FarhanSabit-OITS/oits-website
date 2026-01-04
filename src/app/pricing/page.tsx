'use client'

import { useState } from 'react'
import Header from "@/components/site/header"
import Footer from "@/components/site/footer"
import { Button } from "@/components/ui/button"
import { Card3D } from "@/components/ui/3d-card"
import { Zap, Users, Lock, Check } from "lucide-react"
import PricingFeatures from "@/components/ui/pricing-features"

export default function Pricing() {
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <div className="min-h-screen bg-white text-primer-black font-sans">
      <Header activePage="/pricing" />

      <section className="pt-24 pb-16 bg-primer-subtle border-b border-primer-border">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Start small or go big. No hidden fees.
          </p>
          
          {/* Toggle */}
          <div className="inline-flex items-center justify-center p-1 bg-gray-200 rounded-full mb-8">
            <button 
              onClick={() => setCycle('monthly')}
              className={cn("px-6 py-2 text-sm font-semibold rounded-full transition-all", cycle === 'monthly' ? "bg-white text-gray-900 shadow-sm" : "bg-transparent text-gray-600")}
            >
              Monthly
            </button>
            <button 
              onClick={() => setCycle('yearly')}
              className={cn("px-6 py-2 text-sm font-semibold rounded-full transition-all", cycle === 'yearly' ? "bg-white text-gray-900 shadow-sm" : "bg-transparent text-gray-600")}
            >
              Yearly <span className="ml-2 text-xs text-green-600 font-bold">Save 20%</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Basic Plan */}
            <div className="bg-white border border-primer-border rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">MVP</h3>
                <div className="px-3 py-1 bg-gray-100 rounded-md text-xs font-bold text-gray-500 uppercase">Starter</div>
              </div>
              <div className="text-4xl font-bold mb-6 text-gray-900">
                $5,000<span className="text-sm text-gray-500 font-normal">/mo</span>
              </div>
              <p className="text-gray-600 mb-8 text-sm">Perfect for validating your MVP idea with a functional prototype.</p>
              <PricingFeatures features={["Custom Code", "Documentation", "Email Support"]} color="blue" />
              <Button className="w-full mt-6" variant="outline">Choose MVP</Button>
            </div>

            {/* Pro Plan */}
            <div className="bg-white border-2 border-primer-blue rounded-xl p-8 shadow-xl transform md:-translate-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primer-blue text-white text-xs px-3 py-1 rounded-bl font-bold">BEST VALUE</div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">Standard</h3>
                <div className="px-3 py-1 bg-primer-blue/10 text-primer-blue rounded-md text-xs font-bold uppercase">Recommended</div>
              </div>
              <div className="text-4xl font-bold mb-6 text-gray-900">
                $15,000<span className="text-sm text-gray-500 font-normal">/mo</span>
              </div>
              <p className="text-gray-600 mb-8 text-sm">Full-featured web or mobile application with admin dashboard.</p>
              <PricingFeatures features={["Custom Code", "Documentation", "Email Support", "Priority Support"]} color="green" />
              <Button className="w-full mt-6 bg-primer-blue hover:bg-primer-blueHover text-white">Choose Standard</Button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white border border-primer-border rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">Enterprise</h3>
                <div className="px-3 py-1 bg-gray-100 rounded-md text-xs font-bold text-gray-500 uppercase">Custom</div>
              </div>
              <div className="text-4xl font-bold mb-6 text-gray-900">
                Contact Us
              </div>
              <p className="text-gray-600 mb-8 text-sm">Complex systems, custom integrations, and dedicated support.</p>
              <PricingFeatures features={["24/7 Support", "SLA Guarantee", "Custom Integrations"]} color="blue" />
              <Button className="w-full mt-6">Contact Sales</Button>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}