import { useEffect, useRef, useState } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { ToggleButton } from '@astryxdesign/core/ToggleButton'
import { Moon, Sun } from '../icons'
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

  return (
    <header className="sticky top-0 z-40 h-18 border-b border-border bg-body/80 backdrop-blur-md">
      <div className={`${container} flex h-full items-center justify-between`}>
        <a href="#top" className={`rounded-sm text-lg font-bold tracking-tight ${focusRing}`}>
          donghwi<span className="text-accent">.dev</span>
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="주요 메뉴" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className={`rounded-full px-4 py-2.5 text-base font-medium text-secondary transition-colors hover:text-primary ${focusRing}`}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ToggleButton
            label="다크 모드"
            isIconOnly
            size="lg"
            isPressed={theme === 'dark'}
            onPressedChange={onToggleTheme}
            icon={<Icon icon={Moon} />}
            pressedIcon={<Icon icon={Sun} />}
          />
          <span className="md:hidden">
            <Button
              ref={menuBtn}
              label={open ? '메뉴 닫기' : '메뉴 열기'}
              variant="ghost"
              size="lg"
              isIconOnly
              icon={<Icon icon={open ? 'close' : 'menu'} />}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            />
          </span>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="모바일 메뉴" hidden={!open} className="border-b border-border bg-body md:hidden">
        <ul className={`${container} flex flex-col py-2`}>
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className={`block rounded-md px-2 py-3.5 text-lg font-medium ${focusRing}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
