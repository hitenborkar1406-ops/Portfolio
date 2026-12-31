// One animation loop per visible scene.
export function animateInView(root: HTMLElement, resize: () => void, draw: FrameRequestCallback) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false
  let dirty = true
  let request = 0
  let last = -Infinity
  let elapsed = 0

  function frame(now: number) {
    request = 0
    if (dirty || now - last >= 1000 / 30 - 1) {
      if (dirty) resize()
      elapsed += Math.min(now - last, 50) * (preference.matches ? .2 : 1)
      draw(elapsed)
      last = now
      dirty = false
    }
    schedule()
  }

  function schedule() {
    if (!visible || document.hidden) {
      cancelAnimationFrame(request)
      request = 0
    } else if (!request) {
      request = requestAnimationFrame(frame)
    }
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    schedule()
  })
  const sizes = new ResizeObserver(() => {
    dirty = true
    schedule()
  })
  intersection.observe(root)
  sizes.observe(root)
  document.addEventListener('visibilitychange', schedule)

  return () => {
    intersection.disconnect()
    sizes.disconnect()
    cancelAnimationFrame(request)
    document.removeEventListener('visibilitychange', schedule)
  }
}
