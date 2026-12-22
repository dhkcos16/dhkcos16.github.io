import type { ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = { as?: ElementType; className?: string; children: ReactNode; delay?: number }

/**
 * 스크롤로 화면에 들어올 때 짧게(300ms) 나타나는 래퍼.
 * 첫 화면에 보이는 요소와 모션 줄이기 설정에서는 애니메이션 없이 바로 표시.
 */
export default function Reveal({ as: Tag = 'div', className = '', children, delay = 0 }: Props) {
  const { ref, inView, animate } = useInView<HTMLElement>()
  const motion = animate
    ? `transition duration-300 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`
    : ''
  return (
    <Tag ref={ref} style={animate && delay ? { transitionDelay: `${delay}ms` } : undefined} className={`${motion} ${className}`}>
      {children}
    </Tag>
  )
}
