// 크림 뚜껑 열기: 이미지 48장을 스크롤 위치에 맞춰 캔버스에 그린다
{
  const COUNT = 48
  const section = document.querySelector('.open')
  const ctx = section.querySelector('.open__jar').getContext('2d')
  const lines = [...section.querySelectorAll('.open__lines li')]
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const src = i => `img/jar/${String(i).padStart(2, '0')}.webp`
  const frames = []
  let want = calm ? COUNT - 1 : 0

  // 아직 안 받은 장면이면 가장 가까운 앞 장면을 보여 준다
  const draw = () => {
    for (let i = want; i >= 0; i--) if (frames[i]?.ready) { ctx.drawImage(frames[i], 0, 0, 760, 760); return }
  }
  const load = i => new Promise(done => {
    const img = frames[i] = new Image()
    img.onload = () => { img.ready = true; if (i <= want) draw(); done() }
    img.onerror = done
    img.src = src(i)
  })

  // 구간이 화면 두 개 거리로 다가오면 내려받는다
  new IntersectionObserver((entries, io) => {
    if (!entries.some(e => e.isIntersecting)) return
    io.disconnect()
    if (calm) { load(COUNT - 1); return }
    // 듬성듬성 먼저 받아 빠르게 스크롤해도 움직임이 이어지게 한다
    const order = [...Array(COUNT).keys()].sort((a, b) => (a % 6 ? 1 : 0) - (b % 6 ? 1 : 0) || a - b)
    load(0).then(() => order.slice(1).forEach(load))
  }, { rootMargin: '200% 0px' }).observe(section)

  if (!calm && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger)
    const state = { f: 0 }
    gsap.to(state, {
      f: COUNT - 1, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top+=60', end: 'bottom bottom', scrub: .25 },
      onUpdate() {
        const f = Math.round(state.f)
        if (f !== want) { want = f; draw() }
        const on = f < 15 ? 0 : f < 32 ? 1 : 2
        lines.forEach((li, i) => li.classList.toggle('is-on', i === on))
      },
    })
  }
}
