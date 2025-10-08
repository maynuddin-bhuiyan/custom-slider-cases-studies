"use client"

import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface CarouselControlsProps {
  currentIndex: number
  totalProjects: number
  isTransitioning: boolean
  slideDirection: "left" | "right" | null
  onPrevious: () => void
  onNext: () => void
  onGoTo: (index: number) => void
  viewAllHref: string
}

export function CarouselControls({
  currentIndex,
  totalProjects,
  isTransitioning,
  slideDirection,
  onPrevious,
  onNext,
  onGoTo,
  viewAllHref,
}: CarouselControlsProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`flex flex-col lg:flex-row items-center justify-between gap-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
    >
      <div className="flex items-center gap-6">
        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={onPrevious}
            disabled={isTransitioning}
            className={`inline-flex items-center justify-center w-12 h-12 bg-slate-800/50 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 text-white transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl backdrop-blur-sm ${isTransitioning && slideDirection === "right"
              ? "scale-125 rotate-180 bg-blue-500/20 border-blue-500/50 shadow-lg shadow-blue-500/25"
              : "hover:rotate-12"
              }`}
            aria-label="Previous project"
          >
            <ChevronLeft
              className={`w-5 h-5 transition-transform duration-300 ${isTransitioning && slideDirection === "right" ? "scale-125 -translate-x-1" : "hover:-translate-x-0.5"
                }`}
            />
          </button>

          <button
            onClick={onNext}
            disabled={isTransitioning}
            className={`inline-flex items-center justify-center w-12 h-12 bg-slate-800/50 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 text-white transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl backdrop-blur-sm ${isTransitioning && slideDirection === "left"
              ? "scale-125 rotate-180 bg-blue-500/20 border-blue-500/50 shadow-lg shadow-blue-500/25"
              : "hover:-rotate-12"
              }`}
            aria-label="Next project"
          >
            <ChevronRight
              className={`w-5 h-5 transition-transform duration-300 ${isTransitioning && slideDirection === "left" ? "scale-125 translate-x-1" : "hover:translate-x-0.5"
                }`}
            />
          </button>
        </div>

        <div className="flex gap-2.5">
          {[...Array(totalProjects)].map((_, index) => (
            <button
              key={index}
              onClick={() => onGoTo(index)}
              disabled={isTransitioning}
              className={`h-2.5 rounded-full transition-all duration-500 hover:scale-125 disabled:cursor-not-allowed ${index === currentIndex
                ? `bg-gradient-to-r from-blue-400 to-purple-400 w-10 shadow-lg shadow-blue-400/50 ${isTransitioning ? "animate-pulse scale-150" : ""
                }`
                : `bg-slate-600 hover:bg-slate-500 w-2.5 ${isTransitioning ? "animate-pulse opacity-50" : "opacity-100"
                }`
                }`}
              aria-label={`Go to project ${index + 1}`}
              aria-current={index === currentIndex ? "true" : "false"}
            />
          ))}
        </div>
      </div>

      <Link
        target="_blank"
        href={viewAllHref}
        className={`inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 group active:scale-95 hover:rotate-1 ${isTransitioning ? "animate-pulse scale-105 shadow-lg shadow-purple-500/25" : ""
          }`}
      >
        <ExternalLink
          className={`w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110 ${isTransitioning ? "animate-spin" : ""
            }`}
        />
        View All Projects
      </Link>
    </div>
  )
}
