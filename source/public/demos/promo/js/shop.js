// 상품 목록, 장바구니, 쿠폰 자동 적용
{
  const PRODUCTS = [
    { id: 'set', name: '겨울 보습 세트', desc: '토너, 세럼, 크림에 마스크 1매. 낱개로 담을 때보다 8,200원 저렴합니다.', list: 91000, rate: 35, price: 59000, bg: '#CEDCDE', size: [1200, 960], alt: '토너, 크림, 세럼, 마스크와 유자' },
    { id: 'mask', name: '유자 세라마이드 마스크 10매', desc: '한 장에 1,800원', list: 30000, rate: 40, price: 18000, bg: '#183E2C', size: [768, 960], alt: '노란 원이 그려진 마스크 두 장' },
    { id: 'cream', name: '유자 세라마이드 크림', desc: '50ml', list: 34000, rate: 30, price: 23800, bg: '#FFF0B8', size: [768, 960], alt: '초록 뚜껑의 크림 용기' },
    { id: 'serum', name: '유자 장벽 세럼', desc: '30ml', list: 32000, rate: 25, price: 24000, bg: '#EAF1F0', size: [768, 960], alt: '스포이트가 달린 세럼 병과 유자 반쪽' },
    { id: 'toner', name: '유자 수분 토너', desc: '200ml', list: 22000, rate: 20, price: 17600, bg: '#B9D2C2', size: [768, 960], alt: '노란 토너 병' },
    { id: 'tube', name: '유자 핸드크림', desc: '50ml', list: 12000, rate: 20, price: 9600, bg: '#F7D367', size: [768, 960], alt: '흰색 핸드크림 튜브' },
  ]
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]))
  const $ = s => document.querySelector(s)
  const won = n => n.toLocaleString('ko-KR') + '원'
  const bag = new Map()

  const priceHtml = p => `<p class="price"><del><span class="sr-only">정가 </span>${won(p.list)}</del><em>${p.rate}%</em><strong>${won(p.price)}</strong></p>`
  const controlHtml = id => bag.get(id)
    ? `<div class="qty" role="group" aria-label="${byId[id].name} 수량"><button type="button" data-id="${id}" data-d="-1" aria-label="하나 빼기">−</button><output>${bag.get(id)}</output><button type="button" data-id="${id}" data-d="1" aria-label="하나 더 담기">+</button></div>`
    : `<button class="add" type="button" data-id="${id}" data-d="1" aria-label="${byId[id].name} 담기">담기</button>`

  $('[data-products]').innerHTML = PRODUCTS.map((p, i) => `
    <li class="tile tile--${p.id}" style="--bg:${p.bg}">
      <img class="tile__img" src="img/${p.id}.webp" width="${p.size[0]}" height="${p.size[1]}" alt="${p.alt}"${i ? ' loading="lazy"' : ''}>
      <div class="tile__body">
        <div class="tile__name"><h3>${p.name}</h3><p class="tile__desc">${p.desc}</p></div>
        ${priceHtml(p)}
        <div data-control="${p.id}"></div>
      </div>
    </li>`).join('')
  $('[data-buy="cream"]').innerHTML = `${priceHtml(byId.cream)}<div data-control="cream"></div>`

  // 금액에 맞는 혜택 계산: 할인 쿠폰은 1장, 무료배송은 별도
  const total = () => {
    const sub = [...bag].reduce((sum, [id, n]) => sum + byId[id].price * n, 0)
    const coupon = sub >= 50000 ? Math.min(10000, Math.floor(sub * .1)) : sub >= 30000 ? 3000 : 0
    const ship = !sub || sub >= 20000 ? 0 : 3000
    return { sub, coupon, ship, pay: sub - coupon + ship }
  }
  // 눈금 간격이 같은 막대: 0, 2만, 3만, 5만 원 사이를 구간별로 채운다
  const STEPS = [0, 20000, 30000, 50000]
  const ladder = sub => {
    const i = STEPS.findLastIndex(s => sub >= s)
    return i === 3 ? 1 : (i + (sub - STEPS[i]) / (STEPS[i + 1] - STEPS[i])) / 3
  }
  const nextText = sub => {
    if (sub < 20000) return `${won(20000 - sub)} 더 담으면 무료배송`
    if (sub < 30000) return `${won(30000 - sub)} 더 담으면 3,000원 할인`
    if (sub < 50000) return `${won(50000 - sub)} 더 담으면 10% 할인`
    return '10% 쿠폰과 무료배송이 적용됐습니다'
  }

  const render = () => {
    const { sub, coupon, ship, pay } = total()
    const count = [...bag.values()].reduce((a, b) => a + b, 0)
    document.querySelectorAll('[data-control]').forEach(el => { el.innerHTML = controlHtml(el.dataset.control) })
    $('[data-count]').textContent = count
    const bar = $('[data-bar]')
    bar.classList.toggle('is-on', count > 0)
    bar.inert = !count
    document.documentElement.style.setProperty('--bar', count ? `${bar.offsetHeight}px` : '0px')
    $('[data-bar-total]').textContent = won(pay)
    $('[data-bar-next]').textContent = nextText(sub)
    $('[data-ladder]').style.transform = `scaleX(${ladder(sub)})`
    $('[data-ladder-text]').textContent = sub ? `지금 ${won(sub)} 담았습니다. ${nextText(sub)}${sub < 50000 ? '이 적용됩니다.' : '.'}` : '상품을 담으면 받을 수 있는 혜택을 여기서 알려 드립니다.'
    document.querySelectorAll('[data-step]').forEach(li => li.classList.toggle('is-on', sub >= +li.dataset.step))
    $('[data-bag-list]').innerHTML = count
      ? [...bag.keys()].map(id => { const p = byId[id]; return `<li style="--bg:${p.bg}"><img src="img/${id}.webp" alt="" width="72" height="84"><h3>${p.name}</h3><div>${controlHtml(id)}</div><strong>${won(p.price * bag.get(id))}</strong></li>` }).join('')
      : '<li class="bag__empty">아직 담은 상품이 없습니다. 할인 상품에서 담기를 눌러 보세요.</li>'
    $('[data-bag-sum]').innerHTML = count
      ? `<dt>상품 금액</dt><dd>${won(sub)}</dd><dt>쿠폰 할인</dt><dd>${coupon ? '−' + won(coupon) : '0원'}</dd><dt>배송비</dt><dd>${ship ? won(ship) : '무료'}</dd><dt class="is-total">결제할 금액</dt><dd class="is-total">${won(pay)}</dd>` : ''
    $('[data-order]').disabled = !count
    $('[data-order-msg]').textContent = ''
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-d]')
    if (btn) {
      const { id, d } = btn.dataset
      const scope = btn.closest('[data-control], .bag__list')
      const n = (bag.get(id) || 0) + Number(d)
      n > 0 ? bag.set(id, n) : bag.delete(id)
      render()
      // 다시 그린 뒤에도 키보드 초점을 같은 버튼에 둔다
      const again = scope.querySelector(`[data-id="${id}"][data-d="${d}"]`) || scope.querySelector(`[data-id="${id}"]`) || (scope.matches('.bag__list') ? $('[data-close-bag]') : null)
      again?.focus({ preventScroll: true })
      $('[data-live]').textContent = n > 0 ? `${byId[id].name} ${n}개 담김` : `${byId[id].name} 뺐습니다`
    }
    if (e.target.closest('[data-open-bag]')) $('.bag').showModal()
    if (e.target.closest('[data-close-bag]') || e.target === $('.bag')) $('.bag').close()
    if (e.target.closest('[data-order]')) $('[data-order-msg]').textContent = '데모 페이지라 주문은 여기까지입니다.'
  })

  const remain = $('[data-remain]')
  const tick = () => {
    const min = Math.floor((new Date(remain.dataset.end) - Date.now()) / 60000)
    if (min < 0) { remain.textContent = '기획전이 끝났습니다'; return }
    const d = Math.floor(min / 1440), h = Math.floor(min % 1440 / 60)
    remain.textContent = d ? `${d}일 ${h}시간 남았습니다` : h ? `${h}시간 ${min % 60}분 남았습니다` : `${min}분 남았습니다`
  }
  tick(); setInterval(tick, 30000)
  render()
}
