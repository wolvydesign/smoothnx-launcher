// The guide page: draws the settings, runs them on the phone, and makes the page wear the phone's look.
{
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, night = matchMedia('(prefers-color-scheme: dark)')
const $ = (id) => document.getElementById(id), nav = $('nav'), mob = $('mob'), secs = $('secs'), side = $('side')
const icn = {theme:'moon',wallpaper:'pic',icons:'heart',dock:'home',drawer:'task',panels:'set',animations:'film',gestures:'loc',capsule:'bell',backup:'file',privacy:'man'}
const ti = (s) => `<span class="ti" style="--t:${s.tint}">${svg(icn[s.id])}</span>`, pro = '<span class="pro">Pro</span>'
const opt = (k) => { const [s, i, o] = k.split(','); return SECTIONS.find((x) => x.id === s).cards[i].o[o] }

// ---- small pictures for the pickers, like the ones in the app
const dockArt = (n) => { const k = n.toLowerCase(), b = '<b></b>'.repeat(4), dots = (c = '') => `<span class="dots ${c}">${b}</span>`
  if (k === 'mirror') return `<span class="shelf flat"></span>${dots('up')}${dots('down')}`
  if (k === 'mini mirror') return `<span class="steps">${b}</span>${dots('up')}`
  if (k === 'reflection') return dots('up') + dots('down solo')
  return `<span class="shelf" ${k === 'frosted' ? '' : k === 'tinted' ? 'style="background:color-mix(in srgb,var(--a) 70%,transparent)"' : `style="background-image:url(${BASE}img/dock-${k}.jpg)"`}></span>${dots()}` }
const art = {
  theme: (n) => { const t = THEMES[n]; return [t.w ? `background:url(${BASE}wall/${t.w}.webp) center/cover` : `background:linear-gradient(135deg,${t.l[1]},${t.l[2]},${t.d[1]},${t.d[0]})`, `<u style="--c:${t.a}"></u>`] },
  clock: (n) => [`background:linear-gradient(135deg,${n.startsWith('Black') ? '#cfe3ff,#f3d9ec,#ffe7c7' : '#3d5a98,#6b4e9b,#1e2a4a'})`, n === 'Off' ? 'Off' : bigClock(n)],
  font: (n) => ['', `<span class="aa" style="font-family:'${FONTS[n]}',${FONTS[n]}">Aa</span>`],
  shape: (n) => ['', `<span class="form" style="border-radius:${SHAPES[n]}"></span>`],
  pack: (n) => { const f = packs('#5e8bff')[n] || ((a) => [`linear-gradient(145deg,${a[2]},${a[3]})`, '#fff']); return ['', `<span class="trio">${[8, 7, 6].map((i) => { const c = f(APPS[i]); return `<i style="--c:${c[0]};--g:${c[1]}">${svg(APPS[i][1])}</i>` }).join('')}</span>`] },
  dock: (n) => ['', dockArt(n)]
}
const dress = {theme:'--w:66px', clock:'--w:84px;--r:76/126', font:'--w:92px;--r:5/3.4', shape:'--w:78px;--r:5/3.6', pack:'--w:134px;--r:2/1', dock:'--w:126px;--r:3/2'}
const card = (s, c, i) => {
  const at = (k) => `data-o="${s.id},${i},${k}" aria-pressed="false"`, head = (x = '') => `<h3>${c.t}${c.pro ? pro : ''}${x}</h3>`
  if (c.range) { const [k, a, b] = c.range; return `<section class="card glass">${head(`<output></output>`)}<label class="tube"><svg><path/><path/></svg><u></u><input type="range" min="${a}" max="${b}" data-range="${k}" aria-label="${c.t}"></label>${c.h ? `<p class="say">${c.h}</p>` : ''}</section>` }
  const key = c.o[0][3] === 'clock' ? 'clock' : c.o[0][4]
  let body
  if (c.pics) body = `<div class="shots" style="--w:66px;--r:3/4.4">${c.o.map((o, k) => `<button ${at(k)} aria-label="${o[0]}"><img class="shot" style="object-fit:cover;margin:0" src="${BASE}wall/${o[4]}.webp" alt="" loading="lazy"></button>`).join('')}</div>`
  else if (art[key] && c.o[0][3] !== 'play') body = `<div class="shots ${['font', 'shape', 'pack'].includes(key) ? 'soft' : ''}" style="${dress[key]}">${c.o.map((o, k) => { const [css, inn] = art[key](o[0]); return `<button ${at(k)}><span class="shot ${key === 'dock' ? 'pool' : o[0] === 'Glass' ? 'sea' : ''}" style="${css}">${inn}</span>${o[0]}${o[2] ? `<br>${pro}` : ''}</button>` }).join('')}</div>`
  else body = `<div class="${key === 'light' || key === 'black' ? 'track' : 'pills'}">${c.o.map((o, k) => `<button ${at(k)}>${o[0]}${o[2] ? pro : ''}</button>`).join('')}</div>`
  return `<section class="card glass">${head()}${body}<p class="say"></p></section>` }
let g = ''
nav.innerHTML = SECTIONS.map((s) => (s.group !== g ? `<h2>${g = s.group}</h2>` : '') + `<a href="#${s.id}">${ti(s)}${s.t}</a>`).join('')
mob.innerHTML = SECTIONS.map((s) => `<a class="glass" href="#${s.id}">${ti(s)}${s.t}</a>`).join('')
secs.innerHTML = SECTIONS.map((s) => `<section class="sec" id="${s.id}"><header>${ti(s)}<h2>${s.t}</h2></header>${s.cards.length ? `<p class="lead">${s.lead}</p>` : `<p class="lone glass">${s.lead}</p>`}${s.cards.map((c, i) => card(s, c, i)).join('')}${s.id === 'backup' ? `<section class="card glass"><h3>Everything in Pro</h3><ul class="pl">${PRO.map((p) => `<li>${p}</li>`).join('')}</ul></section>` : ''}</section>`).join('')

// ---- the liquid drop: stretches the way it travels, with two smaller drops chasing it
class Drop {
  constructor(host) {
    this.host = host; this.el = ['main', '', ''].map((c) => { const i = document.createElement('i'); i.className = 'drop ' + c; host.append(i); return i })
    this.p = [[420, 27], [230, 24], [130, 19]].map(([k, c]) => ({k, c, x:0, y:0, vx:0, vy:0})); this.w = this.h = 0
    new ResizeObserver(() => this.at && this.to(this.at, true)).observe(host)
  }
  to(b, now) {
    const first = !this.at; this.at = b; this.w = b.offsetWidth; this.h = b.offsetHeight; if (!this.w) return
    this.tx = b.offsetLeft + this.w / 2; this.ty = b.offsetTop + this.h / 2
    this.el.forEach((e, i) => { const d = i ? this.h * (i > 1 ? .42 : .66) : 0; e.style.width = (d || this.w) + 'px'; e.style.height = (d || this.h) + 'px' })
    if (first || now || calm) { this.p.forEach((p) => { p.x = this.tx; p.y = this.ty; p.vx = p.vy = 0 }); this.paint(); this.el.forEach((e) => e.classList.add('live')); return }
    if (!this.on) { this.on = true; this.t = performance.now(); requestAnimationFrame((t) => this.step(t)) }
  }
  step(t) {
    let dt = Math.min(.04, Math.max(0, t - this.t) / 1000), busy = false; this.t = t
    for (; dt > 0; dt -= .004) for (const p of this.p) { const h = Math.min(dt, .004); p.vx += (p.k * (this.tx - p.x) - p.c * p.vx) * h; p.vy += (p.k * (this.ty - p.y) - p.c * p.vy) * h; p.x += p.vx * h; p.y += p.vy * h }
    for (const p of this.p) if (Math.hypot(p.vx, p.vy) > 3 || Math.hypot(this.tx - p.x, this.ty - p.y) > .3) busy = true
    if (!busy) this.p.forEach((p) => { p.x = this.tx; p.y = this.ty; p.vx = p.vy = 0 })
    this.paint(); this.on = busy; if (busy) requestAnimationFrame((n) => this.step(n))
  }
  paint() { this.p.forEach((p, i) => { const e = this.el[i], v = Math.hypot(p.vx, p.vy), s = Math.min(.38, v / 3600), a = Math.atan2(p.vy, p.vx), w = e.offsetWidth, h = e.offsetHeight
    e.style.transform = `translate(${p.x - w / 2}px,${p.y - h / 2}px) rotate(${a}rad) scale(${1 + s},${1 - s * .5}) rotate(${-a}rad)` }) }
}
const drops = new Map(); document.querySelectorAll('.pills,.track,#nav').forEach((h) => drops.set(h, new Drop(h)))

// ---- sliders filled with liquid that sloshes and settles
class Tube {
  constructor(el) { this.el = el; this.i = el.querySelector('input'); this.P = el.querySelectorAll('path'); this.u = el.querySelector('u'); this.tilt = this.bend = this.vt = this.vb = 0; new ResizeObserver(() => { this.x = this.goal(); this.paint() }).observe(el) }
  goal() { const i = this.i, W = this.el.clientWidth; return 22 + (W - 44) * (i.value - i.min) / (i.max - i.min) }
  move() { const x = this.goal(), d = x - (this.x ?? x); this.x = x; if (calm || !d) return this.paint(); const k = Math.max(-60, Math.min(60, d)); this.vt += k * 6; this.vb -= k * 9; if (!this.on) { this.on = true; this.t = performance.now(); requestAnimationFrame((t) => this.step(t)) } }
  step(t) { let dt = Math.min(.04, Math.max(0, t - this.t) / 1000); this.t = t
    for (; dt > 0; dt -= .004) { const h = Math.min(dt, .004); this.vt += (-240 * this.tilt - 5 * this.vt) * h; this.vb += (-420 * this.bend - 6.5 * this.vb) * h; this.tilt += this.vt * h; this.bend += this.vb * h }
    this.on = Math.abs(this.tilt) + Math.abs(this.bend) > .15 || Math.abs(this.vt) + Math.abs(this.vb) > 4; if (!this.on) this.tilt = this.bend = this.vt = this.vb = 0
    this.paint(); if (this.on) requestAnimationFrame((n) => this.step(n)) }
  paint() { const H = 52, c = (v) => Math.max(-20, Math.min(20, v)), a = c(this.tilt), b = c(this.bend), e = this.x + 11, path = (m, o) => `M0 0H${e + a * m + o}C${e + a * m * .4 + b * m * 1.5 + o} ${H * .33} ${e - a * m * .4 + b * m * 1.5 + o} ${H * .67} ${e - a * m + o} ${H}H0Z`
    this.P[0].setAttribute('d', path(-.8, 7)); this.P[1].setAttribute('d', path(1, 0)); this.u.style.transform = `translateX(${this.x - 2.5}px)` }
}
const tubes = [...document.querySelectorAll('.tube')].map((e) => new Tube(e))

// ---- colours that stay readable, made from the theme's accent
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = (c) => `rgb(${c.map(Math.round)})`
const lum = (c) => c.reduce((s, v, i) => s + [.2126, .7152, .0722][i] * ((v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), 0), ratio = (a, b) => { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05) }
const until = (c, to, on, r) => { let t = 0; while (t < 1 && ratio(mix(c, to, t), on) < r) t += .04; return mix(c, to, t) }

// ---- the blurred wallpaper behind the page
const [c1, c2] = document.querySelectorAll('#sky canvas'); let front = c2, shown = '', turn = 0
async function sky(s) {
  const key = [s.wall, s.theme, s.light].join(); if (key === shown) return; shown = key; const me = ++turn
  const t = THEMES[s.theme], file = s.wall || t.w, W = 96, H = 60, art = document.createElement('canvas'); art.width = W; art.height = H; const x = art.getContext('2d')
  if (file) { const im = new Image(); im.src = `${BASE}wall/${file}.webp`; try { await im.decode() } catch { return } if (me !== turn) return
    const k = Math.max(W / im.width, H / im.height), w = im.width * k, h = im.height * k; x.drawImage(im, (W - w) / 2, (H - h) / 2, w, h) }
  else { const c = s.light ? t.l : t.d; x.fillStyle = c[0]; x.fillRect(0, 0, W, H); [[.3, .95, .9, .6, 3], [.95, .45, .75, .7, 2], [.15, .18, .7, .7, 1]].forEach(([a, b, rx, ry, i]) => { x.save(); x.translate(a * W, b * H); x.scale(rx * W, ry * H); const q = x.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, c[i]); q.addColorStop(1, c[i] + '00'); x.fillStyle = q; x.fillRect(-2, -2, 4, 4); x.restore() }) }
  const back = front === c1 ? c2 : c1, y = back.getContext('2d'); y.imageSmoothingQuality = 'high'
  if (file) { if ('filter' in y) { y.filter = 'blur(5px)'; y.drawImage(art, -9, -6, W + 18, H + 12); y.filter = 'none' } else { const m = document.createElement('canvas'); m.width = 12; m.height = 8; const z = m.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(art, 0, 0, 12, 8); y.drawImage(m, 0, 0, W, H) } }
  else y.drawImage(art, 0, 0)
  // more veil over pictures that fight with the text
  let veil = s.light ? .66 : .7
  try { const d = y.getImageData(0, 0, W, H).data; let far = 0; const n = []; for (let i = 0; i < d.length; i += 4) n.push(.2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]); n.sort((a, b) => a - b)
    if (s.light) { far = n[n.length * .04 | 0]; veil = Math.max(.34, (196 - far) / (243 - far)) } else { far = n[n.length * .96 | 0]; veil = Math.max(.3, (far - 66) / (far - 16)) } } catch {}
  root.style.setProperty('--veil', Math.min(.86, veil).toFixed(2)); back.classList.add('show'); front.classList.remove('show'); front = back
}

