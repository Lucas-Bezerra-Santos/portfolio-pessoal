import { type AnimationPlaybackControls, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'

export function useAnchorNavigation(reducedMotion: boolean, onNavigate?: () => void) {
  const animation = useRef<AnimationPlaybackControls | null>(null)
  const arrivalAnimation = useRef<{
    controls: AnimationPlaybackControls
    element: HTMLElement
    outlineStyle: string
    outlineWidth: string
    outlineColor: string
    outlineOffset: string
  } | null>(null)
  const originalScrollBehavior = useRef<string | null>(null)

  useEffect(
    () => () => {
      animation.current?.stop()
      const arrival = arrivalAnimation.current
      arrival?.controls.stop()
      if (arrival) {
        arrival.element.style.outlineStyle = arrival.outlineStyle
        arrival.element.style.outlineWidth = arrival.outlineWidth
        arrival.element.style.outlineColor = arrival.outlineColor
        arrival.element.style.outlineOffset = arrival.outlineOffset
      }
      const behavior = originalScrollBehavior.current
      if (behavior !== null) document.documentElement.style.scrollBehavior = behavior
    },
    []
  )

  useEffect(() => {
    const handleAnchorNavigation = (event: globalThis.MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      if (!(event.target instanceof Element)) return

      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!link || link.target === '_blank') return

      const target = document.getElementById(link.hash.slice(1))
      if (!target) return

      onNavigate?.()

      event.preventDefault()
      animation.current?.stop()
      animation.current = null
      const previousArrival = arrivalAnimation.current
      if (previousArrival) {
        previousArrival.controls.stop()
        previousArrival.element.style.outlineStyle = previousArrival.outlineStyle
        previousArrival.element.style.outlineWidth = previousArrival.outlineWidth
        previousArrival.element.style.outlineColor = previousArrival.outlineColor
        previousArrival.element.style.outlineOffset = previousArrival.outlineOffset
        arrivalAnimation.current = null
      }

      const root = document.documentElement
      if (originalScrollBehavior.current === null)
        originalScrollBehavior.current = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'

      const scrollOffset = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
      const targetY = Math.max(
        0,
        window.scrollY + target.getBoundingClientRect().top - scrollOffset
      )
      window.history.pushState(null, '', link.hash)

      const restoreScrollBehavior = () => {
        const behavior = originalScrollBehavior.current
        if (behavior !== null) root.style.scrollBehavior = behavior
        originalScrollBehavior.current = null
        animation.current = null
      }

      const highlightArrival = () => {
        restoreScrollBehavior()
        if (reducedMotion) return

        const heading = target.querySelector<HTMLElement>('h1, h2, h3')
        if (!heading) return

        const originalStyles = {
          outlineStyle: heading.style.outlineStyle,
          outlineWidth: heading.style.outlineWidth,
          outlineColor: heading.style.outlineColor,
          outlineOffset: heading.style.outlineOffset,
        }
        const accent = root.dataset.theme === 'light' ? '0, 107, 96' : '103, 229, 206'
        const clearArrival = () => {
          heading.style.outlineStyle = originalStyles.outlineStyle
          heading.style.outlineWidth = originalStyles.outlineWidth
          heading.style.outlineColor = originalStyles.outlineColor
          heading.style.outlineOffset = originalStyles.outlineOffset
          arrivalAnimation.current = null
        }

        heading.style.outlineStyle = 'solid'
        const controls = animate(
          heading,
          {
            outlineColor: [`rgba(${accent}, 0)`, `rgba(${accent}, .96)`, `rgba(${accent}, 0)`],
            outlineWidth: ['0px', '3px', '0px'],
            outlineOffset: ['0px', '5px', '12px'],
          },
          {
            duration: 1.05,
            ease: [0.22, 1, 0.36, 1],
            onComplete: clearArrival,
          }
        )
        arrivalAnimation.current = { controls, element: heading, ...originalStyles }
      }

      if (reducedMotion) {
        window.scrollTo(0, targetY)
        highlightArrival()
        return
      }

      animation.current = animate(window.scrollY, targetY, {
        duration: Math.min(1.25, Math.max(0.65, Math.abs(targetY - window.scrollY) / 3200)),
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (position) => window.scrollTo(0, position),
        onComplete: highlightArrival,
      })
    }

    document.addEventListener('click', handleAnchorNavigation)
    return () => document.removeEventListener('click', handleAnchorNavigation)
  }, [onNavigate, reducedMotion])
}
