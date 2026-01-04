'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function Header({ activePage }: { activePage?: string }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/projects', label: 'Projects' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primer-border bg-white/95 backdrop-blur transition-all duration-300">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer group">
          <div className="h-8 w-8 rounded bg-gradient-to-br from-primer-blue to-primer-purple flex items-center justify-center text-white font-bold text-sm ring-2 ring-gray-200 group-hover:rotate-12 transition-transform">
            T
          </div>
          <span className="font-bold text-xl hidden md:block text-gray-900">TechFirm</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-semibold text-gray-500">
          {navItems.map((item) => (
            <Link 
              key={item.href}
              href={item.href}
              className={cn(
                "hover:text-gray-900 hover:bg-primer-subtle px-3 py-1.5 rounded-md transition-colors",
                activePage === item.href ? "text-primer-blue" : ""
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link href="/contact" className="hidden md:block text-sm font-semibold text-gray-500 hover:text-primer-blue transition-colors">
            Get Quote
          </Link>
          <Link href="/contact" className="text-sm font-semibold text-white bg-primer-green hover:bg-primer-greenHover border border-transparent rounded-md px-3 py-1.5 transition-colors shadow-sm">
            Start Project
          </Link>
          
          {/* Mobile Hamburger */}
          <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="md:hidden p-2 text-gray-600 focus:outline-none">
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileOpen && (
        <div className="md:hidden border-t border-primer-border bg-white shadow-lg absolute w-full left-0 top-16 z-40 animate-slide-in-up">
          <div className="flex flex-col p-4 space-y-2 text-sm font-semibold text-gray-500">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="block px-3 py-2 rounded-md hover:bg-primer-subtle">
                {item.label}
              </Link>
            ))}
            <div className="h-px bg-gray-200 my-2"></div>
            <Link href="/contact" className="block px-3 py-2 text-center bg-primer-green text-white rounded-md font-semibold">
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}