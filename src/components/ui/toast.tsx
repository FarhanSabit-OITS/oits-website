'use client'

import React, { useEffect, useState } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from "@/lib/utils"

export default function Toast({ message }: { message: string }) {
  const [visible, setVisible] = useState(true)
  const [removed, setRemoved] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setRemoved(true)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  const onClose = () => {
    setRemoved(true)
  }

  if (removed) return null

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 animate-fade-in">
      <div className={cn(
        "bg-primer-black text-white px-6 py-3 rounded shadow-lg border border-primer-border flex items-center justify-between gap-3 min-w-[300px]",
        "animate-slide-in-up"
      )}>
        <div className="flex items-center gap-3">
          <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
          <span className="font-medium text-sm">{message}</span>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}