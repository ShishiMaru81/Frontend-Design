import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Icon } from './components'

// Coordinates match the 1920 × 960 Figma backdrop.
const desktopRoutes = [
  { from: [585, 339], controls: [735, 225, 1000, 205], to: [1234, 335], delay: -900 },
  { from: [417, 618], controls: [615, 427, 960, 345], to: [1147, 435], delay: -2100 },
  { from: [428, 778], controls: [525, 675, 785, 490], to: [933, 599], delay: -3300 },
  { from: [1225, 332], controls: [1130, 390, 840, 415], to: [637, 595], delay: -4500 },
  { from: [782, 277], controls: [952, 260, 1018, 445], to: [856, 668], delay: -5700 },
  { from: [550, 750], controls: [640, 592, 769, 392], to: [1092, 290], delay: -6900 },
]

const mobileRoutes = [
  { from: [757, 690], controls: [870, 520, 1095, 525], to: [1160, 690], delay: -700 },
  { from: [1160, 753], controls: [1085, 636, 841, 710], to: [763, 805], delay: -2500 },
  { from: [1128, 832], controls: [1045, 693, 930, 518], to: [768, 630], delay: -4300 },
  { from: [788, 786], controls: [895, 620, 1060, 555], to: [1157, 623], delay: -6100 },
]

function Routes({ className, routes }) {
  return <g className={className}>
    {routes.map(({ from, controls, to, delay }) => {
      const path = `M${from.join(' ')} C${controls.join(' ')} ${to.join(' ')}`
      return <g key={path} style={{ '--signal-delay': `${delay}ms` }}>
        <path className="hero-network-track" d={path} vectorEffect="non-scaling-stroke" />
        <path className="hero-network-halo" d={path} pathLength="100" vectorEffect="non-scaling-stroke" />
        <path className="hero-network-ray" d={path} pathLength="100" vectorEffect="non-scaling-stroke" />
        <circle className="hero-network-node" cx={from[0]} cy={from[1]} r="3.5" />
        <circle className="hero-network-node" cx={to[0]} cy={to[1]} r="3.5" />
        <circle className="hero-network-arrival" cx={to[0]} cy={to[1]} r="7" />
      </g>
    })}
  </g>
}

export function HeroNetwork() {
  const scene = useRef(null)
  const inView = useInView(scene)
  const [paused, setPaused] = useState(false)
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const syncVisibility = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => document.removeEventListener('visibilitychange', syncVisibility)
  }, [])

  return <>
    <div ref={scene} className="hero-network" data-playing={inView && tabVisible && !paused} aria-hidden="true">
      <svg viewBox="0 0 1920 960" preserveAspectRatio="none" focusable="false">
        <Routes className="hero-network-desktop" routes={desktopRoutes} />
        <Routes className="hero-network-mobile" routes={mobileRoutes} />
      </svg>
    </div>
    <button className="hero-network-toggle" type="button"
      aria-label={paused ? 'Play globe animation' : 'Pause globe animation'}
      onClick={() => setPaused((value) => !value)}>
      <Icon name={paused ? 'play' : 'pause'} size={16} />
    </button>
  </>
}
