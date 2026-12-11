import { Copy } from 'lucide-react'
import GithubIcon from './GithubIcon'
import Reveal from './Reveal'
import { btnPrimary, container, focusRing, h2 } from './ui'

export const EMAIL = 'hwimadeit@gmail.com'

type Props = { onCopied: (msg: string) => void }

export default function Contact({ onCopied }: Props) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      onCopied('이메일이 복사되었습니다.')
    } catch {
      onCopied(`복사하지 못했습니다. ${EMAIL}`)
    }
  }
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20">
      <Reveal className={`${container} flex flex-col items-center text-center`}>
        <h2 id="contact-title" className={h2}>함께 일할 웹퍼블리셔를 찾고 계신가요?</h2>
        <p className="mt-4 text-gray-600 dark:text-slate-400">새로운 프로젝트나 채용 관련 문의는 언제든 편하게 연락해 주세요.</p>
        <button type="button" onClick={copy} className={`${btnPrimary} mt-8`}>
          <Copy size={18} aria-hidden="true" /> {EMAIL}
          <span className="sr-only"> 주소 복사</span>
        </button>
        <ul className="mt-8 flex gap-2">
          <li>
            <a href="https://github.com/dhkcos16" target="_blank" rel="noopener noreferrer" aria-label="GitHub (새 창)" className={`inline-flex size-12 items-center justify-center rounded-full border border-gray-200 hover:border-gray-400 dark:border-slate-800 ${focusRing}`}>
              <GithubIcon size={22} />
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  )
}
