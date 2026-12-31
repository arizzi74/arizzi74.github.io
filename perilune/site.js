'use strict'

const one = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const touchLayout = matchMedia('(max-width:720px),(max-aspect-ratio:4/5) and (max-width:1050px)')
const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)')
const dataSaver = navigator.connection?.saveData
const hero = one('#overview')
const nav = one('#nav')
const menu = one('#nav-toggle')
const viewer = one('#viewer')
const filmFrame = one('#media')
const notice = one('#media-error')

function setMenu(open) {
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu')
  menu.querySelector('use').setAttribute('href',open ? '#cross' : '#menu')
}
menu.addEventListener('click',event=>{
  const open=!nav.classList.contains('open')
  setMenu(open)
  if (open && event.detail===0) nav.querySelector('a').focus()
})
document.addEventListener('click',event=>{
  if (!menu.contains(event.target) && nav.classList.contains('open')) setMenu(false)
})
document.addEventListener('focusin',event=>{
  if (!event.target.closest('.masthead') && nav.classList.contains('open')) setMenu(false)
})
touchLayout.addEventListener('change',()=>setMenu(false))
document.addEventListener('keydown',event=>{
  if (event.key==='Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})

// All navigation, screenshots and links remain usable without video playback.
const motion = one('#motion')
const loop = one('#orbit-loop')
const vistas = all('.vista')
const thumbs = all('.thumbnails button')
const orbitLink = one('#scene-link')
let scene = 0
let visible = false
let wantsMotion = !reducedMotion.matches && !dataSaver
let videoOK = Boolean(loop.canPlayType('video/mp4'))
let sceneRequest = 0

function motionControl(playing) {
  motion.setAttribute('aria-label',playing ? 'Pause background video' : 'Play background video')
  motion.querySelector('use').setAttribute('href',playing ? '#pause' : '#play')
}
function playLoop() {
  motion.hidden = scene!==0 || !videoOK
  const show = videoOK && scene===0 && visible && !document.hidden && !viewer.open && wantsMotion
  if (!show) {
    loop.pause()
    if (scene!==0 || !videoOK) loop.classList.remove('playing')
    motionControl(false)
    return
  }
  if (!loop.getAttribute('src')) loop.src='films/orbit.mp4'
  loop.muted=true
  loop.play().catch(error=>{
    if (error.name==='AbortError') return
    wantsMotion=false
    loop.classList.remove('playing')
    motionControl(false)
  })
}
loop.addEventListener('playing',()=>{
  if (!scene && wantsMotion && !viewer.open) {
    loop.classList.add('playing')
    motionControl(true)
  } else playLoop()
})
loop.addEventListener('error',()=>{
  videoOK=false
  playLoop()
})
loop.addEventListener('pause',()=>motionControl(false))
motion.addEventListener('click',()=>{
  wantsMotion=loop.paused
  playLoop()
})
reducedMotion.addEventListener('change',()=>{
  wantsMotion=!reducedMotion.matches && !dataSaver
  playLoop()
})
if ('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    playLoop()
  },{threshold:0})
  observer.observe(hero)
} else {
  visible=true
  playLoop()
}
document.addEventListener('visibilitychange',playLoop)
window.addEventListener('pageshow',playLoop)

async function selectScene(index) {
  const request=++sceneRequest
  const next=(index+vistas.length)%vistas.length
  if (next===scene) return
  const image=vistas[next]
  if (!image.src) {
    const small=dataSaver || innerWidth*devicePixelRatio<1300
    image.src=small ? image.dataset.small : image.dataset.large
  }
  try {
    await image.decode()
  } catch {
    if (!image.naturalWidth) return
  }
  if (request!==sceneRequest) return
  vistas[scene].classList.remove('current')
  thumbs[scene].setAttribute('aria-pressed','false')
  scene=next
  hero.dataset.index=String(next)
  image.classList.add('current')
  thumbs[next].setAttribute('aria-pressed','true')
  const {ship,place,href}=thumbs[next].dataset
  one('#scene-ship').textContent=ship
  orbitLink.querySelector('span').textContent=place
  orbitLink.href='./play/'+href
  playLoop()
}
thumbs.forEach((thumb,i)=>{
  thumb.addEventListener('click',()=>selectScene(i))
  thumb.addEventListener('keydown',event=>{
    if (event.key!=='ArrowLeft' && event.key!=='ArrowRight') return
    event.preventDefault()
    const next=(i+(event.key==='ArrowRight' ? 1 : -1)+thumbs.length)%thumbs.length
    thumbs[next].focus()
    selectScene(next)
  })
})
function swipe(node,onSwipe) {
  let start
  node.addEventListener('touchstart',event=>{
    start=event.touches.length===1 && !event.target.closest('button,a,video') ? event.touches[0] : null
  },{passive:true})
  node.addEventListener('touchcancel',()=>{start=null})
  node.addEventListener('touchend',event=>{
    if (!start || !event.changedTouches.length) return
    const end=event.changedTouches[0]
    const dx=end.clientX-start.clientX
    const dy=end.clientY-start.clientY
    start=null
    if (Math.abs(dx)>48 && Math.abs(dx)>1.8*Math.abs(dy)) onSwipe(dx<0 ? 1 : -1)
  },{passive:true})
}
swipe(hero,delta=>selectScene(scene+delta))

const routes=all('.routes details')
const previews=all('.route-preview img')
const locations=['Starbase, Texas','Io, Jupiter system','Arrakis, open desert','Ergosphere']
const preview=one('.route-preview')
function showRoute(i) {
  routes.forEach((route,n)=>{
    route.open=n===i
    previews[n].classList.toggle('visible',n===i)
    previews[n].setAttribute('aria-hidden',String(n!==i))
  })
  const fly=routes[i].querySelector('a')
  preview.href=fly.href
  preview.setAttribute('aria-label',locations[i]+'. '+fly.textContent.trim())
  one('#route-caption').textContent=locations[i]
}
routes.forEach((route,i)=>{
  const summary=route.querySelector('summary')
  summary.addEventListener('click',event=>{
    event.preventDefault()
    // Opening a different panel should keep the selected title in view.
    const top=summary.getBoundingClientRect().top
    showRoute(i)
    if (touchLayout.matches && top<innerHeight && summary.getBoundingClientRect().top<6)
      summary.scrollIntoView({block:'center',behavior:'instant'})
  })
})
showRoute(0)

const films={
  trailer:{title:'Open Flight',track:'films/open-flight.en.vtt',fly:'?vehicle=asterion&start=earth'},
  wormsign:{title:'Wormsign',track:'films/wormsign.en.vtt',fly:'?journey=wormsign'},
  liftoff:{title:'Liftoff',track:'./play/liftoff.en.vtt',fly:'?launch=day',lite:'./play/liftoff-480.mp4'},
  beyond:{title:'Beyond',track:'./play/beyond.en.vtt',fly:'?vehicle=aurora&deep=andromeda',lite:'./play/beyond-480.mp4'},
  spacetime:{title:'Spacetime',track:'./play/spacetime.en.vtt',fly:'?spacetime=bridge&vehicle=lyra&at=0.623&pilot=1',lite:'./play/spacetime-480.mp4'}
}
const photos=all('.gallery > a')
const previous=one('#previous')
const next=one('#next')
let photo=-1
let returnFocus

function display(node,label,title,fly,action='Fly here') {
  notice.hidden=true
  notice.querySelector('a').href=node.src
  node.addEventListener('error',()=>{
    if (filmFrame.contains(node)) notice.hidden=false
  })
  one('#viewer-title').textContent=title
  one('#viewer-label').textContent=label
  one('#viewer-fly').href='./play/'+fly
  one('#viewer-fly span').textContent=action
  one('#gallery-arrows').hidden=photo<0
  filmFrame.replaceChildren(node)
  if (!viewer.open) {
    viewer.showModal()
    playLoop()
  }
}
function showPhoto(i) {
  photo=(i+photos.length)%photos.length
  const source=photos[photo]
  const image=new Image()
  image.alt=source.querySelector('img').alt
  image.src=source.href
  const label=source.querySelector('.micro').textContent+'  /  '+String(photo+1).padStart(2,'0')+' of '+photos.length
  display(image,label,source.querySelector('strong').textContent,source.dataset.fly,source.dataset.action)
}
function playFilm(source) {
  photo=-1
  const film=films[source.dataset.film]
  const video=document.createElement('video')
  video.playsInline=true
  video.controls=true
  video.preload='metadata'
  video.setAttribute('aria-label',film.title)
  const poster=source.querySelector('img')
  video.poster=poster?.src || vistas[0].currentSrc || vistas[0].src
  const track=document.createElement('track')
  track.label='English'
  track.kind='captions'
  track.srclang='en'
  track.src=film.track
  video.append(track)
  video.src=dataSaver && film.lite ? film.lite : source.href
  display(video,'Perilune  /  In-game film',film.title,film.fly)
  video.play().catch(()=>{ /* The browser's own Play control remains available. */ })
}
if (typeof viewer.showModal==='function') {
  for (const link of [...photos,...all('[data-film]')]) link.addEventListener('click',event=>{
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || event.button!==0) return
    event.preventDefault()
    returnFocus=link
    if (link.dataset.film) playFilm(link)
    else showPhoto(photos.indexOf(link))
  })
}
previous.addEventListener('click',()=>showPhoto(photo-1))
next.addEventListener('click',()=>showPhoto(photo+1))
swipe(filmFrame,delta=>{if (photo>=0) showPhoto(photo+delta)})
viewer.addEventListener('keydown',event=>{
  if (photo<0) return
  if (event.key==='ArrowLeft') showPhoto(photo-1)
  else if (event.key==='ArrowRight') showPhoto(photo+1)
  else return
  event.preventDefault()
})
one('#close').addEventListener('click',()=>viewer.close())
viewer.addEventListener('click',event=>{
  if (event.target!==viewer) return
  const bounds=viewer.getBoundingClientRect()
  if (event.clientX<bounds.left || event.clientX>bounds.right || event.clientY<bounds.top || event.clientY>bounds.bottom) viewer.close()
})
viewer.addEventListener('close',()=>{
  const video=filmFrame.querySelector('video')
  if (video) {
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
  filmFrame.replaceChildren()
  photo=-1
  returnFocus?.focus({preventScroll:true})
  playLoop()
})
window.addEventListener('pagehide',()=>{
  if (viewer.open) viewer.close()
  loop.pause()
})
