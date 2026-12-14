import Reveal from './Reveal'
import { chip, container, h2 } from './ui'

const strengths = [
  '시맨틱 HTML과 WAI-ARIA를 준수한 웹접근성 마크업',
  'PC·태블릿·모바일 전 해상도 대응 반응형 UI 설계',
  '피그마 시안을 오차 없이 구현하고 재사용 가능한 React 컴포넌트로 구조화',
]

const career = [
  { period: '2025.06 – 현재', org: '인스웨이브 · UX컨설팅팀', desc: 'WebSquare5 솔루션·금융 PoC 퍼블리싱, 모듈형 디자인 시스템, HTML-to-XML 변환 유틸리티' },
  { period: '2021.09 – 2024.12', org: '천재교과서', desc: '밀크T아이·밀크T초등 PC·태블릿·모바일 반응형/적응형 퍼블리싱과 운영' },
]

const skills = [
  { title: 'Markup & Style', items: ['HTML5', 'CSS3', 'Sass(SCSS)', 'Tailwind CSS', 'Bootstrap', '반응형 웹', '웹접근성(WA)', '크로스 브라우징'] },
  { title: 'Frontend & Interaction', items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'jQuery', 'GSAP', 'Swiper', 'Vue / Nuxt', 'Zustand'] },
  { title: 'Workflow & Tools', items: ['Figma', 'Zeplin', 'Photoshop', 'Illustrator', 'Git / GitHub / GitLab', 'SVN', 'Vite', 'WebSquare5', '카페24'] },
]

export default function AboutSkills() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-gray-200 bg-gray-50 py-20 lg:py-[120px] dark:border-slate-800 dark:bg-slate-900">
      <div className={`${container} grid grid-cols-1 gap-12 lg:grid-cols-12`}>
        <Reveal className="lg:col-span-5">
          <h2 id="about-title" className={h2}>About Me</h2>
          <ol className="mt-8 space-y-5">
            {strengths.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span aria-hidden="true" className="text-[14px] font-bold leading-[1.6] text-blue-600 dark:text-blue-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="leading-relaxed">{s}</p>
              </li>
            ))}
          </ol>
          <dl className="mt-10 space-y-5 border-t border-gray-200 pt-8 dark:border-slate-800">
            {career.map((c) => (
              <div key={c.org}>
                <dt className="text-[13px] font-medium text-gray-600 dark:text-slate-400">{c.period}</dt>
                <dd className="mt-1 leading-relaxed">
                  <strong className="font-semibold">{c.org}</strong>
                  <span className="block text-[15px] text-gray-600 dark:text-slate-400">{c.desc}</span>
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-[13px] font-medium text-gray-600 dark:text-slate-400">자격 · 학력</dt>
              <dd className="mt-1 text-[15px] leading-relaxed">웹디자인개발기능사 (2021.04) · SBS아카데미컴퓨터아트학원 웹퍼블리셔 과정 (2020.10–2021.03) · 명지대학교 경제학 학사</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={120}>
          <h3 className="text-[20px] font-semibold lg:text-[22px]">Skills</h3>
          <div className="mt-6 space-y-6">
            {skills.map((g) => (
              <div key={g.title} className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
                <h4 className="text-[15px] font-semibold text-blue-600 dark:text-blue-500">{g.title}</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className={chip}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
