'use client'

import { Quote, Star } from 'lucide-react'
import { cn } from "@/lib/utils"

interface TestimonialCardProps {
  name: string
  role: string
  company: string
  quote: string
  avatar: string
}

export default function TestimonialCard({ name, role, company, quote, avatar }: TestimonialCardProps) {
  return (
    <div className="bg-white border border-primer-border rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in">
      <div className="flex gap-4 mb-4">
        <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-primer-border">
           {/* Placeholder Avatar */}
          <div className="h-full w-full bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-bold">
            {name.charAt(0)}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1 mb-1">
            <div className="w-3 h-3 bg-yellow-400 fill-current"></div>
            <div className="w-3 h-3 bg-yellow-400 fill-current"></div>
            <div className="w-3 h-3 bg-yellow-400 fill-current"></div>
            <div className="w-3 h-3 bg-yellow-400 fill-current"></div>
            <div className="w-3 h-3 bg-yellow-400 fill-current"></div>
          </div>
          <h3 className="font-bold text-lg text-gray-900">{name}</h3>
          <p className="text-sm text-primer-blue font-medium">{role}</p>
          <p className="text-xs text-gray-500">@ {company}</p>
        </div>
      </div>
      <blockquote className="relative pl-8 border-l-4 border-primer-subtle italic text-gray-600">
        <Quote className="absolute top-0 left-0 text-primer-border h-6 w-6" />
        <p className="relative z-10 text-lg leading-relaxed">"{quote}"</p>
      </blockquote>
    </div>
  )
}