import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import AboutSkills from './components/AboutSkills'
import Projects from './components/Projects'
import UiLab from './components/UiLab'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { useTheme } from './hooks/useTheme'
import { focusRing } from './components/ui'

export default function App() {
  const { theme, toggle } = useTheme()
  const [toast, setToast] = useState('')
  const timer = useRef<number | undefined>(undefined)

  const showToast = useCallback((msg: string) => {
    window.clearTimeout(timer.current)
    setToast(msg)
    timer.current = window.setTimeout(() => setToast(''), 2500)
  }, [])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <>
      <a
        href="#main"
        className={`sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-blue-600 focus:px-5 focus:py-3 focus:text-white ${focusRing}`}
      >
        본문 바로가기
      </a>
      <Header theme={theme} onToggleTheme={toggle} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <AboutSkills />
        <Projects />
        <UiLab />
        <Contact onCopied={showToast} />
      </main>
      <Footer />
      <Toast message={toast} />
    </>
  )
}
