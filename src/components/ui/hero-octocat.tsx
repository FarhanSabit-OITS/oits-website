'use client'

import React, { useState, useRef, useEffect } from 'react'
import { cn } from "@/lib/utils"

export default function HeroOctocat() {
  const [pupilPos, setPupilPos] = useState({ x: 6, y: 8 }) // CSS offset within eye
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    // Calculate percentage (0 to 1) relative to container
    const percentX = mouseX / rect.width
    const percentY = mouseY / rect.height

    // Map 0-1 to CSS pixel range (-2px to 2px)
    const moveX = (percentX - 0.5) * 4
    const moveY = (percentY - 0.5) * 4

    setPupilPos({ x: moveX, y: moveY })
  }

  return (
    <div ref={containerRef} onMouseMove={handleMouseMove} className="relative w-[200px] h-[200px] flex items-center justify-center">
      <div className="relative bg-white rounded-3xl p-10 shadow-2xl border border-primer-border z-10 transform hover:scale-[1.02] transition-transform duration-500">
        
        {/* Octocat Body */}
        <div className="absolute bottom-0 left-0 w-[130px] h-[110px] bg-[#24292f] rounded-full shadow-inner"></div>
        
        {/* Octocat Head */}
        <div className="absolute -top-[15px] left-[18px] w-[90px] h-[80px] bg-[#24292f] rounded-full z-20"></div>

        {/* Eyes */}
        <div className="absolute top-[25px] left-[14px] w-[20px] h-[25px] bg-white rounded-full z-30">
          <div className={cn("absolute top-[10px] left-[7px] w-[8px] h-[8px] bg-black rounded-full transition-transform duration-100")} style={{ transform: `translate(${pupilPos.x}px, ${pupilPos.y}px)` }}></div>
        </div>
        <div className="absolute top-[25px] left-[52px] w-[20px] h-[25px] bg-white rounded-full z-30">
          <div className={cn("absolute top-[10px] left-[7px] w-[8px] h-[8px] bg-black rounded-full transition-transform duration-100")} style={{ transform: `translate(${pupilPos.x}px, ${pupilPos.y}px)` }}></div>
        </div>

        {/* Tentacles */}
        <div className="octocat-tentacle t1 absolute -bottom-[15px] left-[15px] w-[10px] h-[50px] bg-[#24292f] rounded-[10px] z-10"></div>
        <div className="octocat-tentacle t2 absolute -bottom-[15px] left-[40px] w-[10px] h-[50px] bg-[#24292f] rounded-[10px] z-10"></div>
        <div className="octocat-tentacle t3 absolute -bottom-[15px] right-[40px] w-[10px] h-[50px] bg-[#24292f] rounded-[10px] z-10"></div>
        <div className="octocat-tentacle t4 absolute -bottom-[15px] right-[15px] w-[10px] h-[50px] bg-[#24292f] rounded-[10px] z-10"></div>
      </div>

      {/* Decorative Blob */}
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-primer-subtle rounded-full -z-10"></div>
    </div>
  )
}