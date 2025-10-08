"use client"

import { useEffect, useState } from "react"

interface AnimatedBackgroundProps {
  isTransitioning: boolean
  slideDirection: "left" | "right" | null
}

export function AnimatedBackground({ isTransitioning, slideDirection }: AnimatedBackgroundProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5" />

      {/* Animated Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-2xl animate-bounce"
        style={{ animationDuration: "6s" }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full transition-all duration-1000 ${isTransitioning ? "animate-ping scale-150 opacity-100" : "animate-pulse scale-100 opacity-50"
              }`}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
              animationDelay: `${i * 200}ms`,
              transform: isTransitioning
                ? `translate(${slideDirection === "left" ? "-50px" : "50px"}, -20px) rotate(${i * 60}deg)`
                : "translate(0, 0) rotate(0deg)",
            }}
          />
        ))}
      </div>
    </>
  )
}
