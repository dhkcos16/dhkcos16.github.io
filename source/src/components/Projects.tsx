import { useRef, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { categories, projects, type CategoryFilter, type Project } from '../data/projects'
import GithubIcon from './GithubIcon'
import ProjectModal from './ProjectModal'
import Reveal from './Reveal'
import { btnOutline, btnPrimary, btnSm, container, focusRing, h2, h3 } from './ui'

function Thumb({ p }: { p: Project }) {
  const t = p.thumbnail
  return (
    <div className={`relative aspect-[16/10] overflow-hidden ${t.tone}`}>
      {t.type === 'images' ? (
        <div className="flex h-full items-end justify-center gap-3 px-6 pt-6">
          {t.images.map((img, i) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={480}
              height={948}
              loading="lazy"
              className={`w-[28%] rounded-t-xl object-cover object-top shadow-lg ${i === 1 ? 'mb-4' : ''}`}
              style={{ aspectRatio: '9 / 17' }}
            />
          ))}
        </div>
      ) : (
        <div className="flex h-full flex-col justify-center px-8" aria-hidden="true">
          <p className="text-[13px] font-medium tracking-[0.08em] text-gray-600 dark:text-slate-400">{t.caption}</p>
          <p className="mt-2 text-[30px] font-bold leading-tight">{t.label}</p>
        </div>
      )}
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[13px] font-medium text-gray-900 shadow-sm dark:bg-slate-950/90 dark:text-slate-50">
        {p.category}
      </span>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<CategoryFilter>('전체')
  const [active, setActive] = useState<Project | null>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const list = filter === '전체' ? projects : projects.filter((p) => p.category === filter)

  const open = (p: Project, btn: HTMLButtonElement) => {
    trigger.current = btn
    setActive(p)
  }
  const close = () => {
    setActive(null)
    requestAnimationFrame(() => trigger.current?.focus())
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 lg:py-[120px]">
      <div className={container}>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="projects-title" className={h2}>Projects</h2>
            <p className="mt-3 text-gray-600 dark:text-slate-400">직접 출시한 앱 2개, 이커머스 퍼블리싱 데모 2개, 천재교과서 실무 프로젝트입니다.</p>
          </div>
          <div role="group" aria-label="프로젝트 분류 필터" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`min-h-11 rounded-full border px-5 text-[14px] font-medium transition-colors motion-reduce:transition-none ${focusRing} ${
                  filter === c
                    ? 'border-gray-900 bg-gray-900 text-white dark:border-slate-50 dark:bg-slate-50 dark:text-slate-950'
                    : 'border-gray-200 text-gray-700 hover:border-gray-400 dark:border-slate-800 dark:text-slate-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>
        <p className="sr-only" aria-live="polite">{`${filter} 프로젝트 ${list.length}개`}</p>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal as="article" key={p.id} delay={i * 80} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-slate-800 dark:bg-slate-950">
              <Thumb p={p} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className={h3}>{p.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600 dark:text-slate-400">{p.summary}</p>
                <p className="mt-4 text-[13px] font-medium text-gray-600 dark:text-slate-400">
                  {p.contribution} · {p.period}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="사용 기술">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-md bg-gray-100 px-2 py-1 text-[13px] font-medium text-gray-700 dark:bg-slate-800 dark:text-slate-300">{s}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2 pt-1">
                  {p.inProgress ? (
                    <span className="inline-flex min-h-10 items-center rounded-full bg-gray-100 px-4 text-[14px] font-medium text-gray-600 dark:bg-slate-800 dark:text-slate-400">
                      제작 중
                    </span>
                  ) : (
                    <>
                      {p.links.demo && (
                        <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} ${btnSm}`}>
                          Live Demo <ExternalLink size={16} aria-hidden="true" />
                          <span className="sr-only">(새 창)</span>
                        </a>
                      )}
                      {p.links.github && (
                        <a href={p.links.github} target="_blank" rel="noopener noreferrer" className={`${btnOutline} ${btnSm}`}>
                          <GithubIcon size={16} /> GitHub
                          <span className="sr-only">(새 창)</span>
                        </a>
                      )}
                    </>
                  )}
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(e) => open(p, e.currentTarget)}
                    className={`${btnOutline} ${btnSm} border-transparent`}
                  >
                    상세 보기<span className="sr-only">: {p.title}</span>
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      {active && <ProjectModal project={active} onClose={close} />}
    </section>
  )
}
