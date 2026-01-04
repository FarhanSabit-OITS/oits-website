'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Menu, ArrowRight, Home, FileText, Zap, Briefcase, Code, Users, Mail, Phone, MessageCircle, Shield, FileKey } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Header() {
  const pathname = usePathname()
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/about', label: 'About', icon: FileText },
    { href: '/services', label: 'Services', icon: Zap },
    { href: '/projects', label: 'Projects', icon: Briefcase },
    { href: '/portfolio', label: 'Portfolio', icon: Code },
    { href: '/blog', label: 'Blog', icon: Users },
    { href: '/testimonials', label: 'Testimonials', icon: MessageCircle }, // ADDED
    { href: '/pricing', label: 'Pricing', icon: FileKey }, // ADDED
    { href: '/careers', label: 'Careers', icon: Users },
    { href: '/contact', label: 'Contact', icon: Mail },
    { href: '/terms', label: 'Terms', icon: Shield }, // ADDED
    { href: '/privacy', label: 'Privacy', icon: FileKey }, // ADDED
  ]

  const handleMobileLinkClick = () => {
    setIsMobileOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primer-border bg-white/95 backdrop-blur transition-all duration-300">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer group" aria-label="TechFirm Home">
          <div className="h-8 w-8 rounded bg-gradient-to-br from-primer-blue to-primer-purple flex items-center justify-center text-white font-bold text-sm ring-2 ring-gray-200 group-hover:rotate-12 transition-transform">
            T
          </div>
          <span className="font-bold text-xl hidden md:block text-gray-900 group-hover:text-primer-blue transition-colors">TechFirm</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-4">
          <NavigationMenu>
            <NavigationMenuTrigger 
              className="px-4 py-2 hover:bg-primer-subtle rounded-md transition-colors font-semibold text-gray-500 focus:bg-primer-subtle focus:text-gray-900 data-[state=open]:bg-primer-subtle data-[state=open]:text-gray-900"
              aria-label="Toggle Navigation Menu"
            >
              Menu
            </NavigationMenuTrigger>
            <NavigationMenuContent className="w-full min-w-[300px] p-2 space-y-1">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} legacyBehavior passHref>
                  <NavigationMenuItem 
                    className={cn(
                      "relative cursor-pointer transition-colors select-none outline-none flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium",
                      pathname === item.href ? "bg-primer-subtle text-primer-blue font-bold" : ""
                    )}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    <item.icon className={cn("w-4 h-4", pathname === item.href ? "text-primer-blue" : "text-gray-500")} />
                    {item.label}
                  </NavigationMenuItem>
                </Link>
              ))}
            </NavigationMenuContent>
          </NavigationMenu>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link href="/contact" className="hidden md:flex items-center gap-1.5 text-sm font-semibold transition-colors px-4 py-2 rounded-md hover:bg-gray-50">
            <Phone className="w-4 h-4 text-gray-500" />
            <span>Get a Quote</span>
          </Link>
          
          <Link href="/contact" className="text-sm font-semibold text-white bg-primer-green hover:bg-primer-greenHover border border-transparent rounded-md px-4 py-2 transition-colors shadow-sm focus:ring-2 focus:ring-primer-green/20">
            Start Project
          </Link>
          
          {/* Mobile Trigger */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden p-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-200" aria-label="Open Mobile Menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] px-6 py-6">
              <SheetHeader className="border-b border-gray-100 mb-4 pb-4">
                <SheetTitle className="text-gray-900">Main Menu</SheetTitle>
                <SheetDescription className="text-gray-500 text-xs">Explore our platform</SheetDescription>
              </SheetHeader>
              
              <div className="flex flex-col space-y-1">
                {navItems.map((item) => (
                  <Link 
                    key={item.href} 
                    href={item.href} 
                    onClick={handleMobileLinkClick} 
                    className="flex w-full items-center gap-4 px-4 py-3 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    <item.icon className={cn("w-5 h-5", pathname === item.href ? "text-primer-blue" : "text-gray-500")} />
                    <span className={cn("text-sm font-medium", pathname === item.href ? "text-gray-900 font-bold" : "text-gray-700")}>{item.label}</span>
                  </Link>
                ))}
              </div>
              
              <div className="h-px bg-gray-200 my-2"></div>
              
              <Link href="/contact" onClick={handleMobileLinkClick} className="flex w-full items-center justify-center gap-3 px-4 py-3 rounded-md bg-primer-green text-white font-semibold hover:bg-primer-greenHover transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm font-bold">Get a Quote</span>
              </Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}