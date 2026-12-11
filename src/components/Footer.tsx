import { container } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 py-8 dark:border-slate-800">
      <p className={`${container} text-center text-[13px] text-gray-600 dark:text-slate-400`}>
        © 2026 김동휘. React · TypeScript · Tailwind CSS로 만들었습니다.
      </p>
    </footer>
  )
}
