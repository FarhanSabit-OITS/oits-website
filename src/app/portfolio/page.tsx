'use client'

import { useState } from 'react'
import Header from '@/components/site/header'
import Footer from '@/components/site/footer'
import Image from 'next/image'
import { Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Portfolio() {
  const [filter, setFilter] = useState<'all' | 'web' | 'mobile' | 'design'>('all')

  const projects = [
    { title: "E-Commerce Store", category: 'web', img: "https://via.placeholder.com/300" },
    { title: "Delivery Driver App", category: 'mobile', img: "https://via.placeholder.com/300" },
    { title: "SaaS Dashboard UI", category: 'design', img: "https://via.placeholder.com/300" },
    { title: "Corporate Website", category: 'web', img: "https://via.placeholder.com/300" },
  ]

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <div className="min-h-screen bg-white">
<Header />      
      <section className="pt-24 pb-16 bg-primer-subtle">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">Our Complete Portfolio</h1>
          <p className="text-xl text-gray-600 mb-12 text-center">Filter by category to see specific expertise.</p>
          
          {/* Filters - Responsive Grid */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-16">
            {[
              { id: 'all', label: 'All' },
              { id: 'web', label: 'Web' },
              { id: 'mobile', label: 'Mobile' },
              { id: 'design', label: 'UI/UX' },
            ].map((tab) => (
              <Button 
                key={tab.id}
                onClick={() => setFilter(tab.id as any)} 
                variant={filter === tab.id ? "default" : "ghost"} // Ghost for unselected creates transparent bg
                className={cn(
                  "h-10 px-4 md:px-6 rounded-full text-sm font-semibold transition-all",
                  filter === tab.id 
                    ? "bg-white border-primer-blue text-gray-900 shadow-sm hover:bg-gray-50" 
                    : "bg-transparent border border-gray-300 text-gray-600 hover:bg-gray-100 hover:border-gray-400"
                )}
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Grid - Responsive Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProjects.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all animate-fade-in">
                <div className="h-48 bg-gray-200 relative">
                  <Image src={item.img} alt={item.title} fill className="object-cover w-full h-full" />
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="font-bold text-lg md:text-xl mb-2">{item.title}</h3>
                  <span className="text-xs md:text-sm text-gray-400 uppercase">{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}