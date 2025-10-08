"use client"
import { useEffect, useState } from "react"

interface SectionHeaderProps {
  badge: string
  title: string
  description: string
}

export function SectionHeader({ badge, title, description }: SectionHeaderProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-300 backdrop-blur-sm">
        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
        <span className="text-blue-400 text-sm font-medium tracking-wider uppercase">{badge}</span>
      </div>
      <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent mb-4 hover:bg-gradient-to-r hover:from-blue-300 hover:via-purple-300 hover:to-cyan-300 transition-all duration-500">
        {title}
      </h2>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">{description}</p>
    </div>
  )
}
