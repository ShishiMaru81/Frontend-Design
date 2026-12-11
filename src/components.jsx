import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { asset } from './design'

export const easeOut = [0.23, 1, 0.32, 1]
export const ActionContext = createContext(null)

export function Art({ name, alt = '', eager = false, ...props }) {
  const file = asset(name)
  if (!file) return null
  return <img {...file} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} {...props} />
}

const icons = {
  arrow: 'M5 15 15 5M6 5h9v9',
  lock: 'M6 9V6a4 4 0 1 1 8 0v3M5 9h10a1 1 0 0 1 1 1v7H4v-7a1 1 0 0 1 1-1Z',
  left: 'm12 5-5 5 5 5',
  right: 'm8 5 5 5-5 5',
  plus: 'M10 4v12M4 10h12',
  minus: 'M4 10h12',
  check: 'm4 10 4 4 8-8',
  close: 'm5 5 10 10M15 5 5 15',
  menu: 'M3 5h14M3 10h14M3 15h14',
  play: 'M7 4.5 15 10l-8 5.5Z',
  pause: 'M7 5v10M13 5v10',
}

export function Icon({ name, size = 18 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

export function Action({ children, href, dialog, variant = 'primary', icon = 'arrow', className = '', ...props }) {
  const open = useContext(ActionContext)
  const classes = `action action--${variant} ${className}`
  const contents = <>{icon === 'lock' && <Icon name="lock" size={16} />}{children}{icon && icon !== 'lock' && <Icon name={icon} size={16} />}</>
  if (href) return <a className={classes} href={href} {...props}>{contents}</a>
  return <button className={classes} type="button" onClick={(event) => open(dialog ?? { title: children }, event.currentTarget)} {...props}>{contents}</button>
}

export function Heading({ label, title, accent, description, align = 'center', stars = true }) {
  const cut = accent ? title.indexOf(accent) : -1
  return <div className={`heading heading--${align}`}>
    {stars && <Art name="intro-stars" className="heading-stars" />}
    {label && <span className="tag">{label}</span>}
    <h2>{cut < 0 ? title : <>{title.slice(0, cut)}<span>{accent}</span>{title.slice(cut + accent.length)}</>}</h2>
    {description && <p>{description}</p>}
  </div>
}

const links = [
  ['Home', '#home'], ['Service', '#services'], ['API', '#api'],
  ['About Us', '#about'], ['Contact Us', '#contact'], ['Blog', '#blog'],
]
const themeArtwork = asset('header-switch').src

export function Header({ light, toggleTheme }) {
  const [menu, setMenu] = useState(false)
  const menuButton = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!menu) return
    const close = (event) => {
      if (event.key === 'Escape') {
        setMenu(false)
        menuButton.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 861px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenu(false) }
    window.addEventListener('keydown', close)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', close)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menu])

  return <header className="header">
    <div className="lane header-inner">
      <a className="wordmark" href="#home">Inforisen</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
      </nav>
      <div className="header-actions">
        <Action className="desktop-signup" variant="plain" icon="lock">Sign Up</Action>
        <button className="theme" type="button" role="switch" aria-label="Light theme" aria-checked={light} onClick={toggleTheme}>
          <svg className="theme-art" width="62" height="32" viewBox="0 0 62 32" aria-hidden="true" focusable="false">
            <use href={`${themeArtwork}#switch-track`} />
            <g className="theme-thumb">
              <use className="theme-sun" href={`${themeArtwork}#switch-sun`} />
              <g className="theme-moon" transform="translate(32 2)">
                <circle cx="14" cy="14" r="13.5" fill="#302017" stroke="#573829" />
                <path fill="#ffe5b4" d="M21.5 17.2A8 8 0 0 1 11 6.5a8 8 0 1 0 10.5 10.7Z" />
                <circle cx="18.8" cy="9.2" r="1.2" fill="#ffd390" />
              </g>
            </g>
          </svg>
        </button>
        <button ref={menuButton} className="menu-button" type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls={menu ? 'mobile-nav' : undefined} onClick={() => setMenu(!menu)}>
          <Icon name={menu ? 'close' : 'menu'} size={25} />
        </button>
      </div>
    </div>
    <AnimatePresence initial={false}>
      {menu && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation"
        initial={{ opacity: 0, y: reduced ? 0 : -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }}
        transition={{ duration: reduced ? .1 : .24, ease: easeOut }}>
        {links.map(([name, href]) => <a key={href} href={href} onClick={() => { setMenu(false); menuButton.current?.focus() }}>{name}</a>)}
        <Action icon="lock">Sign Up</Action>
      </motion.nav>}
    </AnimatePresence>
  </header>
}

export function Dialog({ details, close }) {
  const element = useRef(null)
  useEffect(() => {
    const dialog = element.current
    dialog.showModal()
    return () => { if (dialog.open) dialog.close() }
  }, [])
  return <dialog ref={element} className={`preview-dialog ${details.className ?? ''}`} aria-labelledby="dialog-title"
    onCancel={(event) => { event.preventDefault(); close() }}
    onClick={(event) => { if (event.target === event.currentTarget) close() }}>
    <div className="dialog-content">
      <button className="icon-button dialog-close" type="button" aria-label="Close preview" onClick={close}><Icon name="close" /></button>
      <h2 id="dialog-title">{details.title}</h2>
      {details.content ?? <>
        <p>{details.body ?? 'A live destination for this action is unavailable in this frontend preview.'}</p>
        <a className="action action--outline" href="#contact" onClick={close}>Contact Us <Icon name="arrow" size={16} /></a>
      </>}
    </div>
  </dialog>
}

export function Disclosures({ name, items }) {
  return <div className="disclosures">
    {items.map(({ title, answer }, index) => <details name={name} key={title} open={index === 0}>
      <summary><span>{title}</span><span className="disclosure-icon"><Icon name="plus" /><Icon name="minus" /></span></summary>
      <div className="disclosure-body"><p>{answer}</p></div>
    </details>)}
  </div>
}

export function Carousel({ label, children, testimonials = false }) {
  const list = useRef(null)
  const [state, setState] = useState({ index: 0, max: 0, ratio: 0 })
  const reduced = useReducedMotion()
  const count = children.length

  useEffect(() => {
    const rail = list.current
    const update = () => {
      const max = Math.max(0, rail.scrollWidth - rail.clientWidth)
      const position = Math.max(0, rail.scrollLeft)
      const stride = rail.children[1]?.offsetLeft - rail.children[0]?.offsetLeft || rail.clientWidth
      setState({ index: Math.round(position / stride), max, ratio: max ? position / max : 0 })
    }
    const resize = new ResizeObserver(update)
    resize.observe(rail)
    rail.addEventListener('scroll', update, { passive: true })
    update()
    return () => { resize.disconnect(); rail.removeEventListener('scroll', update) }
  }, [count])

  const move = (direction) => {
    const rail = list.current
    const stride = rail.children[1]?.offsetLeft - rail.children[0]?.offsetLeft || rail.clientWidth
    const behavior = reduced ? 'instant' : 'smooth'
    if (state.max <= 1) {
      const next = (state.index + direction + count) % count
      setState({ index: next, max: 0, ratio: next / Math.max(1, count - 1) })
      return
    }
    rail.scrollBy({ left: direction * stride, behavior })
  }

  return <div className={`carousel ${testimonials ? 'carousel--testimonials' : ''}`} aria-label={label}>
    <div ref={list} className="carousel-rail" tabIndex={0} aria-label={`${label} cards`}>
      {children.map((item, i) => <div className={`slide ${state.max <= 1 && state.index === i && state.index !== 0 ? 'slide--selected' : ''}`} key={item.key ?? i}>{item}</div>)}
    </div>
    <div className="carousel-controls">
      <button className="icon-button" type="button" onClick={() => move(-1)} aria-label={`Previous ${label}`}><Icon name="left" /></button>
      {testimonials ? <input type="range" className="carousel-progress" aria-label="Testimonial position" min="0" max="100" value={Math.round(state.ratio * 100)}
        style={{ '--progress': `${Math.round(state.ratio * 100)}%` }}
        onChange={(event) => list.current.scrollTo({ left: state.max * Number(event.target.value) / 100 })} /> :
        <span className="carousel-mark" aria-live="polite"><span className="sr-only">{state.index + 1} of {count}</span></span>}
      <button className="icon-button" type="button" onClick={() => move(1)} aria-label={`Next ${label}`}><Icon name="right" /></button>
    </div>
  </div>
}
