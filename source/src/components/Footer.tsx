import { container } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <p className={`${container} text-center text-sm text-secondary`}>
        © 2026 김동휘. React · TypeScript · Tailwind CSS · Astryx 디자인 시스템으로 만들었습니다.
      </p>
    </footer>
  )
}
