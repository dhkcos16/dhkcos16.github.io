import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { ArrowRight, Download } from '../icons'
import { container } from './ui'

const stats = [
  { value: '600', unit: '화면', desc: 'KRX 차세대 상장공시시스템, 3MM 동안 전환 화면 제작 기여' },
  { value: '10', unit: '화면/일', desc: 'SI 프로젝트 일 평균 제작, 난이도 하·중·상 40:30:30' },
  { value: '20', unit: '화면/PoC', desc: '금융·기업 PoC 평균 제작 (부산은행·우리은행·iM뱅크·KT)' },
  { value: '2', unit: '개 출시', desc: 'React 토스 미니앱, 1인 기획·디자인·개발' },
]

/** 첫 화면은 애니메이션 없이 바로 보여 준다. */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="py-20 lg:py-32">
      <div className={container}>
        <p className="text-base font-semibold text-accent">5년차 웹퍼블리셔 · UI 개발자</p>
        <h1 id="hero-title" className="mt-4 max-w-4xl text-4xl font-bold leading-tight lg:text-5xl">
          단단한 마크업 위에 매끄러운 사용자 경험을 그립니다.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-secondary">
          웹표준과 접근성을 기본으로, 디자인 의도를 픽셀 단위로 구현하고 유지보수하기 좋은 컴포넌트를 작성하는 5년차 웹퍼블리셔
          김동휘입니다.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#projects" label="프로젝트 보기" variant="primary" size="lg" endContent={<Icon icon={ArrowRight} />} />
          <Button href="resume.pdf" label="이력서 다운로드" size="lg" endContent={<Icon icon={Download} />} />
        </div>
        <ul aria-label="주요 성과" className="mt-16 grid grid-cols-2 gap-x-4 border-t border-border lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.unit} className="border-b border-border py-6 lg:border-b-0 lg:pr-6">
                <p className="text-4xl font-bold leading-none text-accent">
                  {s.value}
                  <span className="ml-1 text-lg font-semibold">{s.unit}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-secondary">{s.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
