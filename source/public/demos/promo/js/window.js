// 김 서린 창: 흐린 사진을 김으로 덮고, 글씨와 손이 지나간 자리만 지워 뒤 장면을 보여 준다
{
  const root = document.querySelector('.window')
  const scene = root.querySelector('.window__scene')
  const canvas = root.querySelector('.window__fog')
  const ctx = canvas.getContext('2d')
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const layer = () => { const c = document.createElement('canvas'); return [c, c.getContext('2d')] }
  const [fog, fogCtx] = layer()
  const [text, textCtx] = layer()
  const [wipe, wipeCtx] = layer()
  const LINES = ['겨울 피부엔', '유자 한 겹']
  let w = 0, h = 0, dpr = 1, drips = [], started = 0, lastWipe = 0, raf = 0, clear = 0, last = null

  // 새로고침해도 물방울 위치가 같도록 시드 고정
  const random = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647

  // CSS object-fit: cover 와 같은 자리에 사진을 그린다
  const place = () => {
    const [px, py] = getComputedStyle(scene).objectPosition.split(' ').map(v => parseFloat(v) / 100)
    const s = Math.max(w / scene.naturalWidth, h / scene.naturalHeight)
    const iw = scene.naturalWidth * s, ih = scene.naturalHeight * s
    return { x: (w - iw) * px, y: (h - ih) * py, w: iw, h: ih }
  }
  const drawScene = target => { const p = place(); target.drawImage(scene, p.x, p.y, p.w, p.h) }

  // 가장자리가 흐린 원을 촘촘히 찍어 손으로 문지른 자국을 만든다
  const rub = (target, a, b, size) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (size * .08)))
    target.globalCompositeOperation = 'source-over'
    for (let i = 1; i <= steps; i++) target.drawImage(brush, a.x + (b.x - a.x) * i / steps - size / 2, a.y + (b.y - a.y) * i / steps - size / 2, size, size)
  }
  const [brush, brushCtx] = layer()
  brush.width = brush.height = 128
  const soft = brushCtx.createRadialGradient(64, 64, 38, 64, 64, 64)
  soft.addColorStop(0, 'rgb(0 0 0 / .5)'); soft.addColorStop(1, 'rgb(0 0 0 / 0)')
  brushCtx.fillStyle = soft; brushCtx.fillRect(0, 0, 128, 128)

  // 처음 열렸을 때 제품 앞을 한 번 문질러 준다. 좌표는 사진 안의 비율
  const SWEEP = {
    wide: [[.5, .6], [.88, .44], [.49, .75], [.9, .66], [.47, .89], [.84, .88]],
    tall: [[.2, .6], [.86, .56], [.2, .72], [.86, .7], [.2, .86], [.84, .87]],
  }
  let swept = 0
  const sweep = to => {
    const p = place(), tall = scene.naturalHeight > scene.naturalWidth
    const pts = SWEEP[tall ? 'tall' : 'wide'].map(([x, y]) => ({ x: p.x + x * p.w, y: p.y + y * p.h }))
    const size = p.h * (tall ? .125 : .21), n = pts.length - 1, at = t => {
      const i = Math.min(n - 1, Math.floor(t * n)), f = t * n - i, e = f * f * (3 - 2 * f)
      return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * f, y: pts[i].y + (pts[i + 1].y - pts[i].y) * e }
    }
    for (let t = swept; t < to; t += .01) rub(textCtx, at(t), at(Math.min(to, t + .01)), size)
    swept = to
  }

  const buildFog = () => {
    const rnd = random(28)
    // 아주 작게 줄였다가 키우면 blur 필터 없이도 흐려진다
    const [tiny, tinyCtx] = layer()
    tiny.width = 40; tiny.height = Math.max(8, Math.round(40 * h / w))
    tinyCtx.scale(tiny.width / w, tiny.height / h)
    drawScene(tinyCtx)
    fogCtx.setTransform(1, 0, 0, 1, 0, 0)
    fogCtx.imageSmoothingQuality = 'high'
    fogCtx.drawImage(tiny, 0, 0, fog.width, fog.height)
    fogCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const g = fogCtx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, 'rgb(214 226 228 / .84)'); g.addColorStop(.6, 'rgb(208 222 224 / .78)'); g.addColorStop(1, 'rgb(206 220 222 / .56)')
    fogCtx.fillStyle = g
    fogCtx.fillRect(0, 0, w, h)
    // 맺힌 물방울: 김이 조금 지워진 점 + 아래쪽 밝은 테두리
    for (let i = 0, n = w * h / 420; i < n; i++) {
      const x = rnd() * w, y = rnd() * h, r = .4 + rnd() ** 5 * 2.6
      fogCtx.globalCompositeOperation = 'destination-out'
      fogCtx.fillStyle = `rgb(0 0 0 / ${.12 + rnd() * .3})`
      fogCtx.beginPath(); fogCtx.arc(x, y, r, 0, 7); fogCtx.fill()
      if (r > 1.4) {
        fogCtx.globalCompositeOperation = 'source-over'
        fogCtx.strokeStyle = 'rgb(255 255 255 / .55)'; fogCtx.lineWidth = .7
        fogCtx.beginPath(); fogCtx.arc(x, y, r, .4, 2.6); fogCtx.stroke()
      }
    }
    fogCtx.globalCompositeOperation = 'source-over'
  }

  const buildText = () => {
    const mobile = w < 768
    const size = mobile ? Math.min(w * .27, h * .2) : Math.min(w * .112, h * .32)
    const x = mobile ? w * .06 : Math.max(20, Math.min(64, w * .04))
    const top = mobile ? size * .92 : size * .98
    textCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    textCtx.clearRect(0, 0, w, h)
    textCtx.font = `${size}px "Nanum Pen"`
    textCtx.lineJoin = textCtx.lineCap = 'round'
    textCtx.lineWidth = size * .035
    drips = []
    const rnd = random(7)
    LINES.forEach((line, i) => {
      const y = top + i * size * .84
      // 손가락에 밀려난 물기: 글씨 둘레를 살짝 밝게
      fogCtx.save()
      fogCtx.font = textCtx.font; fogCtx.lineJoin = 'round'
      fogCtx.strokeStyle = 'rgb(255 255 255 / .38)'; fogCtx.lineWidth = size * .075
      fogCtx.strokeText(line, x, y)
      fogCtx.restore()
      textCtx.fillText(line, x, y)
      textCtx.strokeText(line, x, y)
      const width = textCtx.measureText(line).width
      for (let k = 0; k < 4; k++) drips.push({ x: x + width * (.1 + k * .25 + rnd() * .1), y: y - size * .12, len: size * (.25 + rnd() * .75), r: size * (.008 + rnd() * .008), delay: rnd() * 1600 })
    })
  }

  // 글씨 획 아래에서만 물이 흐르도록, 시작점 위의 글자 픽셀을 찾는다
  const anchorDrips = () => {
    const rowH = Math.round(h * dpr)
    drips = drips.filter(d => {
      const col = textCtx.getImageData(Math.round(d.x * dpr), 0, 1, rowH).data
      for (let y = Math.min(rowH - 1, Math.round((d.y + h * .08) * dpr)); y > (d.y - h * .1) * dpr && y > 0; y--) {
        if (col[y * 4 + 3] > 200) { d.y = y / dpr - d.r; return true }
      }
      return false
    })
  }

  const draw = now => {
    raf = 0
    let running = false
    if (swept < 1) {
      const t = calm ? 1 : Math.min(1, Math.max(0, (now - started - 500) / 1700))
      if (t > swept) sweep(t)
      if (t < 1) running = true
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.globalAlpha = 1 - clear
    ctx.drawImage(fog, 0, 0)
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'destination-out'
    ctx.drawImage(text, 0, 0)
    ctx.drawImage(wipe, 0, 0, canvas.width, canvas.height)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    for (const d of drips) {
      const t = calm ? 1 : Math.min(1, Math.max(0, (now - started - d.delay) / 5200))
      if (t < 1) running = true
      const len = d.len * (1 - (1 - t) ** 2)
      ctx.lineCap = 'round'; ctx.lineWidth = d.r * 2
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x, d.y + len); ctx.stroke()
      if (len > 2) { ctx.beginPath(); ctx.arc(d.x, d.y + len, d.r * 1.7, 0, 7); ctx.fill() }
    }
    // 닦은 자리는 1.2초 뒤부터 천천히 다시 흐려진다
    const idle = now - lastWipe
    if (lastWipe && idle < 9000) {
      running = true
      if (idle > 1200) {
        wipeCtx.globalCompositeOperation = 'destination-out'
        wipeCtx.fillStyle = 'rgb(0 0 0 / .02)'
        wipeCtx.fillRect(0, 0, w, h)
      }
    } else if (lastWipe) { wipeCtx.clearRect(0, 0, w, h); lastWipe = 0; running = true }
    if (running) request()
  }
  const request = () => { if (!raf) raf = requestAnimationFrame(draw) }

  const build = () => {
    w = root.clientWidth; h = root.clientHeight
    dpr = Math.min(devicePixelRatio || 1, 2)
    for (const c of [canvas, fog, text]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr) }
    wipe.width = w; wipe.height = h
    swept = 0
    buildFog(); buildText(); anchorDrips(); request()
  }

  const move = e => {
    const b = canvas.getBoundingClientRect()
    const p = { x: e.clientX - b.left, y: e.clientY - b.top }
    if (last) {
      rub(wipeCtx, last, p, Math.max(56, w * .075))
      lastWipe = performance.now(); request()
    }
    last = p
  }
  canvas.addEventListener('pointermove', move)
  for (const type of ['pointerleave', 'pointerup', 'pointercancel']) canvas.addEventListener(type, () => { last = null })

  Promise.all([document.fonts.load('40px "Nanum Pen"', LINES.join('')).catch(() => {}), scene.decode().catch(() => {})]).then(() => {
    started = performance.now()
    build()
    let width = w
    // 모바일 주소창이 접힐 때(높이만 변할 때)는 다시 그리지 않는다
    addEventListener('resize', () => { if (root.clientWidth !== width || Math.abs(root.clientHeight - h) > 120) { width = root.clientWidth; scene.decode().catch(() => {}).then(build) } })
    if (!calm && window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger)
      ScrollTrigger.create({ trigger: root, start: 'top top+=60', end: 'bottom 35%', onUpdate: s => { clear = s.progress; request() } })
    }
  })
}
