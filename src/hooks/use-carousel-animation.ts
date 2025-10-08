"use client"
import { useCallback, useState } from "react"

export type AnimationPhase = "idle" | "exit" | "enter"
export type SlideDirection = "left" | "right" | null

interface UseCarouselAnimationProps {
  totalItems: number
  transitionDuration?: number
}

export function useCarouselAnimation({ totalItems, transitionDuration = 800 }: UseCarouselAnimationProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [slideDirection, setSlideDirection] = useState<SlideDirection>(null)
  const [animationPhase, setAnimationPhase] = useState<AnimationPhase>("idle")

  const transition = useCallback(
    (newIndex: number, direction: "left" | "right") => {
      if (isTransitioning) return

      setSlideDirection(direction)
      setAnimationPhase("exit")
      setIsTransitioning(true)

      setTimeout(() => {
        setCurrentIndex(newIndex)
        setAnimationPhase("enter")
      }, transitionDuration / 2)

      setTimeout(() => {
        setAnimationPhase("idle")
        setIsTransitioning(false)
        setSlideDirection(null)
      }, transitionDuration)
    },
    [isTransitioning, transitionDuration],
  )

  const next = useCallback(() => {
    const newIndex = (currentIndex + 1) % totalItems
    transition(newIndex, "left")
  }, [currentIndex, totalItems, transition])

  const previous = useCallback(() => {
    const newIndex = (currentIndex - 1 + totalItems) % totalItems
    transition(newIndex, "right")
  }, [currentIndex, totalItems, transition])

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning || index === currentIndex) return
      const direction = index > currentIndex ? "left" : "right"
      transition(index, direction)
    },
    [currentIndex, isTransitioning, transition],
  )

  return {
    currentIndex,
    isTransitioning,
    slideDirection,
    animationPhase,
    next,
    previous,
    goTo,
  }
}
