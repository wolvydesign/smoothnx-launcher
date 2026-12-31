// One phone, drawn in code, that acts out every SmoothNX Launcher setting.
const $h = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild }
const G = {
  book:'M3 5c3-1 6-1 8 1v13c-2-2-5-2-8-1zM21 5c-3-1-6-1-8 1v13c2-2 5-2 8-1z',
  cal:'M4 5h3V3h2v2h6V3h2v2h3v15H4zM6 10v8h12v-8zm2 2h2v2H8zm3 0h2v2h-2zm3 0h2v2h-2z',
  clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.4a7.6 7.6 0 1 1 0 15.2 7.6 7.6 0 0 1 0-15.200zM11 7h2v4.500l3.5 2.2-1 1.700L11 12.700z',
  pic:'M3 5h18v14H3zm2 2v9l4-5 3 3.5 2-2 5 4.500V7zm10 1.200a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.200z',
  man:'M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM3.5 21c0-5 3.5-7.5 8.5-7.500s8.5 2.5 8.5 7.500z',
  file:'M3 5h7l2 2.500h9V19H3zm3 6v1.600h12V11z',
  game:'M7 6h10c4 0 5 9 4 12-1 2-3 1-5-2H8c-2 3-4 4-5 2C2 15 3 6 7 6zm0 3v1.800H5.200v1.700H7v1.800h1.700v-1.800h1.800v-1.700H8.700V9zm8.5 0a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.400zm2.3 2.600a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.400z',
  map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zm5.5.6L5 7.700v9.500l3.5-1.100zm2 0v9.500l3.5 1.200V7.800zm5.5 1.200v9.500l3-1V6.700z',
  heart:'M12 21C5 16 2.5 12.5 2.5 8.500a5 5 0 0 1 9.5-2 5 5 0 0 1 9.5 2C21.5 12.5 19 16 12 21z',
  mail:'M3 5h18v2l-9 6-9-6zm0 4.500l9 6 9-6V19H3z',
  note:'M5 3h14v18H5zm3 4v1.800h8V7zm0 4v1.800h8V11zm0 4v1.800h5V15z',
  set:'M3 6h9.500a2.6 2.6 0 0 1 5 0H21v2h-3.500a2.6 2.6 0 0 1-5 0H3zm0 9h3.500a2.6 2.6 0 0 1 5 0H21v2h-9.500a2.6 2.6 0 0 1-5 0H3z',
  bag:'M5 8h3a4 4 0 0 1 8 0h3l1 13H4zm5 0h4a2 2 0 0 0-4 0z',
  task:'M4 4h16v16H4zm6.7 12.500L17.5 9 16 7.700l-5.4 6-2.5-2.3-1.4 1.500z',
  film:'M3 10h18v10H3zM3 8.500L4 4l3-.6 1.5 3.3 2-.4L9.4 3l3-.5 1.4 3.2 2-.4-1.2-3.2 3-.5L20 6z',
  tel:'M7 3l3 5-2 2.300a14 14 0 0 0 5.7 5.700L16 14l5 3c0 2-2 4-4 4C10 21 3 14 3 7c0-2 2-4 4-4z',
  chat:'M3 4h18v13h-9l-5 4v-4H3zm4 5.500v2.200h2.200V9.500zm4 0v2.200h2.200V9.500zm4 0v2.200h2.200V9.500z',
  web:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 2.500V8H8c.6-2 1.7-3.2 3-3.500zm2 0c1.3.3 2.4 1.5 3 3.500h-3zM5.9 8a8 8 0 0 1 1.6-2L6.7 8zM4.5 10h2.800v4H4.500zm4.8 0H11v4H9.300zm3.7 0h1.700v4H13zm3.7 0h2.800v4h-2.800zM8 16h3v3.500C9.7 19.2 8.6 18 8 16zm5 0h3c-.6 2-1.7 3.2-3 3.500z',
  cam:'M8 6l1.5-2h5L16 6h5v14H3V6zm4 2.500a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z',
  tune:'M9 5l11-2v13a3 3 0 1 1-2-2.800V8l-7 1.300V18a3 3 0 1 1-2-2.800z',
  wifi:'M12 19l3-3.700a4.7 4.7 0 0 0-6 0zM5.6 11.200l1.7 2a7.5 7.5 0 0 1 9.4 0l1.7-2a10 10 0 0 0-12.8 0zM2 7l1.7 2a13 13 0 0 1 16.6 0L22 7A15.6 15.6 0 0 0 2 7z',
  bt:'M11 2l6 5-4 4.500L17 17l-6 5v-7.500L7.5 18 6 16.500l4.6-5L6 7l1.5-1.500L11 9zm2 4v3l1.7-1.800zm0 8v4l1.7-1.500z',
  torch:'M7 2h10v4l-2 4v12H9V10L7 6zm4 9v3h2v-3z', bell:'M12 3a6 6 0 0 1 6 6v5l2 3H4l2-3V9a6 6 0 0 1 6-6zm-2.5 15h5a2.5 2.5 0 0 1-5 0z',
  air:'M11 3h2l1 6 8 5v2l-8-2.5-1 5 2.5 2V22L12 21l-3.5 1v-1.500l2.5-2-1-5L2 16v-2l8-5z', rot:'M12 4a8 8 0 0 1 7.7 6H22l-3.5 4L15 10h2.500A6 6 0 1 0 18 14h2.200A8 8 0 1 1 12 4zM9 11h1V9.500a2 2 0 0 1 4 0V11h1v5H9z',
  moon:'M14 3a9 9 0 1 0 7 12A8 8 0 0 1 14 3z', loc:'M21 3L3 11l8 2 2 8z', cast:'M3 5h18v12h-4l-1.5-2H19V7H5v8h3.500L7 17H3zm9 8l5 7H7z',
  gear:'M10 2h4l.6 3 2.7 1.5 2.9-1 2 3.5-2.3 2v2l2.3 2-2 3.5-2.9-1L14.6 19 14 22h-4l-.6-3-2.7-1.5-2.9 1-2-3.5 2.3-2v-2L1.8 9l2-3.5 2.9 1L9.4 5zm2 6.500a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  home:'M12 3l9 8v10h-6v-6H9v6H3V11z', calc:'M5 2h14v20H5zm2.5 2.500v4h9v-4zm0 6.500v2h2v-2zm3.5 0v2h2v-2zm3.5 0v2h2v-2zm-7 4v2h2v-2zm3.5 0v2h2v-2zm3.5 0v2h2v-2z', rec:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.500a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zm0 2.500a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
  sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v4h-2zm0 18h2v4h-2zM1 11h4v2H1zm18 0h4v2h-4zM4 5.400L5.4 4l2.8 2.8-1.4 1.400zm11.8 11.800l1.4-1.400L20 18.6 18.6 20zM4 18.600l2.8-2.8 1.4 1.400L5.4 20zM15.8 6.800L18.6 4 20 5.400l-2.8 2.800z', vol:'M3 9h4l6-5v16l-6-5H3zm12-1c2.5 1.5 2.5 6.5 0 8zm2-3.500c6 3 6 12 0 15v-2.200c3.5-2.8 3.5-7.8 0-10.600z'
}
const svg = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${G[n]}"/></svg>`
const APPS = [['Books','book','#d2694a','#a94c35'],['Calendar','cal','#ee5f63','#cf4350'],['Clock','clock','#6a5cf0','#4c43cc'],['Gallery','pic','#ff9a3d','#e8703a'],['Contacts','man','#35a4e0','#2678bd'],['Files','file','#f4b23c','#dd8c28'],['Games','game','#7c67ea','#5743c0'],['Maps','map','#41b487','#2a8c72'],['Health','heart','#f35c84','#d13c66'],['Mail','mail','#5676ec','#3c51c4'],['Notes','note','#f7c544','#e09c2a'],['Settings','set','#8d93a6','#646a7e'],['Shopping','bag','#ec8442','#cb5e33'],['Tasks','task','#3db09a','#278472'],['Videos','film','#a45be0','#7b3bbd'],['Phone','tel','#2fb673','#1f9062'],['Messages','chat','#4c86f7','#3a63dd'],['Web','web','#22adb8','#138795'],['Camera','cam','#565c74','#3b4056'],['Music','tune','#f2557c','#cc3767']]
const THEMES = {
  Classic:{a:'#0a84ff',w:'nature_1_misty_mountains'},
  Midnight:{a:'#5e8bff',d:['#070b18','#1b2f6b','#3a1e6e','#0e4d6e'],l:['#9fb4e8','#6f8fe0','#b59be8','#7fc4e0']},
  Ocean:{a:'#22b8cf',d:['#041a22','#0b5563','#0f3b6b','#127a6e'],l:['#8ed3dc','#48b3c4','#6fa8e0','#7fd6b8']},
  Sunset:{a:'#ff7a45',d:['#1c0a10','#7a1f3d','#b5482a','#4a1a5e'],l:['#f5b49a','#ee7f8f','#f7a35c','#c99be0']},
  Forest:{a:'#3cc47c',d:['#07140d','#1c4d2e','#3b5e1a','#0f4a44'],l:['#a9d6a0','#6cbf85','#c4d67a','#7cc4b6']},
  Lavender:{a:'#b18cff',d:['#120b1e','#4a2a7a','#6b2a5e','#2a3a7a'],l:['#cdb8f0','#a98be8','#e8a3d0','#9db0f0']},
  Graphite:{a:'#b8c0cc',d:['#0c0d10','#2c3038','#3e3a36','#22303a'],l:['#c9cdd3','#a6adb8','#bdb5aa','#9eb0bc']}
}
const themeBg = (n, light) => { const t = THEMES[n]; if (t.w) return `url(${BASE}wall/${t.w}.webp) center/cover`; const c = light ? t.l : t.d; return `radial-gradient(70% 45% at 15% 18%,${c[1]},transparent),radial-gradient(75% 45% at 95% 45%,${c[2]},transparent),radial-gradient(90% 45% at 30% 95%,${c[3]},transparent),${c[0]}` }
const BASE = window.SMOOTH_BASE || ''
const SHAPES = {'Phone default':'50%',Circle:'50%',Squircle:'38%',Rounded:'31%','Soft square':'20%',Square:'3%',Teardrop:'50% 50% 14% 50%'}
const FONTS = {'SmoothNX default':'x-figtree','Phone default':'system-ui',Poppins:'x-poppins',Nunito:'x-nunito','Space Grotesk':'x-space-grotesk',Comfortaa:'x-comfortaa',Lora:'x-lora',Playfair:'x-playfair-display',Caveat:'x-caveat',Mono:'ui-monospace'}
const lerp = (a, b, t) => a + (b - a) * t, cl = (t) => Math.max(0, Math.min(1, t)), sm = (t) => { t = cl(t); return t * t * (3 - 2 * t) }
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
let UID = 0
const seg = (d, x) => { const on = {0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'}[d], w = 118, h = 214, t = 17, m = h / 2
  const hz = (y) => `${x+t+2},${y} ${x+w-t-2},${y} ${x+w-4},${y+t/2} ${x+w-t-2},${y+t} ${x+t+2},${y+t} ${x+4},${y+t/2}`, vt = (X, y, H) => `${X},${y+t*.700} ${X+t/2},${y+2} ${X+t},${y+t*.700} ${X+t},${y+H-t*.700} ${X+t/2},${y+H-2} ${X},${y+H-t*.700}`
  const P = {a:hz(0),g:hz(m-t/2),d:hz(h-t),f:vt(x,4,m-4),b:vt(x+w-t,4,m-4),e:vt(x,m,m-4),c:vt(x+w-t,m,m-4)}
  return Object.entries(P).map(([k, p]) => `<polygon points="${p}" opacity="${on.includes(k) ? 1 : .05}"/>`).join('') }
function bigClock(look, black) {
  const n = new Date(), two = (v) => String(v).padStart(2, '0'), H = two(n.getHours()), M = two(n.getMinutes()), id = 'c' + (++UID)
  const F = {'Liquid glass':['x-rubik',600],'White outline':['x-rubik',500],'White serif':['x-playfair-display',500],'White dots':['x-rubik',700],'White fade':['x-rubik',400],'Black tall':['x-rubik',500],'Black soft':['x-fredoka',500],'Black stripes':['x-anton',400]}[look]
  const dark = look.startsWith('Black') && !black ? '#0d0e12' : '#fff'
  const fill = {'Liquid glass':`url(#${id}g)`,'White outline':'none','White dots':`url(#${id}d)`,'White fade':`url(#${id}f)`,'Black stripes':`url(#${id}s)`}[look] || dark
  const line = (t, y) => look === 'Black digital' ? `<g transform="translate(6 ${y})" fill="${dark}">${seg(+t[0], 0)}${seg(+t[1], 132)}</g>`
    : [0, 1].map((i) => `<text x="${64 + i * 130}" y="0" transform="translate(0 ${y + 228}) scale(1 1.2)" text-anchor="middle" font-family="${F[0]}" font-weight="${F[1]}" font-size="${look === 'Black stripes' ? 205 : 248}" ${look === 'White serif' ? 'textLength="126"' : `textLength="${t[i] === '1' ? 78 : 122}"`} lengthAdjust="spacingAndGlyphs" fill="${fill}" ${look === 'White outline' ? 'stroke="#fff" stroke-width="4.5"' : look === 'Liquid glass' ? 'stroke="rgba(255,255,255,.85)" stroke-width="2"' : ''}>${t[i]}</text>`).join('')
  return `<svg viewBox="0 0 260 440" width="100%" height="100%" preserveAspectRatio="none"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#fff"/><stop offset=".85" stop-color="#fff" stop-opacity=".2"/></linearGradient><pattern id="${id}d" width="8.6" height="6.6" patternUnits="userSpaceOnUse"><ellipse cx="4.3" cy="3.3" rx="3.5" ry="2.7" fill="#fff"/></pattern><pattern id="${id}s" width="10" height="6" patternUnits="userSpaceOnUse"><rect width="10" height="3.7" fill="${dark}"/></pattern></defs>${line(H, -14)}${line(M, 206)}</svg>`
}
// each icon pack: app colours in, [tile, symbol] out
const packs = (A) => ({'Vivid':(a) => [`linear-gradient(145deg,color-mix(in srgb,${a[2]},#fff 12%),${a[2]})`,'#fff'],'Simple':(a) => ['#fff',a[2]],'Themed':() => [`color-mix(in srgb,${A} 26%,#fff)`,`color-mix(in srgb,${A},#000 35%)`],'Glass':() => ['linear-gradient(rgba(255,255,255,.42),rgba(255,255,255,.16))','#fff'],'Midnight':(a) => ['linear-gradient(#20243a,#0c0e1a)',`color-mix(in srgb,${a[2]},#fff 25%)`],'Pastel':(a) => [`color-mix(in srgb,${a[2]} 32%,#fff)`,a[3]],'Mono':() => ['#16181d','#fff']})
class Phone {
  constructor(host, o = {}) {
    this.s = {theme:'Midnight',light:false,black:false,shape:'Rounded',pack:'Original icons',font:'SmoothNX default',size:100,dock:'Frosted',dockSize:100,depth:0,clock:'Off',wall:null,motion:'Natural',swipe:'Book',...o}
    this.home = {...this.s}; this.tok = 0
    const ic = (a, i, x = '') => `<button class="ic ${x}" data-app="${i}" tabindex="-1" aria-label="${a[0]}"><div class="tile" style="--c:linear-gradient(145deg,${a[2]},${a[3]});--c1:${a[3]}">${svg(a[1])}${a[0] === 'Mail' ? '<i class="badge">3</i>' : a[0] === 'Messages' ? '<i class="badge">12</i>' : ''}</div>`
    const grid = APPS.slice(0, 15).map((a, i) => ic(a, i, i > 11 ? 'x4' : '') + `<span>${a[0]}</span></button>`).join('')
    const n = new Date(), hh = n.getHours() % 12, mm = n.getMinutes(), T = `${n.getHours()}:${String(mm).padStart(2, '0')}`, D = n.toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long'}), ang = (d, r) => `${50 + r * Math.sin(d * Math.PI / 180)} ${50 - r * Math.cos(d * Math.PI / 180)}`
    const g = (k, l, on, w, c) => `<button class="g ${w ? 'w' : ''} ${on ? 'on' : ''}" tabindex="-1" aria-label="${l}" ${c ? `style="--on:${c}"` : ''}>${w ? `<em>${svg(k)}</em><span>${l}<small>${on ? 'On' : 'Off'}</small></span>` : svg(k)}</button>`
    const sl = (k, c, v) => `<div class="sl" data-v="${v}"><svg class="f" viewBox="0 0 100 100" preserveAspectRatio="none"><path/></svg><svg class="i" viewBox="0 0 24 24" fill="${c}"><path d="${G[k]}"/></svg></div>`
    this.el = $h(`<div class="phone" role="img" aria-label="A phone showing SmoothNX Launcher"><div class="screen">
<div class="wall"></div><div class="layer"><div class="pages">
<div class="page b"><div class="w2" style="top:4em"><b>${T}</b><small>${D}</small></div><div class="w2 bat" style="top:16.5em"><b>82%<small>On battery</small></b><u></u></div><div class="grid" style="top:26.5em">${[17, 18, 19, 8, 14, 10, 7, 3].map((i) => ic(APPS[i], i) + `<span>${APPS[i][0]}</span></button>`).join('')}</div></div>
<div class="page a"><div class="clockbig"></div><div class="widget"><b>${T}</b><small>${D}</small><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="rgba(255,255,255,.14)"/><g stroke="currentColor" stroke-linecap="round" fill="none">${[...Array(12)].map((_, i) => `<path stroke-width="2" d="M${ang(i * 30, 38)}L${ang(i * 30, 43)}"/>`).join('')}<path stroke-width="5" d="M50 50L${ang(hh * 30 + mm / 2, 22)}"/><path stroke-width="4" d="M50 50L${ang(mm * 6, 34)}"/><path stroke="#ff9f0a" stroke-width="2" d="M50 50L${ang(20, 38)}"/></g></svg></div>
<div class="grid">${grid}<button class="ic x4" tabindex="-1" aria-label="Tools"><div class="tile folder"><i style="background:#ec8442"></i><i style="background:#7d8b3f"></i><i style="background:#f2557c"></i></div><span>Tools</span></button></div></div>
</div><div class="dock"><div class="pane"></div><div class="row">${APPS.slice(15).map((a, i) => ic(a, 15 + i) + `<div class="tile ref" style="--c:linear-gradient(145deg,${a[2]},${a[3]})">${svg(a[1])}</div><i class="mm"></i></button>`).join('')}</div></div></div>
<canvas class="fx"></canvas><div class="app"><div class="appin"></div><i class="shine"></i></div>
<div class="ov cc"><div class="mv">${g('wifi','Wi-Fi',1,1)}${g('bt','Bluetooth',1,1)}${g('torch','Flashlight',0,1,'#ff9f0a')}${g('bell','Silent Mode',0,1,'#ff3b30')}${g('air','Airplane mode')}${g('rot','Rotation lock')}${sl('sun','#ff9f0a',80)}${sl('vol','#0a84ff',55)}${g('moon','Do Not Disturb')}${g('loc','Location',1)}${g('cast','Cast')}${g('gear','Settings')}<button class="g w home" tabindex="-1"><em>${svg('home')}</em><span>Home</span></button>${g('cam','Camera')}${g('calc','Calculator')}${g('clock','Timer')}${g('rec','Screen recorder')}</div></div>
<div class="ov np"><div class="mv"></div></div><div class="ov drawer"></div>
<div class="lock"><b>${String(n.getHours()).padStart(2, '0')}<br>${String(mm).padStart(2, '0')}</b><small>${D}</small></div>
<button class="cap" tabindex="-1" aria-label="Live capsule"><div class="s"><span></span><i class="eq"><i></i><i></i><i></i></i></div><div class="l"></div></button>
<div class="bar"><span>${T}</span><i></i></div><button class="hbar" tabindex="-1" aria-label="Home"></button><div class="toast"><span></span></div><div class="flash"></div><div class="off"></div></div></div>`)
    host.append(this.el); this.q = (s) => this.el.querySelector(s); this.qa = (s) => [...this.el.querySelectorAll(s)]
    this.fillNotes(); this.wire(); this.draw()
  }
  em() { return parseFloat(getComputedStyle(this.el).fontSize) }
  set(k, v) { if (this.s.clock !== 'Off' && k === 'theme') this.s.clock = 'Off'; this.s[k] = v; if (k === 'theme') this.s.wall = null; this.draw(); return this }
  draw() {
    const s = this.s, e = this.el, r = e.style, L = this.q('.layer')
    e.classList.toggle('light', s.light && !s.black); e.classList.toggle('black', s.black); e.classList.toggle('deep', !!s.wall && !/shapes|spheres|misty|soft_sunrise|clear_day/.test(s.wall))
    this.q('.wall').style.background = s.wall ? `url(${BASE}wall/${s.wall}.webp) center/cover` : themeBg(s.theme, s.light)
    r.setProperty('--rad', SHAPES[s.shape]); r.setProperty('--k', s.size / 100); r.setProperty('--ff', FONTS[s.font]); r.setProperty('--dep', s.depth / 25)
    L.classList.toggle('d3', s.depth > 0)
    const d = this.q('.dock'), p = this.q('.dock .pane'), key = s.dock.toLowerCase(), tex = ['mist','satin','ice','rain','water','drops'].includes(key)
    d.className = 'dock ' + (key === 'mini mirror' ? 'mini' : key); d.style.transform = `scale(${s.dockSize / 100})`; p.className = 'pane' + (tex ? ' tex' : '')
    p.style.cssText = tex ? `background-image:url(${BASE}img/dock-${key}.jpg)` : key === 'tinted' ? `background:color-mix(in srgb,${THEMES[s.theme].a} 48%,transparent)` : ''
    const pk = packs(THEMES[s.theme].a)[s.pack] || ((a) => [`linear-gradient(145deg,${a[2]},${a[3]})`,'#fff'])
    this.qa('.ic[data-app] .tile').forEach((t) => { const c = pk(APPS[t.parentNode.dataset.app]); t.style.setProperty('--c', c[0]); t.style.setProperty('--g', c[1]) })
    const big = s.clock !== 'Off'; L.classList.toggle('big', big); this.q('.clockbig').innerHTML = big ? bigClock(s.clock, s.black) : ''
    this.onlook && this.onlook(s)
  }
  // stop whatever is playing and put the phone back on its home page
  reset() {
    this.tok++; cancelAnimationFrame(this.raf); this.qa('*').forEach((n) => n.getAnimations && n.getAnimations().forEach((a) => a instanceof CSSAnimation || a instanceof CSSTransition || a.cancel()))
    this.qa('.fing').forEach((f) => f.remove()); this.qa('.ov,.cap,.toast,.off').forEach((n) => n.classList.remove('on', 'open')); this.qa('.ov .mv').forEach((m) => m.style.transform = '')
    this.q('.app').style.display = this.q('.lock').style.display = 'none'; this.open = null; this.el.classList.remove('fold'); this.q('.layer').classList.remove('badges'); this.q('.bar').classList.remove('chg')
    this.qa('.page').forEach((p) => p.style.cssText = ''); this.qa('.ic').forEach((i) => i.style.visibility = ''); const c = this.q('canvas'); c.width = c.width; c.style.boxShadow = ''
    return this.tok
  }
  run(ms, f) { return new Promise((r) => { const t = this.tok, a = performance.now(), step = (n) => { if (t !== this.tok) return; const p = cl((n - a) / ms); f(p); p < 1 ? this.raf = requestAnimationFrame(step) : r() }; this.raf = requestAnimationFrame(step) }) }
  toast(t) { const e = this.q('.toast'); e.firstChild.textContent = t; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), 1700) }
  async play(name, arg) { const t = this.reset(); this.live = (async () => { await this['do_' + name](arg, () => t === this.tok) })(); return this.live }
  // ---- apps opening and closing
  frame(style, p, r, W, H, closing) {
    const a = this.q('.app'), S = a.style, inn = a.firstChild, rad = r.w * (parseFloat(SHAPES[this.s.shape]) / 100 || .3)
    const box = (x, y, w, h, R) => { S.left = x + 'px'; S.top = y + 'px'; S.width = w + 'px'; S.height = h + 'px'; S.borderRadius = R + 'px' }
    S.transform = S.clipPath = S.filter = ''; S.opacity = 1; a.lastChild.style.display = 'none'; inn.style.transform = ''
    const nat = () => box(lerp(r.x, 0, p), lerp(r.y, 0, p), lerp(r.w, W, p), lerp(r.h, H, p), lerp(rad, r.w * .75, p))
    const poly = (pts) => { S.clipPath = 'polygon(' + pts.map((q) => q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px').join() + ')' }
    if (style === 'Natural') nat()
    else if (style === 'Spin') { nat(); S.transform = `rotate(${(1 - p) * (closing ? -360 : 360)}deg)` }
    else if (style === 'Soft square') { const side = lerp(r.w, H * 1.12, p), cx = lerp(r.x + r.w / 2, W / 2, p), cy = lerp(r.y + r.h / 2, H / 2, p); box(cx - side / 2, cy - side / 2, side, side, side * .24) }
    else if (style === 'Spread') { const side = lerp(r.w, Math.hypot(W, H) * 1.05, p), cx = lerp(r.x + r.w / 2, W / 2, sm(p)), cy = lerp(r.y + r.h / 2, H / 2, sm(p)); box(cx - side / 2, cy - side / 2, side, side, side); a.lastChild.style.display = 'block' }
    else if (style === 'TV off') { if (!closing) nat(); else { box(0, 0, W, H, r.w * .5); const v = 1 - p; S.transform = v < .6 ? `scale(${1 - v * .12},${Math.max(.008, 1 - sm(v / .6))})` : `scale(${Math.max(0, .93 * (1 - sm((v - .6) / .4)))},.008)`; S.filter = `brightness(${1 + v * 3})` } }
    else if (style === 'Liquid') { box(0, 0, W, H, 0); const x = lerp(r.x, 0, p), y = lerp(r.y, 0, p), w = lerp(r.w, W, p), h = lerp(r.h, H, p), am = Math.sin(Math.PI * p) * r.w * .34, ph = p * 9, P = []; const N = 14, ed = (i) => Math.sin(Math.PI * i / N), wv = (k) => Math.sin(k * 7 + ph) * am * .6 + Math.sin(k * 3 - ph * 1.3) * am * .5, c = Math.min(w, h) * .16 * (1 - p)
      const cn = (X, Y, a0) => { for (let i = 0; i <= 5; i++) { const g = (a0 + i * 18) * Math.PI / 180; P.push([X + Math.cos(g) * c, Y + Math.sin(g) * c]) } }
      cn(x + c, y + c, 180); for (let i = 1; i < N; i++) P.push([x + w * i / N, y + wv(i / N) * ed(i)]); cn(x + w - c, y + c, 270); for (let i = 1; i < N; i++) P.push([x + w + wv(i / N + 1) * ed(i), y + h * i / N]); cn(x + w - c, y + h - c, 0); for (let i = 1; i < N; i++) P.push([x + w - w * i / N, y + h + wv(i / N + 2) * ed(i)]); cn(x + c, y + h - c, 90); for (let i = 1; i < N; i++) P.push([x + wv(i / N + 3) * ed(i), y + h - h * i / N]); poly(P)
      inn.style.transform = `translate(${x + w / 2 - W / 2}px,${y + h / 2 - H / 2}px) scale(${lerp(.42, 1, p)})` }
    else if (style === 'Genie') { box(0, 0, W, H, 0); const q = 1 - p, tx = r.x + r.w / 2, ty = r.y + r.h / 2, Lf = [], Rt = [], N = 36; for (let i = 0; i <= N; i++) { const y = H * i / N, d = Math.abs(y - ty) / Math.max(ty, H - ty), wq = sm(q * 2.1 - d * .75), yq = sm(q * 1.9 - (1 - d) * 0 - .75 - d * .150), cx = lerp(W / 2, tx, wq), hw = lerp(W / 2, r.w * .42, wq), Y = lerp(y, ty + (i / N - .5) * r.h, yq); Lf.push([cx - hw, Y]); Rt.unshift([cx + hw, Y]) } poly(Lf.concat(Rt)); S.opacity = q > .94 ? (1 - q) / .06 : 1 }
  }
  async openApp(i, style, ok = () => true) {
    const btn = this.q(`.page.a .ic[data-app="${i}"],.dock .ic[data-app="${i}"]`); if (!btn) return
    const scr = this.q('.screen').getBoundingClientRect(), b = btn.querySelector('.tile').getBoundingClientRect(), k = this.q('.screen').offsetWidth / scr.width, W = scr.width * k, H = scr.height * k, r = {x:(b.x - scr.x) * k, y:(b.y - scr.y) * k, w:b.width * k, h:b.height * k}, a = this.q('.app'), d = APPS[i]
    a.style.background = `linear-gradient(160deg,${d[2]},${d[3]})`; a.firstChild.innerHTML = svg(d[1]) + '<div class="rows"><i></i><i></i></div>'; a.style.display = 'grid'; btn.style.visibility = 'hidden'
    this.open = {btn, r, W, H, style}; const rows = a.querySelector('.rows')
    await this.run(style === 'Liquid' ? 800 : 620, (p) => { const e = style === 'Genie' ? sm(p) : 1 - Math.pow(1 - p, 3.5); this.frame(style, e, r, W, H, false); rows.style.opacity = cl(p * 3 - 2) })
  }
  async closeApp() { const o = this.open; if (!o) return; const rows = this.q('.app .rows'); await this.run(o.style === 'Genie' ? 900 : o.style === 'Liquid' ? 850 : 680, (p) => { const e = o.style === 'TV off' ? p : sm(p); rows.style.opacity = 1 - p * 4; this.frame(o.style, 1 - e, o.r, o.W, o.H, true) }); this.q('.app').style.display = 'none'; o.btn.style.visibility = ''; this.open = null; o.btn.animate([{transform:'scale(1.150)'},{transform:'scale(.94)'},{transform:'none'}], {duration:320, easing:'ease-out'}) }
  async do_app(style, ok) { this.s.motion = style; if (this.s.clock !== 'Off') this.set('clock', 'Off'); await this.openApp(style === 'Genie' ? 19 : 2, style); await wait(700); if (ok()) await this.closeApp() }
  // ---- page swipes
  pageAt(st, p) {
    const a = this.q('.page.a').style, b = this.q('.page.b').style; b.visibility = 'visible'; a.zIndex = 2; b.zIndex = 1
    if (st === 'Slide') { a.transform = `translateX(${-100 * p}%)`; b.transform = `translateX(${100 - 100 * p}%)` }
    if (st === 'Book') { a.transformOrigin = '0 50%'; a.transform = `rotateY(${-112 * p}deg)`; a.opacity = p > .85 ? (1 - p) / .15 : 1; b.transform = `translateX(${8 - 8 * p}%)`; b.opacity = .1 + .9 * p }
    if (st === 'Cube') { a.transformOrigin = '100% 50%'; b.transformOrigin = '0 50%'; a.transform = `translateX(${-100 * p}%) rotateY(${-90 * p}deg)`; b.transform = `translateX(${100 - 100 * p}%) rotateY(${90 - 90 * p}deg)` }
    if (st === 'Depth') { b.zIndex = 3; a.transform = `scale(${1 - .2 * p})`; a.opacity = 1 - p; b.transform = `translateX(${100 - 100 * p}%)` }
    if (st === 'Carousel') { a.transform = `translateX(${-104 * p}%) rotateY(${42 * p}deg) scale(${1 - .14 * p})`; b.transform = `translateX(${104 - 104 * p}%) rotateY(${-42 + 42 * p}deg) scale(${.86 + .14 * p})` }
  }
  async do_swipe(st, ok) { this.s.swipe = st; await this.run(950, (p) => this.pageAt(st, sm(p))); await wait(700); if (!ok()) return; await this.run(950, (p) => this.pageAt(st, 1 - sm(p))); this.qa('.page').forEach((p) => p.style.cssText = '') }
  // ---- unlocking
  async do_unlock(st, ok) {
    const l = this.q('.lock'), E = this.em(); l.style.display = 'block'; await wait(650); if (!ok()) return
    const scr = this.q('.screen').getBoundingClientRect(), its = [this.q('.page.a .widget'), ...this.qa('.page.a .ic'), ...this.qa('.dock .ic'), this.q('.dock .pane')], cx = scr.x + scr.width / 2, cy = scr.y + scr.height / 2
    l.animate([{opacity:1},{opacity:0}], {duration:st === 'None' ? 60 : 260, fill:'none'}).finished.then(() => { if (ok()) l.style.display = 'none' }, () => {})
    if (st === 'None') return
    if (st === 'Zoom out') return void this.q('.layer').animate([{transform:'scale(1.9)',opacity:0},{transform:'none',opacity:1}], {duration:800, easing:'cubic-bezier(.15,.9,.3,1)'})
    if (st === 'Book') { this.q('.layer').style.transformOrigin = '0 50%'; return void this.q('.layer').animate([{transform:'perspective(90em) rotateY(-88deg)'},{transform:'perspective(90em) rotateY(0)'}], {duration:900, easing:'cubic-bezier(.2,.9,.3,1)'}) }
    its.forEach((n, i) => { const b = n.getBoundingClientRect(), dx = b.x + b.width / 2 - cx, dy = b.y + b.height / 2 - cy, dist = Math.hypot(dx, dy) / E
      if (st === 'Rush in') n.animate([{transform:`translate(${dx * 2.2}px,${dy * 2.2}px) scale(4)`,opacity:0},{opacity:1,offset:.5},{transform:'none',opacity:1}], {duration:720, delay:dist * 14, easing:'cubic-bezier(.12,.9,.25,1)', fill:'backwards'})
      if (st === 'Falling apps') n.animate([{transform:`translateY(${-66 * E}px) rotate(${i % 2 ? 14 : -14}deg)`,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'none',offset:.62,easing:'ease-out'},{transform:`translateY(${-1.6 * E}px)`,offset:.78,easing:'ease-in'},{transform:'none'}], {duration:900, delay:(its.length - i) * 32, fill:'backwards'})
      if (st === 'Grow') n.animate([{transform:'scale(0)'},{transform:'scale(1.120)',offset:.7},{transform:'none'}], {duration:560, delay:i * 24, easing:'ease-out', fill:'backwards'}) })
  }
  // ---- charging
  async do_charge(st, ok) {
    if (st === 'Off') { this.toast('No animation when you plug in'); return }
    const c = this.q('canvas'), x = c.getContext('2d'), W = c.width = c.offsetWidth * 2, H = c.height = c.offsetHeight * 2, u = W / 28, bx = W - 3.6 * u, by = 1.6 * u, blob = (X, Y, R, col) => { const g = x.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, '#fff'); g.addColorStop(.22, col); g.addColorStop(1, 'rgba(40,200,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill() }
    const N = 46, P = [...Array(N)].map((_, i) => ({a:i * 2.399, r:.5 + (i * 37 % 100) / 100, o:(i * 53 % 100) / 100})); this.q('.bar').classList.add('chg')
    await this.run(4200, (p) => { x.clearRect(0, 0, W, H); const fade = cl(p * 6) * cl((1 - p) * 5), T = p * 4.2; x.globalAlpha = fade
      if (st === 'Edge glow') { x.globalAlpha = fade * (.72 + .28 * Math.sin(T * 5)); for (const [a, b, X, Y, w, h] of [[0,0,0,0,3.4*u,H],[W,0,W,0,-3.4*u,H]]) { const g = x.createLinearGradient(X, 0, X + w, 0); g.addColorStop(0, 'rgba(90,200,255,.95)'); g.addColorStop(1, 'rgba(60,150,255,0)'); x.fillStyle = g; x.fillRect(X, Y, w, h) } for (const [Y, h] of [[0,3.4*u],[H,-3.4*u]]) { const g = x.createLinearGradient(0, Y, 0, Y + h); g.addColorStop(0, 'rgba(90,200,255,.95)'); g.addColorStop(1, 'rgba(60,150,255,0)'); x.fillStyle = g; x.fillRect(0, Y, W, h) } }
      const beam = (q) => { const X = (t) => (1 - t) ** 2 * W / 2 + 2 * t * (1 - t) * W * .02 + t * t * bx, Y = (t) => (1 - t) ** 2 * H * .97 + 2 * t * (1 - t) * H * .45 + t * t * by; for (let i = 16; i >= 0; i--) { const t = cl(q - i * .012); x.globalAlpha = fade * (1 - i / 17) * .8; blob(X(t), Y(t), (2.7 - i * .1) * u, 'rgba(70,225,255,.9)') } x.globalAlpha = fade }
      if (st === 'Energy beam') { const q = (p * 2) % 1; q < .7 ? beam(sm(q / .7)) : (x.globalAlpha = (1 - q) / .3, blob(bx, by, (3 + (q - .7) * 22) * u, 'rgba(70,225,255,.9)')) }
      if (st === 'Energy core') { const cy = H * .52, g = sm(p * 1.9); P.forEach((m) => { const k = ((m.o + T * .55) % 1), R = (1 - k) * 15 * u * m.r + 1.2 * u; x.globalAlpha = fade * k; blob(W / 2 + Math.cos(m.a + T) * R, cy + Math.sin(m.a + T) * R * 1.250, .75 * u, 'rgba(70,225,255,.9)') }); x.globalAlpha = fade; blob(W / 2, cy, (2 + g * 4 + Math.sin(T * 9) * .4) * u, 'rgba(60,215,255,.85)') }
      if (st === 'Energy pool') { const lv = sm(p * 1.3) * 7 * u; P.slice(0, 26).forEach((m) => { const k = (m.o + T * .5) % 1, X = (m.a * 131 % 100) / 100 * W, Y = k * (H - lv); x.globalAlpha = fade * .9; const g = x.createLinearGradient(X, Y - 5 * u, X, Y); g.addColorStop(0, 'rgba(90,220,255,0)'); g.addColorStop(1, 'rgba(150,240,255,.9)'); x.strokeStyle = g; x.lineWidth = .25 * u; x.beginPath(); x.moveTo(X, Y - 5 * u); x.lineTo(X, Y); x.stroke(); blob(X, Y, .7 * u, 'rgba(70,225,255,.9)') }); x.globalAlpha = fade; const g = x.createRadialGradient(W / 2, H + 2 * u, 0, W / 2, H + 2 * u, 17 * u); g.addColorStop(0, '#dffaff'); g.addColorStop(.4, 'rgba(50,190,240,.9)'); g.addColorStop(1, 'rgba(20,110,220,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(W / 2, H, 15 * u, lv + Math.sin(T * 4) * .4 * u, 0, 0, 7); x.fill() } })
    if (ok()) { x.clearRect(0, 0, W, H); this.q('.bar').classList.remove('chg') }
  }
  // ---- panels
  fillNotes() { this.q('.np .mv').innerHTML = '<h4>Notifications<button tabindex="-1">Clear all</button></h4><div class="nt"><b>Paper Boats</b><p>Sample Trio</p><u></u></div><div class="nt"><small>Messages, now</small><b>Maya</b><p>Running five minutes late, order me a coffee?</p></div><div class="nt"><small>Calendar, 10m</small><b>Lunch</b><p>1:00 pm, the new place by the river</p></div>' }
  async finger(n, from, to, ms = 520) { const fs = [...Array(n)].map((_, i) => { const f = $h('<i class="fing"></i>'); this.q('.screen').append(f); f.style.left = `calc(${from[0]}% + ${(i - (n - 1) / 2) * 4.4}em)`; f.style.top = from[1] + '%'; const E = this.em(), s = this.q('.screen'); f.animate([{opacity:0,transform:'scale(1.5)'},{opacity:1,transform:'none',offset:.2},{opacity:1,transform:`translate(${(to[0] - from[0]) / 100 * s.offsetWidth}px,${(to[1] - from[1]) / 100 * s.offsetHeight}px)`,offset:.85},{opacity:0,transform:`translate(${(to[0] - from[0]) / 100 * s.offsetWidth}px,${(to[1] - from[1]) / 100 * s.offsetHeight}px)`}], {duration:ms, easing:'ease-in-out'}); return f }); await wait(ms * .7); setTimeout(() => fs.forEach((f) => f.remove()), ms) }
  async do_panel(w, ok) {
    const cc = this.q('.cc'), np = this.q('.np'), up = async (o, x) => { o.firstChild.style.transition = 'none'; o.firstChild.style.transform = x || 'translateY(-14%) scale(.94)'; o.offsetWidth; o.firstChild.style.transition = ''; o.classList.add('on'); o.firstChild.style.transform = '' }
    if (w === 'Phone panel') { await this.finger(1, [50, 22], [50, 60]); if (ok()) this.toast("Opens your phone's own panel"); return }
    if (w === 'Notifications') { this.fillNotes(); await this.finger(1, [24, 22], [24, 60]); if (ok()) up(np); return }
    await this.finger(1, [76, 22], [76, 60]); if (!ok()) return; up(cc); this.sliders()
    if (w === 'Sliders') { await wait(500); for (const [i, v] of [[0, 25], [1, 88], [0, 78], [1, 40]]) { if (!ok()) return; this.slide(this.qa('.sl')[i], v); await wait(850) } }
    if (w === 'Between') { this.fillNotes(); await wait(900); if (!ok()) return; await this.finger(1, [25, 62], [75, 62]); if (!ok()) return; cc.firstChild.style.transform = 'translateX(115%)'; cc.classList.remove('on'); up(np, 'translateX(-115%)'); await wait(1300); if (!ok()) return; await this.finger(1, [75, 80], [25, 80]); if (!ok()) return; np.firstChild.style.transform = 'translateX(-115%)'; np.classList.remove('on'); cc.firstChild.style.transform = ''; cc.classList.add('on') }
  }
  sliders() { this.qa('.sl').forEach((s) => this.paint(s, +s.dataset.v, 0)) }
  paint(s, v, b) { const y = 100 - v; s.querySelector('path').setAttribute('d', `M0 101V${y}Q50 ${y - b * 2} 100 ${y}V101Z`) }
  // the fill follows the finger and its surface sloshes, then settles flat
  slide(s, to) { s.goal = Math.max(0, Math.min(100, to)); if (s.on) return; s.on = true; s.pos ??= +s.dataset.v; s.v ??= 0; s.b ??= 0; s.bv ??= 0
    const step = () => { s.v += (s.goal - s.pos) * .045; s.v *= .78; s.pos += s.v; s.bv += s.v * .28 - s.b * .11; s.bv *= .93; s.b += s.bv; s.b = Math.max(-14, Math.min(14, s.b)); this.paint(s, s.pos, s.b); s.style.transform = `scaleY(${1 + Math.abs(s.v) * .006})`
      if (Math.abs(s.v) + Math.abs(s.b) + Math.abs(s.bv) + Math.abs(s.goal - s.pos) > .08) requestAnimationFrame(step); else { s.on = false; s.dataset.v = s.pos; s.style.transform = ''; this.paint(s, s.pos, 0) } }; step() }
  // ---- everything else
  tiles(l) { return l.map((i) => `<div class="tile" style="${this.qa(`.ic[data-app="${i}"] .tile`)[0].style.cssText}">${svg(APPS[i][1])}</div>`).join('') }
  async do_drawer(k, ok) { const d = this.q('.drawer'); if (k === 'No app drawer') { await this.do_swipe('Slide', ok); return }
    const az = APPS.map((a, i) => i).sort((a, b) => APPS[a][0] < APPS[b][0] ? -1 : 1); d.innerHTML = '<div class="find"><span>Search apps</span></div>' + (k === 'Categories' ? '<div class="cat">' + [['Communication',[15,16,9,4]],['Entertainment',[6,14]],['Music and audio',[19]],['Photos and camera',[3,18]],['Productivity',[1,10,13,5]],['Shopping and food',[12]],['Travel and maps',[7]],['Books',[0]],['Tools',[2,11,17]]].map((c) => `<section><div>${this.tiles(c[1])}</div><span>${c[0]}</span></section>`).join('') + '</div>' : `<div class="az">${az.map((i) => `<div class="ic">${this.tiles([i])}<span>${APPS[i][0]}</span></div>`).join('')}</div>`)
    await this.finger(1, [50, 80], [50, 42]); if (ok()) d.classList.add('on') }
  async do_gesture(k, ok) {
    if (k === 'home') { await this.openApp(9, this.s.motion); await wait(350); if (!ok()) return; await this.finger(1, [50, 98], [50, 62]); if (ok()) await this.closeApp() }
    if (k === 'search') { await this.finger(2, [50, 74], [50, 38]); if (ok()) { await this.do_drawer.call({...this, q:this.q, qa:this.qa, tiles:this.tiles, finger:async () => {}}, 'A to Z', ok); this.q('.drawer .find').style.boxShadow = '0 0 0 .2em #5e8bff' } }
    if (k === 'torch') { await this.finger(2, [50, 26], [50, 62]); if (ok()) { this.toast('Torch on'); this.q('.flash').animate([{opacity:0},{opacity:.35},{opacity:0}], 700) } }
    if (k === 'shot') { await this.finger(3, [50, 26], [50, 62]); if (ok()) { this.q('.flash').animate([{opacity:0},{opacity:.95},{opacity:0}], 420); this.toast('Screenshot saved by your phone') } }
    if (k === 'web') { await this.finger(3, [50, 74], [50, 38]); if (ok()) this.toast('Web search') }
    if (k === 'sleep') { for (let i = 0; i < 2; i++) { await this.finger(1, [50, 80], [50, 80], 260); await wait(60) } if (!ok()) return; this.q('.off').classList.add('on'); await wait(1300); if (ok()) this.q('.off').classList.remove('on') }
  }
  async do_badges(k, ok) { await wait(150); this.q('.layer').classList.add('badges') }
  async do_capsule(k, ok) { const c = this.q('.cap'), m = k === 'music'; c.querySelector('.s span').textContent = m ? 'Paper Boats' : 'Timer 4:59'; c.querySelector('.eq').style.display = m ? '' : 'none'; c.querySelector('.l').innerHTML = m ? '<b>Paper Boats</b><small>Sample Trio</small><u></u><span>◂◂ ❙❙ ▸▸</span>' : '<small>Timer</small><b style="font-size:3.600em;font-weight:300">4:59</b><u></u>'
    await wait(150); if (!ok()) return; c.classList.add('on'); await wait(1400); if (!ok()) return; c.classList.add('open'); await wait(2600); if (ok()) c.classList.remove('open') }
  async do_fold() { await wait(50); this.el.classList.add('fold') }
  async do_home() {}
  wire() {
    this.el.addEventListener('click', async (e) => { const t = e.target, b = t.closest('.page.a .ic[data-app],.dock .ic[data-app]')
      if (t.closest('.hbar')) { if (this.open) { const o = this.open; this.tok++; cancelAnimationFrame(this.raf); this.open = o; this.closeApp() } else this.reset() }
      else if (t.closest('.cap')) t.closest('.cap').classList.toggle('open')
      else if (t.closest('.np h4 button')) this.qa('.nt').forEach((n, i) => n.animate([{},{transform:'translateX(110%)',opacity:0}], {duration:300, delay:i * 70, fill:'forwards'}))
      else if (t.closest('.g')) { const g = t.closest('.g'); if (g.classList.contains('home')) return; g.classList.toggle('on'); const s = g.querySelector('small'); if (s) s.textContent = g.classList.contains('on') ? 'On' : 'Off'; g.querySelector('svg').animate([{transform:'scale(.6) rotate(-20deg)'},{transform:'scale(1.150) rotate(6deg)'},{transform:'none'}], 380) }
      else if (b && !this.open && !this.q('.ov.on')) { this.reset(); this.openApp(+b.dataset.app, this.s.motion) } })
    this.el.addEventListener('pointerdown', (e) => { const s = e.target.closest('.sl'), n = e.target.closest('.nt')
      if (s) { this.tok++; s.setPointerCapture(e.pointerId); const mv = (v) => { const b = s.getBoundingClientRect(); this.slide(s, 100 - (v.clientY - b.y) / b.height * 100) }; mv(e); s.onpointermove = mv; s.onpointerup = s.onpointercancel = () => s.onpointermove = null }
      if (n) { const x0 = e.clientX; n.setPointerCapture(e.pointerId); n.onpointermove = (v) => n.style.transform = `translateX(${v.clientX - x0}px)`; n.onpointercancel = () => { n.onpointermove = null; n.style.transform = '' }; n.onpointerup = (v) => { n.onpointermove = null; const d = v.clientX - x0; if (Math.abs(d) > n.offsetWidth * .3) n.animate([{},{transform:`translateX(${Math.sign(d) * 130}%)`,opacity:0}], 220).onfinish = () => n.remove(); else n.style.transform = '' } } })
  }
}
window.Phone = Phone; window.THEMES = THEMES; window.themeBg = themeBg; window.SHAPES = SHAPES; window.FONTS = FONTS; window.bigClock = bigClock; window.wait = wait
