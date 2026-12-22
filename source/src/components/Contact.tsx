import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { GithubIcon } from '../icons'
import Reveal from './Reveal'
import { container, h2 } from './ui'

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
        <p className="mt-4 text-secondary">새로운 프로젝트나 채용 관련 문의는 언제든 편하게 연락해 주세요.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button label={`${EMAIL} 주소 복사`} variant="primary" size="lg" icon={<Icon icon="copy" />} onClick={copy}>
            {EMAIL}
          </Button>
          <Button
            href="https://github.com/dhkcos16"
            target="_blank"
            rel="noopener noreferrer"
            label="GitHub (새 창)"
            size="lg"
            isIconOnly
            icon={<Icon icon={GithubIcon} />}
          />
        </div>
      </Reveal>
    </section>
  )
}
