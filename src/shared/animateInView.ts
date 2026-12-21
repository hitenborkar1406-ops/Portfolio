// One animation loop per visible scene. Still scenes also redraw on resize.
export function animateInView(root: HTMLElement, resize: () => void, draw: FrameRequestCallback) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  const toggle = root.closest('[data-scene]')?.querySelector<HTMLButtonElement>('[data-motion-toggle]')
  let paused = preference.matches
  let visible = false
  let dirty = true
  let request = 0
  let last = -Infinity

  function frame(now: number) {
    request = 0
    if (dirty || now - last >= 1000 / 30 - 1) {
      if (dirty) resize()
      draw(now)
      last = now
      dirty = false
    }
    schedule()
  }

  function schedule() {
    if (!visible || document.hidden || (paused && !dirty)) {
      cancelAnimationFrame(request)
      request = 0
    } else if (!request) {
      request = requestAnimationFrame(frame)
    }
  }

  function setPaused(value: boolean) {
    paused = value
    if (toggle) {
      toggle.hidden = false
      toggle.dataset.paused = String(paused)
      toggle.title = (paused ? 'Play ' : 'Pause ') + toggle.dataset.motionToggle
      toggle.setAttribute('aria-label', toggle.title)
    }
    schedule()
  }

  const onClick = () => setPaused(!paused)
  const onPreference = () => setPaused(preference.matches)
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
  preference.addEventListener('change', onPreference)
  toggle?.addEventListener('click', onClick)
  onPreference()

  return () => {
    intersection.disconnect()
    sizes.disconnect()
    cancelAnimationFrame(request)
    document.removeEventListener('visibilitychange', schedule)
    preference.removeEventListener('change', onPreference)
    toggle?.removeEventListener('click', onClick)
    if (toggle) toggle.hidden = true
  }
}
