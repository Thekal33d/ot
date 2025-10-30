import { useEffect, useRef } from 'react'

// Smoother motion with basic easing and magnetic hover scaling
export default function useCursor() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let targetX = x
    let targetY = y
    let raf = 0
    let activeTimer: number | undefined

    const move = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      // trigger active lightning burst
      el.classList.add('ot-cursor--active')
      if (activeTimer) window.clearTimeout(activeTimer)
      activeTimer = window.setTimeout(() => {
        el.classList.remove('ot-cursor--active')
      }, 140)
    }

    const animate = () => {
      x += (targetX - x) * 0.18
      y += (targetY - y) * 0.18
      el.style.left = x + 'px'
      el.style.top = y + 'px'
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    const enter = () => el.classList.add('ot-cursor--link')
    const leave = () => el.classList.remove('ot-cursor--link')

    window.addEventListener('mousemove', move)
    const interactive = () => document.querySelectorAll('a, button, [role="button"], .magnetic')
    const bind = () => interactive().forEach((n) => { n.addEventListener('mouseenter', enter); n.addEventListener('mouseleave', leave) })
    const unbind = () => interactive().forEach((n) => { n.removeEventListener('mouseenter', enter); n.removeEventListener('mouseleave', leave) })
    bind()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      unbind()
    }
  }, [])

  return ref
}


