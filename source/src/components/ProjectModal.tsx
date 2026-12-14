import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Lighthouse, Project } from '../data/projects'
import { focusRing } from './ui'

const lhLabels: [keyof Lighthouse, string][] = [
  ['performance', 'Performance'],
  ['accessibility', 'Accessibility'],
  ['bestPractices', 'Best Practices'],
  ['seo', 'SEO'],
]

type Props = { project: Project; onClose: () => void }

export default function ProjectModal({ project, onClose }: Props) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialog.current) return
      const items = dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const h = 'mt-8 text-[15px] font-semibold text-blue-600 dark:text-blue-500'

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative max-h-[90vh] w-full max-w-[760px] overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl sm:p-10 dark:bg-slate-900"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className={`absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 ${focusRing}`}
        >
          <X size={22} aria-hidden="true" />
        </button>
        <p className="text-[13px] font-medium text-gray-600 dark:text-slate-400">{project.category} · {project.period}</p>
        <h2 id="modal-title" className="mt-2 pr-12 text-[24px] font-bold leading-[1.3] lg:text-[30px]">{project.title}</h2>

        <h3 className={h}>프로젝트 개요</h3>
        <p className="mt-3 leading-relaxed">{project.overview}</p>

        <h3 className={h}>핵심 퍼블리싱 포인트</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-blue-600">
          {project.points.map((pt) => <li key={pt}>{pt}</li>)}
        </ul>

        <h3 className={h}>트러블슈팅</h3>
        {project.troubleshooting ? (
          <dl className="mt-3 space-y-3 rounded-xl bg-gray-50 p-5 dark:bg-slate-950">
            <div><dt className="text-[13px] font-semibold">문제</dt><dd className="mt-1 leading-relaxed">{project.troubleshooting.problem}</dd></div>
            <div><dt className="text-[13px] font-semibold">해결</dt><dd className="mt-1 leading-relaxed">{project.troubleshooting.solution}</dd></div>
          </dl>
        ) : (
          <p className="mt-3 rounded-xl border border-dashed border-gray-300 p-5 text-[15px] text-gray-600 dark:border-slate-700 dark:text-slate-400">작성 예정</p>
        )}

        <h3 className={h}>Lighthouse</h3>
        {project.lighthouse ? (
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {lhLabels.map(([k, label]) => (
              <li key={k} className="flex flex-col items-center rounded-xl bg-gray-50 p-4 dark:bg-slate-950">
                <span className="flex size-14 items-center justify-center rounded-full border-4 border-emerald-500 text-[18px] font-bold">
                  {project.lighthouse![k]}
                </span>
                <span className="mt-2 text-[13px] font-medium">{label}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-[15px] text-gray-600 dark:text-slate-400">
            {project.lighthouseNote ?? (project.inProgress ? '제작 완료 후 측정값을 공개합니다.' : '토스 앱 안에서 실행되는 미니앱이라 Lighthouse 측정 대상이 아닙니다.')}
          </p>
        )}
      </div>
    </div>
  )
}
