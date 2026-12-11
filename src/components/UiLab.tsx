import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import Reveal from './Reveal'
import { container, focusRing, h2, h3 } from './ui'

const card = 'flex flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950'
const desc = 'mt-2 text-[15px] leading-relaxed text-gray-600 dark:text-slate-400'

function Accordion() {
  const base = useId()
  const items = [
    { q: '왜 시맨틱 마크업인가요?', a: '스크린 리더와 검색엔진이 구조를 이해하고, 스타일이 바뀌어도 마크업은 그대로 둘 수 있기 때문입니다.' },
    { q: '반응형은 어떻게 설계하나요?', a: '모바일부터 설계하고 768px, 1024px에서 레이아웃을 넓힙니다.' },
    { q: '컴포넌트는 언제 나누나요?', a: '같은 UI가 두 번 이상 나오면 props로 차이를 받는 컴포넌트로 묶습니다.' },
  ]
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="mt-5 divide-y divide-gray-200 rounded-xl border border-gray-200 dark:divide-slate-800 dark:border-slate-800">
      {items.map((it, i) => {
        const expanded = open === i
        return (
          <div key={it.q}>
            <h4>
              <button
                type="button"
                id={`${base}-h${i}`}
                aria-expanded={expanded}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className={`flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-[15px] font-medium ${focusRing}`}
              >
                {it.q}
                <ChevronDown size={18} aria-hidden="true" className={`shrink-0 transition-transform motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`} />
              </button>
            </h4>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-h${i}`} hidden={!expanded} className="px-4 pb-4 text-[14px] leading-relaxed text-gray-600 dark:text-slate-400">
              {it.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Tabs() {
  const base = useId()
  const tabs = [
    { label: '시맨틱', body: '의미에 맞는 태그를 먼저 고르고, 스타일은 그다음에 입힙니다.' },
    { label: '반응형', body: '360px부터 1440px까지 한 마크업으로 대응합니다.' },
    { label: '재사용', body: '공통 컴포넌트로 묶어 다음 페이지를 더 빨리 만듭니다.' },
  ]
  const [sel, setSel] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = tabs.length - 1
    let next: number | null = null
    if (e.key === 'ArrowRight') next = sel === last ? 0 : sel + 1
    if (e.key === 'ArrowLeft') next = sel === 0 ? last : sel - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    setSel(next)
    refs.current[next]?.focus()
  }
  return (
    <div className="mt-5">
      <div role="tablist" aria-label="마크업 원칙" className="flex gap-1 rounded-full bg-gray-100 p-1 dark:bg-slate-800">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => { refs.current[i] = el }}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-selected={sel === i}
            aria-controls={`${base}-tp${i}`}
            tabIndex={sel === i ? 0 : -1}
            onClick={() => setSel(i)}
            onKeyDown={onKey}
            className={`min-h-10 flex-1 rounded-full text-[14px] font-medium ${focusRing} ${
              sel === i ? 'bg-white text-gray-900 shadow-sm dark:bg-slate-950 dark:text-slate-50' : 'text-gray-600 dark:text-slate-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.label} role="tabpanel" id={`${base}-tp${i}`} aria-labelledby={`${base}-t${i}`} tabIndex={0} hidden={sel !== i} className={`mt-4 rounded-xl bg-gray-50 p-4 text-[14px] leading-relaxed dark:bg-slate-900 ${focusRing}`}>
          {t.body}
        </div>
      ))}
    </div>
  )
}

function ScrollProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    let raf = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0)
      raf = 0
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-[3px]" aria-hidden="true">
        <div className="h-full bg-blue-600 dark:bg-blue-500" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-5" role="progressbar" aria-label="페이지 스크롤 진행률" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
        <div className="h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-slate-800">
          <div className="h-full rounded-full bg-blue-600 dark:bg-blue-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <p className="mt-3 text-[15px]"><strong className="text-[22px] font-bold">{pct}%</strong> 읽음</p>
    </>
  )
}

export default function UiLab() {
  return (
    <section id="ui-lab" aria-labelledby="lab-title" className="border-y border-gray-200 bg-gray-50 py-20 lg:py-[120px] dark:border-slate-800 dark:bg-slate-900">
      <div className={container}>
        <Reveal>
          <h2 id="lab-title" className={h2}>UI Lab</h2>
          <p className="mt-3 text-gray-600 dark:text-slate-400">이 페이지 안에서 실제로 동작하는 컴포넌트입니다. 키보드로도 조작해 보세요.</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal as="article" className={card}>
            <h3 className={h3}>WAI-ARIA 아코디언</h3>
            <p className={desc}>aria-expanded와 aria-controls로 열림 상태를 알려 줍니다.</p>
            <Accordion />
          </Reveal>
          <Reveal as="article" className={card} delay={80}>
            <h3 className={h3}>키보드 탭 인터페이스</h3>
            <p className={desc}>좌우 방향키, Home, End로 탭을 이동합니다.</p>
            <Tabs />
          </Reveal>
          <Reveal as="article" className={card} delay={160}>
            <h3 className={h3}>스크롤 프로그레스</h3>
            <p className={desc}>화면 맨 위의 바와 함께 스크롤 위치를 보여 줍니다. requestAnimationFrame으로 갱신합니다.</p>
            <ScrollProgress />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
