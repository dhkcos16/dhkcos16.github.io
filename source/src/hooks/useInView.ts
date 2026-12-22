import { useLayoutEffect, useRef, useState } from 'react'

/**
 * 요소가 뷰포트에 처음 들어오면 inView가 true가 된다.
 * 첫 렌더에 이미 화면 안에 있는 요소는 animate=false로 바로 보여 준다 (첫 화면 애니메이션 없음).
 */
export function useInView<T extends HTMLElement>(options: IntersectionObserverInit = { threshold: 0.15 }) {
  const ref = useRef<T>(null)
  const [state, setState] = useState({ inView: false, animate: true })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight) {
      setState({ inView: true, animate: false })
      return
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState({ inView: true, animate: true })
        io.disconnect()
      }
    }, options)
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { ref, ...state }
}
