import type { Directive, DirectiveBinding } from 'vue'

type RevealValue = number | { delay?: number; x?: number; y?: number }

interface RevealState {
  observer: IntersectionObserver
}

const states = new WeakMap<HTMLElement, RevealState>()

function normalize(value: RevealValue | undefined) {
  if (typeof value === 'number') return { delay: value, x: 0, y: 22 }
  return {
    delay: value?.delay ?? 0,
    x: value?.x ?? 0,
    y: value?.y ?? 22,
  }
}

function shouldSkipAnimation() {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function mount(el: HTMLElement, binding: DirectiveBinding<RevealValue>) {
  const { delay, x, y } = normalize(binding.value)

  el.style.setProperty('--reveal-delay', `${delay}ms`)
  el.style.setProperty('--reveal-x', `${x}px`)
  el.style.setProperty('--reveal-y', `${y}px`)

  if (shouldSkipAnimation() || typeof IntersectionObserver === 'undefined') {
    el.classList.add('reveal-visible')
    return
  }

  el.classList.add('reveal')

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue

        const target = entry.target as HTMLElement
        const cleanup = (event: TransitionEvent) => {
          if (event.propertyName !== 'opacity') return
          target.removeEventListener('transitionend', cleanup)
          target.classList.remove('reveal', 'reveal-visible')
        }

        target.addEventListener('transitionend', cleanup)
        target.classList.add('reveal-visible')
        observer.unobserve(target)
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  )

  observer.observe(el)
  states.set(el, { observer })
}

export const reveal: Directive<HTMLElement, RevealValue> = {
  mounted: mount,
  unmounted(el) {
    states.get(el)?.observer.disconnect()
    states.delete(el)
  },
}
