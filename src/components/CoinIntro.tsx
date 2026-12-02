import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'

// Split-and-merge intro: two big halves of an intro-only coin face (the CagLo wordmark engraved in the
// metal) swing shut like a pair of doors in the middle of the stage and merge into one coin. It rests,
// then glides and shrinks smoothly onto the hero coin, the CagLo face dissolving into the portrait on
// the way, so it arrives looking exactly like the real coin.
// index.html decides before first paint whether it plays (once per tab session, never with reduced
// motion) by adding two classes to <html>:
//   intro-hold  pauses the hero's light-up on its first frame (removed at ~1.6s, as the coin starts down)
//   intro-coin  hides the real hero coin and freezes its tilt (removed at the swap, once the coin has
//               landed (~2.7s) and the light-up has finished (~3.2s))
// Every way out (landing, skip, error, timeout, unmount) goes through finish(), which ends in the
// normal hero: classes removed, real coin visible, hero animations running, overlay gone.
//
// Performance: only transform, opacity and visibility are animated (the GPU composites those without
// repainting). Anything that appears is kept at opacity 0.001 rather than hidden beforehand, so the
// browser has already painted it (otherwise a fresh, uncached load can show half-drawn grey tiles).

const root = document.documentElement
const RIMS = 8 // edge layers per door, faking the metal's thickness
const RIM_GAP = 0.6 // cqi between layers
const DOOR_OPEN = 50 // deg; past ~50-60deg the stacked edge starts to show steps
// Timeline in ms: doors close, merge, pause, glide (release = when the hero light-up starts).
const T = { reveal: 300, merge: 1400, glide: 1800, land: 2700, release: 1600 }
const SMOOTH = 'cubic-bezier(0.65, 0, 0.35, 1)' // ease-in-out: gentle start, gentle arrival
const ASSET_WAIT = 1200 // ms; if the font and images take longer, skip rather than make anyone wait
const SAFETY = 5000 // ms; hard stop whatever happens (the swap waits for the 1.6s light-up)

let pendingCleanup: number | undefined // lets a StrictMode remount cancel the previous unmount's finish

function Heads() {
  return (
    <span className="intro-heads">
      Cag<span className="intro-heads-lo">Lo</span>
    </span>
  )
}

