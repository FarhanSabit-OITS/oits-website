import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { ArrowLeft, Search } from "lucide-react"
import { motion } from "framer-motion"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="text-center"
      >
        <h1 className="text-6xl font-bold mb-4 text-gray-900">404</h1>
        <h2 className="text-2xl font-medium text-gray-600 mb-8">Page not found</h2>
        <p className="text-gray-500 mb-8">The link you followed may be broken, or the page has been removed.</p>
        
        <div className="flex gap-4">
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Go back home
            </Button>
          </Link>
          <Link href="/projects">
            <Button variant="ghost" className="gap-2 text-gray-500 hover:text-gray-900">
              <Search className="w-4 h-4" />
              View Projects
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}