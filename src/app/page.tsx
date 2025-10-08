// import CaseStudies from "@/components/cases-studies";

// export default function Home() {
//   return (
//     <CaseStudies />
//   );
// }


"use client"

import { AnimatedBackground } from "@/components/animated-background"
import { CarouselControls } from "@/components/carousel-controls"
import { FeaturedProjectCard } from "@/components/featured-project-card"
import { SectionHeader } from "@/components/section-header"
import { SideProjectCard } from "@/components/side-project-card"
import { useCarouselAnimation } from "@/hooks/use-carousel-animation"
import { useEffect, useState } from "react"

const projects = [
  {
    id: 1,
    title: "Tiger New Energy",
    subtitle: "Clean Design & Responsive Applications",
    category: "Web Design",
    image: "/imgs/gig-img-5.png",
    tags: ["Next.js", "Responsive", "JavaScript", "Tailwind CSS"],
    year: "2024",
    href: "https://tigernewenergy.com/",
  },
  {
    id: 2,
    title: "Fashion Store",
    subtitle: "E-commerce Platform",
    category: "E-commerce",
    image: "/imgs/gig-img-4.png",
    tags: ["React", "Commerce", "Mobile"],
    year: "2024",
    href: "https://addition-afsar.vercel.app/",
  },
  {
    id: 3,
    title: "Saaj Angon",
    subtitle: "Premium Fashion Platform",
    category: "Platform",
    image: "/imgs/gig-img-2.png",
    tags: ["Next.js", "Database", "Analytics"],
    year: "2023",
    href: "https://saaj-angon.vercel.app/",
  },
  {
    id: 4,
    title: "Nike Clone React",
    subtitle: "This website offers Nike services.",
    category: "Personal Project",
    image: "/imgs/gig-img-1.png",
    tags: ["React.js", "MUI", "Analytics"],
    year: "2023",
    href: "https://nike-clone-react-delta.vercel.app/",
  },
  {
    id: 5,
    title: "Anowara Power Tech",
    subtitle: "Built for the Road Reliable power for every ride",
    category: "Client Project",
    image: "/imgs/gig-img-3.png",
    tags: ["Next.js", "Next.js Api", "Analytics", "Tailwind CSS", "Typescript"],
    year: "2023",
    href: "https://www.anowarapowertech.com/",
  },
]

export default function CaseStudies() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  const carousel = useCarouselAnimation({
    totalItems: projects.length,
    transitionDuration: 800,
  })

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const currentProject = projects[carousel.currentIndex]

  const getSideProjects = () => {
    const sideProjects = []
    for (let i = 1; i <= 2; i++) {
      const nextIndex = (carousel.currentIndex + i) % projects.length
      sideProjects.push(projects[nextIndex])
    }
    return sideProjects
  }

  const sideProjects = getSideProjects()

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <section className="relative overflow-hidden">
        <AnimatedBackground isTransitioning={carousel.isTransitioning} slideDirection={carousel.slideDirection} />

        <div className="relative py-10">
          <div className="container mx-auto">
            <SectionHeader
              badge="Featured Work"
              title="Case Studies"
              description="Exploring innovative solutions through thoughtful design and cutting-edge technology"
            />

            <div
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
              style={{ transitionDelay: "200ms" }}
            >
              {/* Featured Project */}
              <div className="lg:col-span-8">
                <FeaturedProjectCard
                  project={currentProject}
                  animationPhase={carousel.animationPhase}
                  slideDirection={carousel.slideDirection}
                  isHovered={hoveredProject === currentProject.id}
                  onHover={setHoveredProject}
                />
              </div>

              {/* Side Projects */}
              <div className="lg:col-span-4 space-y-6">
                {sideProjects.map((project, index) => (
                  <SideProjectCard
                    key={`${project.id}-${carousel.currentIndex}`}
                    project={project}
                    index={index}
                    isVisible={isVisible}
                    isTransitioning={carousel.isTransitioning}
                    slideDirection={carousel.slideDirection}
                    isHovered={hoveredProject === project.id}
                    onHover={setHoveredProject}
                  />
                ))}
              </div>
            </div>

            <CarouselControls
              currentIndex={carousel.currentIndex}
              totalProjects={projects.length}
              isTransitioning={carousel.isTransitioning}
              slideDirection={carousel.slideDirection}
              onPrevious={carousel.previous}
              onNext={carousel.next}
              onGoTo={carousel.goTo}
              viewAllHref="https://docs.google.com/document/d/1rADskxGCWAM4tTQmoOosOWTk81lhxdfM/edit?usp=sharing&ouid=116522643235246232376&rtpof=true&sd=true"
            />
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  )
}
