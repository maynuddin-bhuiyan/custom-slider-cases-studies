"use client"
import { useMagneticEffect } from "@/hooks/use-magnetic-effect"


interface Project {
  id: number
  title: string
  subtitle: string
  category: string
  image: string
}

interface SideProjectCardProps {
  project: Project
  index: number
  isVisible: boolean
  isTransitioning: boolean
  slideDirection: "left" | "right" | null
  isHovered: boolean
  onHover: (id: number | null) => void
}

export function SideProjectCard({
  project,
  index,
  isVisible,
  isTransitioning,
  slideDirection,
  isHovered,
  onHover,
}: SideProjectCardProps) {
  const magnetic = useMagneticEffect(0.2)

  const getTransitionClasses = () => {
    if (isTransitioning) {
      return slideDirection === "left"
        ? "translate-x-6 rotate-2 scale-95 opacity-60 blur-[2px]"
        : "-translate-x-6 -rotate-2 scale-95 opacity-60 blur-[2px]"
    }
    return "translate-x-0 rotate-0 scale-100 opacity-100 blur-0"
  }

  return (
    <div
      className={`group relative overflow-hidden bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-slate-700/30 backdrop-blur-sm h-[235px] cursor-pointer transition-all duration-700 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-500/30 rounded-xl ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        } ${getTransitionClasses()}`}
      style={{ transitionDelay: `${400 + index * 150}ms` }}
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      onMouseMove={magnetic.handleMouseMove}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent z-10 backdrop-blur-[1px]" />

      <img
        src={project.image || "/placeholder.svg"}
        alt={project.title}
        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1 ${isTransitioning
          ? `scale-110 ${slideDirection === "left" ? "-translate-x-4" : "translate-x-4"} blur-sm`
          : "scale-100 translate-x-0 blur-0"
          }`}
      />

      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transform transition-all duration-300 group-hover:-translate-y-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-purple-300 text-xs hover:bg-purple-500/30 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-purple-300 transition-all duration-300 transform group-hover:translate-x-1">
          {project.title}
        </h4>

        <p className="text-gray-400 text-sm transform transition-all duration-300 group-hover:translate-x-1 leading-relaxed">
          {project.subtitle}
        </p>
      </div>

      <div
        className={`absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 transition-all duration-700 z-[5] ${isHovered ? "opacity-100 scale-105" : "scale-100"
          }`}
      />
    </div>
  )
}
