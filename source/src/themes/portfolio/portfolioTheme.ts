import { defineTheme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'

/** 포트폴리오 테마: Astryx neutral을 확장해 파랑 브랜드 색과 Pretendard만 바꾼다. */
export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  color: { accent: ['#2563eb', '#3b82f6'], neutralStyle: 'cool' },
  typography: {
    scale: { base: 16, ratio: 1.2 },
    body: {
      family: 'Pretendard Variable',
      fallbacks: 'Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
    },
    heading: {
      family: 'Pretendard Variable',
      fallbacks: 'Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
    },
  },
  tokens: {
    '--color-background-body': ['#ffffff', '#0b1120'],
  },
})
