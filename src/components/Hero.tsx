"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Zap, GitBranch, Lock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-32">
      <div className="container mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium text-gray-600 bg-gray-50">
              <span className="mr-2 h-2 w-2 rounded-full bg-git-green"></span>
              v2.0 is now available
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Let’s build from <br />
              <span className="text-git-blue">here</span>
            </h1>
            
            <p className="max-w-[600px] text-lg text-gray-600 md:text-xl">
              The world’s leading AI-powered developer platform to build, scale, and deliver secure software.
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button className="h-12 w-full rounded-md border-0 bg-git-green text-lg font-semibold text-white hover:bg-git-greenHover sm:w-auto">
                Sign up for YOUR_BRAND
              </Button>
              <Button variant="outline" className="h-12 w-full rounded-md border-gray-300 text-lg font-semibold text-gray-700 hover:bg-gray-50 sm:w-auto">
                Start a free trial
              </Button>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 pt-4">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-git-green" />
                <span>Free for individuals</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-git-blue" />
                <span>Enterprise Security</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Content - CSS Art Placeholder for Mascot */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/50 to-purple-100/50 blur-3xl rounded-full" />
            
            {/* The "Mascot" - Pure CSS */}
            <div className="relative z-10 w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              {/* Body */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200 border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden">
                {/* Inner Details */}
                <div className="w-3/4 h-3/4 rounded-xl bg-white shadow-inner flex items-center justify-center">
                  {/* Eyes */}
                  <div className="flex gap-8">
                    <div className="h-8 w-8 rounded-full bg-black relative">
                      <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-white" />
                    </div>
                    <div className="h-8 w-8 rounded-full bg-black relative">
                      <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-white" />
                    </div>
                  </div>
                  {/* Mouth */}
                  <div className="absolute bottom-12 h-4 w-12 rounded-full border-b-2 border-black" />
                </div>
                {/* Tentacles (CSS Shapes) */}
                <div className="absolute -bottom-4 -left-4 h-20 w-4 bg-gray-200 rounded-full" />
                <div className="absolute -bottom-8 left-8 h-24 w-4 bg-gray-200 rounded-full" />
                <div className="absolute -bottom-8 right-8 h-24 w-4 bg-gray-200 rounded-full" />
                <div className="absolute -bottom-4 -right-4 h-20 w-4 bg-gray-200 rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}