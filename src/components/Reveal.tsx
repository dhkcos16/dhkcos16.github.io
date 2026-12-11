import type { ElementType, ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

type Props = { as?: ElementType; className?: string; children: ReactNode; delay?: number }

/** 스크롤 시 아래에서 부드럽게 나타나는 래퍼. 모션 줄이기 설정 시 즉시 표시. */
export default function Reveal({ as: Tag = 'div', className = '', children, delay = 0 }: Props) {
  const { ref, inView } = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
