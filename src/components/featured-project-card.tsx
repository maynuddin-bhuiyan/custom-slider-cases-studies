"use client"
import { AnimationPhase, SlideDirection } from "@/hooks/use-carousel-animation"
import { useMagneticEffect } from "@/hooks/use-magnetic-effect"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

interface Project {
  id: number
  title: string
  subtitle: string
  category: string
  image: string
  tags: string[]
  year: string
  href: string
}

interface FeaturedProjectCardProps {
  project: Project
  animationPhase: AnimationPhase
  slideDirection: SlideDirection
  isHovered: boolean
  onHover: (id: number | null) => void
}

export function FeaturedProjectCard({
  project,
  animationPhase,
  slideDirection,
  isHovered,
  onHover,
}: FeaturedProjectCardProps) {
  const magnetic = useMagneticEffect(0.15)

  const getAnimationClasses = () => {
    if (animationPhase === "exit") {
      return `scale-95 opacity-60 ${slideDirection === "left" ? "-translate-x-8 rotate-2" : "translate-x-8 -rotate-2"
        } blur-sm`
    }
    if (animationPhase === "enter") {
      return `scale-105 opacity-80 ${slideDirection === "left" ? "translate-x-4" : "-translate-x-4"}`
    }
    return "scale-100 opacity-100 translate-x-0 rotate-0 blur-0"
  }

  return (
    <div
      className={`group relative overflow-hidden bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-sm h-[400px] lg:h-[500px] cursor-pointer transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/30 rounded-xl ${getAnimationClasses()}`}
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      onMouseMove={magnetic.handleMouseMove}
      style={magnetic.style}
    >
      {/* Glass morphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/40 to-transparent z-10 backdrop-blur-[2px]" />

      {/* Image with 3D effect */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1 ${animationPhase === "exit"
            ? `scale-110 ${slideDirection === "left" ? "-translate-x-12" : "translate-x-12"} blur-md`
            : animationPhase === "enter"
              ? `scale-105 ${slideDirection === "left" ? "translate-x-6" : "-translate-x-6"} blur-sm`
              : "scale-100 translate-x-0 blur-0"
            }`}
        />
      </div>

      {/* Content */}
      <div
        className={`absolute bottom-0 left-0 right-0 p-8 z-20 transform transition-all duration-500 ${animationPhase === "exit"
          ? `opacity-0 ${slideDirection === "left" ? "-translate-x-8" : "translate-x-8"} translate-y-8`
          : animationPhase === "enter"
            ? `opacity-70 ${slideDirection === "left" ? "translate-x-4" : "-translate-x-4"} translate-y-4`
            : "opacity-100 translate-x-0 translate-y-0 group-hover:-translate-y-2"
          }`}
      >
        <div className="flex items-center gap-3 mb-4 transform transition-all duration-300 group-hover:translate-x-2">
          <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-medium hover:bg-blue-500/30 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
            {project.category}
          </span>
          <span className="text-gray-400 text-sm">{project.year}</span>
        </div>

        <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-blue-300 transition-all duration-300 transform group-hover:translate-x-1">
          {project.title}
        </h3>

        <p className="text-gray-300 text-lg mb-4 transform transition-all duration-300 group-hover:translate-x-1 leading-relaxed">
          {project.subtitle}
        </p>

        <div className="flex flex-wrap items-center justify-between transform transition-all duration-300 group-hover:translate-x-1">
          <div className="flex gap-2 flex-wrap">
            {project.tags.map((tag, index) => (
              <span
                key={index}
                className={`px-2 py-1 bg-slate-700/50 backdrop-blur-sm rounded text-gray-300 text-xs hover:bg-slate-600/50 hover:scale-105 transition-all duration-300 ${animationPhase === "enter" ? "animate-bounce" : ""
                  }`}
                style={{
                  transitionDelay: `${index * 50}ms`,
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            target="_blank"
            href={project.href}
            className="inline-flex items-center px-4 py-2 text-white hover:text-blue-300 hover:bg-blue-500/10 transition-all duration-300 group/btn hover:scale-105 rounded-md backdrop-blur-sm"
          >
            View Project
            <ArrowUpRight className="w-4 h-4 ml-1 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 group-hover/btn:rotate-12" />
          </Link>
        </div>
      </div>

      {/* Hover gradient effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 opacity-0 transition-all duration-500 z-[5] ${isHovered ? "opacity-100" : ""
          }`}
      />

      {/* Animated border */}
      <div
        className={`absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 ${isHovered ? "opacity-100" : ""
          }`}
        style={{
          background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)",
          backgroundSize: "200% 200%",
          animation: isHovered ? "gradient-shift 3s ease infinite" : "none",
          padding: "2px",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
    </div>
  )
}