// ---- keep the page and every picker in step with the phone
const ph = new Phone(side, {light: !night.matches}), now = document.createElement('p')
now.className = 'now glass'; now.setAttribute('aria-live', 'polite'); now.textContent = 'Tap an option to try it'; side.append(now)
const say = (c, o) => { const p = c.closest('.card').querySelector('.say'), [s, i] = c.dataset.o.split(','), h = SECTIONS.find((x) => x.id === s).cards[i].h; p.textContent = [o && (o[1] ? `${o[0]}: ${o[1]}` : o[3] === 'wall' ? o[0] : ''), h].filter(Boolean).join(' ') }
const press = (b, still) => { b.closest('.card').querySelectorAll('[data-o]').forEach((x) => x.setAttribute('aria-pressed', x === b)); const d = drops.get(b.parentNode); if (d && d.at !== b) d.to(b, still); say(b, opt(b.dataset.o)) }
const all = [...secs.querySelectorAll('[data-o]')], heads = all.filter((b) => b.dataset.o.endsWith(',0'))
heads.forEach((b) => say(b, null))
function look(s) {
  root.dataset.mode = s.black ? 'black' : s.light ? 'light' : 'dark'
  const a = rgb(THEMES[s.theme].a), st = root.style; st.setProperty('--a', css(until(a, [0, 0, 0], [255, 255, 255], 4.6))); st.setProperty('--a-text', css(s.light && !s.black ? until(a, [0, 0, 0], [196, 200, 210], 4.6) : until(a, [255, 255, 255], [88, 92, 104], 4.6)))
  sky(s)
  for (const b of all) { const [, , , k, key, v] = opt(b.dataset.o), yes = k === 'set' ? s[key] === v : k === 'clock' ? s.clock === key : k === 'wall' ? s.wall === key : null
    if (yes && b.getAttribute('aria-pressed') !== 'true') press(b); else if (yes === false && k === 'wall') b.setAttribute('aria-pressed', false) }
  for (const t of tubes) { const k = t.i.dataset.range; t.i.value = s[k]; t.el.closest('.card').querySelector('output').textContent = s[k] + '%'; t.move() }
}
ph.onlook = look; look(ph.s)
let chose = false; night.addEventListener('change', () => chose || ph.set('light', !night.matches))
secs.addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (!b) return; const o = opt(b.dataset.o); if (o[4] === 'light') chose = true; now.textContent = o[0]; press(b); act(ph, o) })
secs.addEventListener('input', (e) => { const k = e.target.dataset.range; if (!k) return; const v = +e.target.value; ph.touched = true; ph.reset(); ph.set(k, v); now.textContent = `${e.target.getAttribute('aria-label')} ${v}%` })
const links = [...nav.querySelectorAll('a')], spy = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const l = links.find((a) => a.hash === '#' + e.target.id); links.forEach((a) => a.toggleAttribute('aria-current', a === l)); drops.get(nav).to(l) }), {rootMargin:'-20% 0px -70%'})
document.querySelectorAll('.sec').forEach((s) => spy.observe(s))
const place = matchMedia('(max-width:760px)'), move = () => { const w = document.querySelector('.wrap'); place.matches ? w.prepend(side) : w.append(side) }; place.addEventListener('change', move); move()
if (!calm) setTimeout(() => ph.touched || ph.play('app', 'Genie'), 900)
}
