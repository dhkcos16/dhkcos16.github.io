import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog'
import type { Lighthouse, Project } from '../data/projects'

const lhLabels: [keyof Lighthouse, string][] = [
  ['performance', 'Performance'],
  ['accessibility', 'Accessibility'],
  ['bestPractices', 'Best Practices'],
  ['seo', 'SEO'],
]

type Props = { project: Project | null; onClose: () => void }

/** Astryx Dialog: 네이티브 <dialog>로 포커스 가두기, Esc 닫기, 배경 클릭 닫기를 처리한다. */
export default function ProjectModal({ project, onClose }: Props) {
  const h = 'mt-8 text-base font-semibold text-accent'
  return (
    <Dialog isOpen={project !== null} onOpenChange={(o) => !o && onClose()} width={760} maxHeight="90dvh">
      {project && (
        <>
          <DialogHeader title={project.title} subtitle={`${project.category} · ${project.period}`} onOpenChange={(o) => !o && onClose()} />
          <div className="px-4 pb-6">
            <h3 className="text-base font-semibold text-accent">프로젝트 개요</h3>
            <p className="mt-3 leading-relaxed">{project.overview}</p>

            <h3 className={h}>핵심 퍼블리싱 포인트</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
              {project.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>

            <h3 className={h}>트러블슈팅</h3>
            {project.troubleshooting ? (
              <dl className="mt-3 space-y-3 rounded-md bg-muted p-5">
                <div><dt className="text-sm font-semibold">문제</dt><dd className="mt-1 leading-relaxed">{project.troubleshooting.problem}</dd></div>
                <div><dt className="text-sm font-semibold">해결</dt><dd className="mt-1 leading-relaxed">{project.troubleshooting.solution}</dd></div>
              </dl>
            ) : (
              <p className="mt-3 rounded-md border border-dashed border-border-strong p-5 text-secondary">작성 예정</p>
            )}

            <h3 className={h}>Lighthouse</h3>
            {project.lighthouse ? (
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {lhLabels.map(([k, label]) => (
                  <li key={k} className="flex flex-col items-center rounded-md bg-muted p-4">
                    <span className="flex size-14 items-center justify-center rounded-full border-4 border-success text-lg font-bold">
                      {project.lighthouse![k]}
                    </span>
                    <span className="mt-2 text-sm font-medium">{label}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-secondary">
                {project.lighthouseNote ?? (project.inProgress ? '제작 완료 후 측정값을 공개합니다.' : '토스 앱 안에서 실행되는 미니앱이라 Lighthouse 측정 대상이 아닙니다.')}
              </p>
            )}
          </div>
        </>
      )}
    </Dialog>
  )
}
