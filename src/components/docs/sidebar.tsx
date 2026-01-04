'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, ChevronDown, Menu, BookOpen, Zap, Layers, Box, Settings, Cpu, FileCode, LayoutDashboard, List, Database, Globe, CreditCard } from 'lucide-react'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface SidebarSectionProps {
  id: string
  title: string
  icon: React.ElementType
  items: string[]
}

const sections: SidebarSectionProps[] = [
  { id: 'getting-started', title: 'Getting Started', icon: Menu, items: ['Installation', 'Quick Start', 'Environment Variables'] },
  { id: 'modules', title: 'Modules', icon: Layers, items: ['Authentication', 'Project Management', 'CMS', 'Billing'] },
  { id: 'projects', title: 'Projects', icon: Box, items: ['Overview', 'My Projects', 'Archived'] },
  { id: 'api', title: 'API Reference', icon: Database, items: ['Authentication', 'Users', 'Webhooks', 'Rate Limits'] },
  { id: 'ui-components', title: 'UI Components', icon: LayoutDashboard, items: ['Header', 'Cards', 'Buttons', 'Forms'] },
  { id: 'status', title: 'System Status', icon: Cpu, items: ['Uptime', 'Incident History', 'Service Health'] },
]

export default function DocumentationSidebar() {
  const [activeSection, setActiveSection] = useState('modules')

  return (
    <div className="w-64 h-screen bg-primer-subtle border-r border-primer-border flex-shrink-0 sticky top-0 overflow-y-auto hidden md:block">
      {/* Header */}
      <div className="p-6 border-b border-primer-border">
        <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 hover:text-primer-blue">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-primer-blue to-primer-purple flex items-center justify-center text-white font-bold text-sm">T</div>
            <span>TechFirm Docs</span>
        </Link>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <input type="text" placeholder="Search documentation..." className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primer-blue focus:ring-1 focus:ring-primer-blue/20" />
          <Globe className="absolute right-2 top-2.5 text-gray-400 h-4 w-4" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-2 space-y-1">
        {sections.map((section) => (
          <div key={section.id}>
            <button
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors",
                activeSection === section.id ? "bg-primer-blue text-white" : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <div className="flex items-center gap-2">
                <section.icon className="h-4 w-4 shrink-0" />
                {section.title}
              </div>
              {activeSection === section.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>

            {/* Sub-items (only active section) */}
            {activeSection === section.id && (
              <div className="pl-10 space-y-1 mt-1 animate-fade-in">
                {section.items.map((item) => (
                  <Link key={item} href={`#${section.id}-${item.toLowerCase().replace(/\s+/g, '-')}`} className="block px-3 py-1 text-sm text-gray-600 hover:text-primer-blue rounded-md hover:bg-gray-100">
                    {item}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-primer-border mt-4 text-xs text-center text-gray-500">
        v2.4.0
      </div>
    </div>
  )
}