export default function CoinIntro() {
  const [active] = useState(() => root.classList.contains('intro-coin'))
  const [gone, setGone] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const coin = useRef<HTMLDivElement>(null)
  const halves = useRef<(HTMLDivElement | null)[]>([])
  const merged = useRef<HTMLSpanElement>(null)
  const heads = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!active) return
    clearTimeout(pendingCleanup)
    const anims: Animation[] = []
    const timers: number[] = []
    let done = false // finished for good
    let cancelled = false // this effect run was cleaned up (StrictMode remount or unmount)

    // swallowPress: the press that skipped must not reach what's under it, so the (now invisible)
    // stage stays in place to catch that gesture's click, then goes.
    function finish(swallowPress = false) {
      if (done) return
      done = true
      timers.forEach(clearTimeout)
      removeEventListener('keydown', onKey, true)
      removeEventListener('wheel', onWheel)
      removeEventListener('resize', onResize)
      root.classList.remove('intro-hold', 'intro-coin')
      const s = stage.current
      if (swallowPress && s) {
        anims.forEach((a) => a.cancel())
        if (coin.current) coin.current.style.display = 'none'
        s.style.opacity = '0'
        const end = () => setGone(true)
        s.addEventListener('click', end, { once: true })
        setTimeout(end, 500) // no click follows a drag
        return
      }
      // The real coin was hidden, so it isn't painted yet: keep the (identical) intro coin on top, as it
      // is, for two more frames while it paints underneath; only then stop the animations (stopping
      // resets the intro coin to its invisible starting state).
      // A background tab draws no frames, so a 100ms timer backs up the two-frame wait.
      let cleared = false
      const clear = () => {
        if (cleared) return
        cleared = true
        anims.forEach((a) => a.cancel())
        setGone(true)
      }
      requestAnimationFrame(() => requestAnimationFrame(clear))
      setTimeout(clear, 100)
    }

    function onPress(e: PointerEvent) {
      e.preventDefault()
      finish(true)
    }
    function onKey(e: KeyboardEvent) {
      // Activation and scroll keys only end the intro; Tab and shortcuts keep their normal job.
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') e.preventDefault()
      finish()
    }
    const onWheel = () => finish()
    const onResize = () => finish() // the measured landing spot would be stale
    const stageEl = stage.current
    stageEl?.addEventListener('pointerdown', onPress)
    addEventListener('keydown', onKey, true)
    addEventListener('wheel', onWheel, { passive: true })
    addEventListener('resize', onResize)
    timers.push(setTimeout(() => finish(), SAFETY))

    async function run() {
      const target = document.querySelector('.coin-tilt .coin')
      const s = stage.current, c = coin.current, [l, r] = halves.current, mg = merged.current, hd = heads.current
      if (!target || !s || !c || !l || !r || !mg || !hd) return finish()
      // The hero coin is sized in em, so it has its final size only once the fonts are in; the intro coin
      // needs its lettering font and the portrait decoded too. Slower than ASSET_WAIT: skip the intro.
      const images = [...c.querySelectorAll('img'), ...target.querySelectorAll('img')]
      await Promise.race([
        Promise.all([
          document.fonts.load('400 1em Newsreader'),
          document.fonts.ready,
          ...images.map((img) => img.decode().catch(() => {})),
        ]),
        new Promise((_, reject) => setTimeout(() => reject(new Error('assets')), ASSET_WAIT)),
      ])
      if (done || cancelled) return
      if (scrollY > 0) return finish()

      // The final frame is the real coin; the big centred coin before it is an offset from it.
      const box = target.getBoundingClientRect()
      const size = box.width
      const fits = box.top >= 0 && box.left >= 0 && box.bottom <= innerHeight && box.right <= innerWidth
      Object.assign(c.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${size}px`, display: 'block' })
      const m = (Math.min(innerWidth, innerHeight) * 0.85) / size // big, filling the stage
      const centre = `translate(${innerWidth / 2 - (box.left + size / 2)}px, ${innerHeight / 2 - (box.top + size / 2)}px) scale(${m})`
      s.style.setProperty('--spot-x', `${innerWidth / 2}px`)
      s.style.setProperty('--spot-y', `${innerHeight / 2}px`)

      const at = (t: number) => ({ delay: t, fill: 'both' } as const)
      const glide = { ...at(T.glide), duration: T.land - T.glide, easing: SMOOTH }
      // Landing: glide onto the real coin. Fallback when the real coin isn't fully on screen (a landing
      // there couldn't be seen to line up): stay in the centre and fade into the hero instead.
      const landing = fits
        ? c.animate([{ transform: centre }, { transform: 'none' }], glide)
        : c.animate([{ transform: centre, opacity: 1 }, { transform: centre, opacity: 0 }], glide)

      anims.push(
        landing,
        // Doors: fade in open, then swing shut on their outer hinges and settle as they meet.
        ...[l, r].flatMap((half, i) => [
          half.parentElement!.animate([{ opacity: 0.001 }, { opacity: 1 }], { ...at(T.reveal), duration: 400 }),
          half.animate([{ transform: `rotateY(${(i ? 1 : -1) * DOOR_OPEN}deg)` }, { transform: 'none' }], {
            ...at(T.reveal),
            duration: T.merge - T.reveal,
            easing: 'cubic-bezier(0.45, 0, 0.3, 1)',
          }),
          // Hidden just after the merged coin is up. Closed, the doors look exactly like it, so the short
          // overlap is invisible, and there's never a frame with neither drawn (that showed as a blink).
          half.animate([{ visibility: 'visible' }, { visibility: 'hidden' }], { ...at(T.merge + 80), duration: 1 }),
        ]),
        // Shown just before the merge (the doors are already fully shut from ~1350ms).
        mg.animate([{ opacity: 0.001 }, { opacity: 1 }], { ...at(T.merge - 50), duration: 1 }),
        // On the way down, CagLo dissolves into the portrait, so it arrives looking like the real coin.
        hd.animate([{ opacity: 1 }, { opacity: 0 }], {
          ...at(T.glide + (T.land - T.glide) * 0.3),
          duration: (T.land - T.glide) * 0.6,
          easing: 'ease-in-out',
        }),
        // Floor shadow as it arrives; the stage fades as the hero lights up around it.
        c.animate([{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: fits ? 1 : 0 }], { ...glide, pseudoElement: '::after' }),
        s.animate([{ opacity: 1 }, { opacity: 0 }], { ...at(T.release), duration: T.land - T.release }),
      )
      timers.push(setTimeout(() => root.classList.remove('intro-hold'), T.release))
      // Swap only after the wordmark's light-up ends: the real coin sits inside the wordmark and is dimmed
      // by it until then, so swapping earlier makes the coin visibly darken (the flicker).
      const lightUp = document.getAnimations().find((a) => a instanceof CSSAnimation && a.animationName === 'hero-light-up')
      await Promise.all([landing.finished, lightUp?.finished])
      if (!cancelled) finish()
    }
    run().catch(() => {
      if (!cancelled) finish()
    })

    return () => {
      // A real unmount must still end in the normal hero; a StrictMode remount cancels this.
      cancelled = true
      anims.forEach((a) => a.cancel())
      timers.forEach(clearTimeout)
      stageEl?.removeEventListener('pointerdown', onPress)
      removeEventListener('keydown', onKey, true)
      removeEventListener('wheel', onWheel)
      removeEventListener('resize', onResize)
      pendingCleanup = setTimeout(() => {
        if (!done) root.classList.remove('intro-hold', 'intro-coin')
      })
    }
  }, [active])

  if (!active || gone) return null
  return (
    <div aria-hidden className="intro">
      <div ref={stage} className="intro-stage">
        <p className="intro-skip">Tap or press any key to skip</p>
      </div>
      {/* .coin gives the size container (cqi), perspective and the hero coin's floor shadow; it isn't
          inside .coin-tilt, so hero rules don't match it. */}
      <div ref={coin} className="coin intro-coin-split">
        {['intro-left', 'intro-right'].map((side, i) => (
          // The fade lives on this wrapper: opacity below 1 flattens 3D, so it can't be on the half itself.
          <div key={side} className="intro-door-wrap">
            <div
              ref={(el) => {
                halves.current[i] = el
              }}
              className={`intro-door ${side}`}
            >
              {Array.from({ length: RIMS }, (_, k) => (
                <span key={k} className="intro-rim" style={{ transform: `translateZ(${-(k + 1) * RIM_GAP}cqi)` }} />
              ))}
              <span className="intro-cut" />
              <span className="coin-face intro-door-face">
                <Heads />
              </span>
            </div>
          </div>
        ))}
        {/* The merged coin: the portrait face with the CagLo face on top, which dissolves during the glide. */}
        <span ref={merged} className="intro-merged">
          <span className="coin-face">
            <img src={profile.portrait} alt="" className="coin-portrait portrait-crop" />
          </span>
          <span ref={heads} className="coin-face">
            <Heads />
          </span>
        </span>
      </div>
    </div>
  )
}
