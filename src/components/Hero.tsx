import { ArrowRight, Download } from 'lucide-react'
import Reveal from './Reveal'
import { btnOutline, btnPrimary, container } from './ui'

const stats = [
  { value: '600', unit: '화면', desc: 'KRX 차세대 상장공시시스템, 3MM 동안 전환 화면 제작 기여' },
  { value: '10', unit: '화면/일', desc: 'SI 프로젝트 일 평균 제작, 난이도 하·중·상 40:30:30' },
  { value: '20', unit: '화면/PoC', desc: '금융·기업 PoC 평균 제작 (부산은행·우리은행·iM뱅크·KT)' },
  { value: '2', unit: '개 출시', desc: 'React 토스 미니앱, 1인 기획·디자인·개발' },
]

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="flex min-h-[calc(100vh-72px)] items-center py-16">
      <div className={container}>
        <Reveal>
          <p className="text-[13px] font-semibold tracking-[0.12em] text-blue-600 dark:text-blue-500">WEB PUBLISHER · UI DEVELOPER</p>
        </Reveal>
        <Reveal delay={80}>
          <h1 id="hero-title" className="mt-5 max-w-[860px] text-[32px] font-bold leading-[1.2] tracking-tight lg:text-[56px]">
            단단한 마크업 위에 매끄러운 사용자 경험을 그립니다.
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-[680px] text-[17px] leading-relaxed text-gray-600 dark:text-slate-400">
            웹표준과 접근성을 기본으로, 디자인 의도를 픽셀 단위로 구현하고 유지보수하기 좋은 컴포넌트를 작성하는 5년차 웹퍼블리셔
            김동휘입니다.
          </p>
        </Reveal>
        <Reveal delay={240} className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className={btnPrimary}>
            프로젝트 보기 <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="resume.pdf" download className={btnOutline}>
            이력서 다운로드 <Download size={18} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal delay={320}>
          <ul aria-label="주요 성과" className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <li key={s.unit} className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[36px] font-bold leading-none text-blue-600 dark:text-blue-500">
                  {s.value}
                  <span className="ml-1 text-[17px] font-semibold">{s.unit}</span>
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-gray-600 dark:text-slate-400">{s.desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
