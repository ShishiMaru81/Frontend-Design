import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Icon } from './components'
import { asset } from './design'

const artwork = asset('payment-orbit')
const tracks = [
  {
    center: [700, 93], radius: [386, 118], duration: 24_000, direction: 1,
    badges: [['amex', 330, 132], ['nexuspay', 699, 220], ['mastercard', 1086, 132]],
  },
  {
    center: [700, 166], radius: [560, 171], duration: 35_000, direction: -1,
    badges: [['bkash', 476, 329], ['nagad', 922, 333]],
  },
  {
    center: [700, 245], radius: [700, 213], duration: 46_000, direction: 1,
    badges: [['visa', 164, 393], ['unionpay', 699, 468], ['upay', 1256, 393]],
  },
]

function orbitFrames({ center: [cx, cy], radius: [rx, ry], direction }, x, y) {
  const start = Math.atan2((y - cy) / ry, (x - cx) / rx)
  const alignX = x - (cx + rx * Math.cos(start))
  const alignY = y - (cy + ry * Math.sin(start))

  return Array.from({ length: 121 }, (_, step) => {
    const turn = direction * step * Math.PI / 60
    const phase = start + turn
    const depth = Math.sin(phase)
    // Ease out the small offsets between Figma's badge placements and the ring paths.
    const alignment = ((1 + Math.cos(turn)) / 2) ** 8
    const orbitX = cx + rx * Math.cos(phase) + alignX * alignment
    const orbitY = cy + ry * depth + alignY * alignment
    const distance = Math.max(0, -depth)
    const scale = 1 - 0.29 * distance
    const topFade = Math.min(1, Math.max(0, (orbitY + 8) / 54))

    return {
      transform: `translate(${orbitX}px, ${orbitY}px) scale(${scale})`,
      opacity: (1 - 0.76 * distance) * topFade,
    }
  })
}

export function PaymentOrbit() {
  const scene = useRef(null)
  const animations = useRef([])
  const inView = useInView(scene)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    animations.current = tracks.flatMap((track) =>
      track.badges.map(([brand, x, y]) => new Animation(new KeyframeEffect(
        scene.current.querySelector(`[data-badge="${brand}"]`),
        orbitFrames(track, x, y),
        { duration: track.duration, iterations: Infinity },
      ), document.timeline)),
    )
    return () => animations.current.forEach((animation) => animation.cancel())
  }, [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPlayback = () => {
      for (const animation of animations.current) {
        if (reducedMotion.matches) animation.cancel()
        else if (inView && !paused && !document.hidden) animation.play()
        else if (animation.playState === 'running') animation.pause()
      }
    }
    syncPlayback()
    reducedMotion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      reducedMotion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
    }
  }, [inView, paused])

  return <figure className="payment-orbit">
    <svg ref={scene} role="img" aria-labelledby="payment-orbit-title" width={artwork.width} height={artwork.height} viewBox="0 -26 1400 550">
      <title id="payment-orbit-title">Payment methods include Visa, Mastercard, American Express, NexusPay, UnionPay, bKash, Nagad and Upay</title>
      <use href={`${artwork.src}#orbit-tracks`} />
      {tracks.flatMap(({ badges }) => badges.map(([brand, x, y]) =>
        <g key={brand} data-badge={brand} transform={`translate(${x} ${y})`}>
          <use href={`${artwork.src}#badge-${brand}`} x="-40" y="-40" />
        </g>,
      ))}
    </svg>
    <button className="payment-orbit-toggle" type="button"
      aria-label={paused ? 'Play payment animation' : 'Pause payment animation'}
      onClick={() => setPaused((value) => !value)}>
      <Icon name={paused ? 'play' : 'pause'} size={18} />
    </button>
  </figure>
}
