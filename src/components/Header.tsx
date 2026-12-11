import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { container, focusRing } from './ui'
import type { Theme } from '../hooks/useTheme'

const nav = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#ui-lab', label: 'UI Lab' },
  { href: '#contact', label: 'Contact' },
]

type Props = { theme: Theme; onToggleTheme: () => void }

export default function Header({ theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const iconBtn = `inline-flex size-11 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 dark:text-slate-300 dark:hover:bg-slate-800 ${focusRing}`

  return (
    <header className="sticky top-0 z-40 h-[72px] border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className={`${container} flex h-full items-center justify-between`}>
        <a href="#top" className={`rounded text-[18px] font-bold tracking-tight ${focusRing}`}>
          donghwi<span className="text-blue-600 dark:text-blue-500">.dev</span>
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="주요 메뉴" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className={`rounded-full px-4 py-2.5 text-[15px] font-medium text-gray-600 hover:text-gray-900 dark:text-slate-400 dark:hover:text-slate-50 ${focusRing}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button type="button" onClick={onToggleTheme} aria-label="테마 전환" aria-pressed={theme === 'dark'} className={iconBtn}>
            {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
          <button
            ref={menuBtn}
            type="button"
            className={`${iconBtn} md:hidden`}
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="모바일 메뉴"
        hidden={!open}
        className="border-b border-gray-200 bg-white md:hidden dark:border-slate-800 dark:bg-slate-950"
      >
        <ul className={`${container} flex flex-col py-2`}>
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-2 py-3.5 text-[17px] font-medium ${focusRing}`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
