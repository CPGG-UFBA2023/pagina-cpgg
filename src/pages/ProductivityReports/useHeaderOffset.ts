import { useLayoutEffect, useState } from 'react'

/** Space to leave above the page content so it never sits under the fixed site header, at any screen size. */
export function useHeaderOffset(gap = 28) {
  const [offset, setOffset] = useState(200 + gap)

  useLayoutEffect(() => {
    const header = document.querySelector('header')
    if (!header) return
    const measure = () => {
      setOffset(Math.ceil(header.getBoundingClientRect().bottom) + gap)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return offset
}
