"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 md:px-6">
        
        {/* Logo Placeholder (CSS Shape) */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center text-white font-bold text-sm ring-2 ring-gray-200">
            G
          </div>
          <span className="hidden font-bold text-xl md:block">YOUR_BRAND</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-git-blue transition-colors">Product</a>
          <a href="#" className="hover:text-git-blue transition-colors">Solutions</a>
          <a href="#" className="hover:text-git-blue transition-colors">Open Source</a>
          <a href="#" className="hover:text-git-blue transition-colors">Pricing</a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <Input 
              type="text" 
              placeholder="Search or jump to..." 
              className="h-9 w-64 rounded-md border-gray-300 bg-gray-50 pl-9 text-sm focus-visible:ring-git-blue focus-visible:border-git-blue"
            />
          </div>
          <Button variant="ghost" className="hidden md:flex text-gray-600 hover:bg-gray-100">
            Sign In
          </Button>
          <Button className="bg-git-green hover:bg-git-greenHover text-white hidden md:flex border-0 rounded-md">
            Sign Up
          </Button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t bg-white md:hidden"
          >
            <nav className="flex flex-col p-4 space-y-4 text-sm font-medium text-gray-600">
              <a href="#" className="block py-2">Product</a>
              <a href="#" className="block py-2">Solutions</a>
              <a href="#" className="block py-2">Pricing</a>
              <div className="h-px bg-gray-200"></div>
              <a href="#" className="block py-2 text-git-blue">Sign In</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}