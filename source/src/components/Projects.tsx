import { lazy, Suspense, useRef, useState } from 'react'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { ToggleButton, ToggleButtonGroup } from '@astryxdesign/core/ToggleButton'
import { categories, projects, type CategoryFilter, type Project } from '../data/projects'
import { GithubIcon } from '../icons'
import Reveal from './Reveal'
import { container, h2, h3 } from './ui'

/** 모달(Astryx Dialog)은 처음 열 때 불러와 첫 로딩을 가볍게 한다. */
const ProjectModal = lazy(() => import('./ProjectModal'))

function Thumb({ p }: { p: Project }) {
  const t = p.thumbnail
  return (
    <div className={`relative aspect-card overflow-hidden ${t.tone}`}>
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
              className={`w-1/4 rounded-t-lg object-cover object-top shadow-md ${i === 1 ? 'mb-4' : ''}`}
              style={{ aspectRatio: '9 / 17' }}
            />
          ))}
        </div>
      ) : t.type === 'cover' ? (
        <img src={t.src} alt={t.alt} width={960} height={600} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full flex-col justify-center px-8" aria-hidden="true">
          <p className="text-sm font-medium text-secondary">{t.caption}</p>
          <p className="mt-2 text-3xl font-bold leading-tight">{t.label}</p>
        </div>
      )}
      <span className="absolute right-4 top-4">
        <Badge label={p.category} />
      </span>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<CategoryFilter>('전체')
  const [active, setActive] = useState<Project | null>(null)
  const [modalLoaded, setModalLoaded] = useState(false)
  const trigger = useRef<HTMLElement | null>(null)
  const list = filter === '전체' ? projects : projects.filter((p) => p.category === filter)

  const open = (p: Project, el: HTMLElement) => {
    trigger.current = el
    setModalLoaded(true)
    setActive(p)
  }
  const close = () => {
    setActive(null)
    requestAnimationFrame(() => trigger.current?.focus())
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 lg:py-30">
      <div className={container}>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="projects-title" className={h2}>Projects</h2>
            <p className="mt-3 text-secondary">직접 출시한 앱 2개, 이커머스 퍼블리싱 데모 2개, 천재교과서 실무 프로젝트입니다.</p>
          </div>
          <ToggleButtonGroup
            label="프로젝트 분류 필터"
            value={filter}
            onChange={(v) => typeof v === 'string' && setFilter(v as CategoryFilter)}
          >
            {categories.map((c) => (
              <ToggleButton key={c} value={c} label={c} />
            ))}
          </ToggleButtonGroup>
        </Reveal>
        <p className="sr-only" aria-live="polite">{`${filter} 프로젝트 ${list.length}개`}</p>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal as="article" key={p.id} delay={i * 60} className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
              <Thumb p={p} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className={h3}>{p.title}</h3>
                <p className="mt-2 leading-relaxed text-secondary">{p.summary}</p>
                <p className="mt-4 text-sm font-medium text-secondary">
                  {p.contribution} · {p.period}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="사용 기술">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-sm bg-muted px-2 py-1 text-sm font-medium text-secondary">{s}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2 pt-1">
                  {p.inProgress ? (
                    <Badge label="제작 중" />
                  ) : (
                    <>
                      {p.links.demo && (
                        <Button
                          href={p.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          label="Live Demo (새 창)"
                          variant="primary"
                          size="sm"
                          endContent={<Icon icon="externalLink" />}
                        >
                          Live Demo
                        </Button>
                      )}
                      {p.links.github && (
                        <Button
                          href={p.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          label="GitHub (새 창)"
                          size="sm"
                          icon={<Icon icon={GithubIcon} />}
                        >
                          GitHub
                        </Button>
                      )}
                    </>
                  )}
                  <Button
                    label={`상세 보기: ${p.title}`}
                    variant="ghost"
                    size="sm"
                    aria-haspopup="dialog"
                    onClick={(e) => open(p, e.currentTarget as HTMLElement)}
                  >
                    상세 보기
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      {modalLoaded && (
        <Suspense fallback={null}>
          <ProjectModal project={active} onClose={close} />
        </Suspense>
      )}
    </section>
  )
}
