import { onBeforeUnmount, onMounted } from 'vue'

const EARTH_CENTER = { x: 1060, y: 300 }
const EARTH_RADIUS = 254
const EARTH_GAP = 20
const MOBILE_BREAKPOINT = 768
const MOBILE_EARTH_VISIBLE = 130

/**
 * Moves the shared Earth below the contact form while keeping the satellite
 * where it was. On mobile it prioritizes keeping the Earth visible above the
 * footer. Used by the short contact pages (/sugerencias, /contacto and
 * /contacta-con-soporte).
 */
export const useLoweredContactEarth = () => {
  let stopPlacement: (() => void) | undefined

  onMounted(() => {
    const scene = document.querySelector<SVGSVGElement>('.space-background .space-scene')
    const earth = document.querySelector<SVGGElement>('.space-background .space-earth-shift')
    const satellite = document.querySelector<SVGGElement>('.space-background .space-satellite')
    const form = document.querySelector<HTMLFormElement>('.contact-form form')
    const footer = document.querySelector<HTMLElement>('.footer-content')

    if (!scene || !earth || !satellite || !form || !footer) return

    let frame = 0

    const reset = () => {
      earth.style.removeProperty('transform')
      satellite.style.removeProperty('transform')
      satellite.style.removeProperty('transform-origin')
    }

    const update = () => {
      frame = 0

      const svgRect = scene.getBoundingClientRect()
      const formRect = form.getBoundingClientRect()
      const footerTop = footer.getBoundingClientRect().top

      if (!svgRect.width || !formRect.width) {
        reset()
        return
      }

      const sceneScale = Math.max(svgRect.width / 1600, svgRect.height / 900)
      const radius = EARTH_RADIUS * sceneScale
      const targetX = svgRect.right - radius
      const belowFormY = formRect.bottom + EARTH_GAP + radius
      const targetY = window.innerWidth <= MOBILE_BREAKPOINT
        ? Math.min(belowFormY, footerTop - MOBILE_EARTH_VISIBLE + radius)
        : belowFormY
      const x0 = (1600 - svgRect.width / sceneScale) / 2
      const y0 = (900 - svgRect.height / sceneScale) / 2
      const sceneX = (targetX - svgRect.left) / sceneScale + x0
      const sceneY = (targetY - svgRect.top) / sceneScale + y0
      const tx = sceneX - EARTH_CENTER.x
      const ty = sceneY - EARTH_CENTER.y

      earth.style.transform = `translate(${tx}px, ${ty}px)`

      // The satellite lives inside the Earth group. Counter the Earth's
      // translation so it keeps its original screen position and size.
      satellite.style.transformOrigin = '0 0'
      satellite.style.transform = `translate(${1290 - tx}px, ${508 - ty}px) rotate(-18deg)`
    }

    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(schedule)
      : undefined

    observer?.observe(form)
    observer?.observe(scene)
    observer?.observe(document.body)
    window.addEventListener('resize', schedule, { passive: true })
    window.addEventListener('load', schedule)
    schedule()

    stopPlacement = () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('load', schedule)
      observer?.disconnect()
      reset()
    }
  })

  onBeforeUnmount(() => {
    stopPlacement?.()
    stopPlacement = undefined
  })
}
