import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { Action, Art, Carousel, Disclosures, Heading, Icon, easeOut } from './components'
import { copy, paymentRows, platforms } from './design'
import { HeroNetwork } from './hero-network'
import { OrderPreview } from './order-preview'
import { PaymentOrbit } from './payment-orbit'
import bitcoinArt from './bitcoin.svg?raw'

function Backdrop({ name, className = '', eager = false }) {
  return <Art name={name} className={`backdrop ${className}`} eager={eager} />
}

export function Hero() {
  return <section className="hero" id="home" aria-labelledby="hero-title" tabIndex={-1}>
    <Backdrop name="hero-background" eager />
    <HeroNetwork />
    <div className="lane hero-inner">
      <div className="hero-copy">
        <span className="tag">{copy(9545)}</span>
        <h1 id="hero-title">World’s Best and<br /><span>Cheapest SMM Panel</span><br />Services Provider</h1>
        <div className="hero-description"><p>{copy(9548)}</p><p>{copy(9549)}</p></div>
        <div className="hero-actions">
          <Action icon="lock">Sign In</Action>
          <Action variant="outline" icon={null}>{copy(9578)}</Action>
        </div>
      </div>
      <div className="hero-art">
        <Art name="hero" eager fetchPriority="high" alt="Woman in an orange blazer showing a rising growth chart and social platform icons" />
        <svg className="hero-chart-glow" viewBox="0 0 795 754" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="hero-chart-light">
              <stop stopColor="#fff0cf" />
              <stop offset=".45" stopColor="#ffc078" stopOpacity=".65" />
              <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
            </radialGradient>
            <mask id="hero-chart-track" maskUnits="userSpaceOnUse" x="0" y="0" width="795" height="754">
              <path d="M382 576C426 544 454 510 477 500S530 500 549 476C566 453 581 443 608 433S646 395 675 355L705 310"
                fill="none" stroke="white" strokeWidth="19" strokeLinecap="round" />
            </mask>
          </defs>
          <g mask="url(#hero-chart-track)">
            <circle className="hero-chart-light" r="62" fill="url(#hero-chart-light)" />
          </g>
        </svg>
        <span className="hero-art-wordmark" aria-hidden="true">{copy(12553)}</span>
        <div className="hero-social-glass" aria-hidden="true">
          <Art name="hero-social-icons" eager />
        </div>
      </div>
    </div>
  </section>
}

export function Growth() {
  return <section className="growth" aria-labelledby="growth-title">
    <Backdrop name="growth-stars" />
    <div className="lane growth-inner">
      <div><span className="tag">{copy(9583)}</span><h2 id="growth-title">{copy(9585)}</h2><p className="growth-lead">{copy(9586)}</p></div>
      <div className="growth-body"><p>{copy(9588)}</p><Action href="#contact">{copy(9590)}</Action></div>
    </div>
  </section>
}

const counters = [
  [9617, 9630, 9631], [9632, 9642, 9643], [9644, 9653, 9654],
  [9655, 9669, 9670], [9672, 9678, 9679], [9680, 9690, 9691],
]

export function Metrics() {
  return <section className="metrics" aria-label="Inforisen in numbers">
    <Backdrop name="metric-glow" />
    <div className="lane metrics-inner">
      <dl>{counters.map(([icon, label, value]) => <div className="metric-card" key={label}>
        <Art name={`icon-${icon}`} /><dt>{copy(label)}</dt><dd>{copy(value)}</dd>
      </div>)}</dl>
      <Action href="#services">{copy(9693)}</Action>
    </div>
  </section>
}

const serviceArtworkTransition = {
  enter: (duration) => ({ opacity: duration ? 0 : 1 }),
  visible: (duration) => ({ opacity: 1, transition: { duration, ease: easeOut } }),
  exit: (duration) => ({ opacity: 0, transition: { duration, ease: easeOut } }),
}

export function Services() {
  const [{ index: selected, behavior }, setSelection] = useState({ index: 0, behavior: 'instant' })
  const current = platforms[selected]
  const tabs = useRef(null)
  const slideOrigin = useRef(null)
  const slideAnimation = useRef(null)

  const select = (index, keyboard) => {
    if (index === selected) return
    const instant = keyboard || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const buttons = tabs.current.querySelectorAll('[role="tab"]')
    const slide = !instant && Math.abs(index - selected) === 1 &&
      buttons[index].offsetTop === buttons[selected].offsetTop
    slideOrigin.current = slide ? buttons[selected].querySelector('.service-tab-highlight').getBoundingClientRect() : null
    slideAnimation.current?.cancel()
    setSelection({ index, behavior: slide ? 'slide' : instant ? 'instant' : 'fade' })
  }

  useLayoutEffect(() => {
    const from = slideOrigin.current
    slideOrigin.current = null
    if (!from) return
    const indicator = tabs.current.querySelector('[aria-selected="true"] .service-tab-highlight')
    const to = indicator.getBoundingClientRect()
    const animation = indicator.animate([
      { transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.width / to.width}, ${from.height / to.height})` },
      { transform: 'none' },
    ], { duration: 220, easing: `cubic-bezier(${easeOut.join(',')})` })
    slideAnimation.current = animation
    return () => animation.cancel()
  }, [selected])

  const handleKeys = (event) => {
    const count = platforms.length
    const next = { ArrowRight: (selected + 1) % count, ArrowLeft: (selected - 1 + count) % count, Home: 0, End: count - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    select(next, true)
    tabs.current.querySelectorAll('[role="tab"]')[next].focus()
  }

  return <section id="services" className="services separated" aria-label="SMM panel services">
    <Backdrop name="service-backdrop" />
    <div className="lane services-inner">
      <Heading label={copy(9717)} title={copy(9719)} accent="SMM Panel Services" description={copy(9720)} />
      <div className="service-tabs" ref={tabs} role="tablist" aria-label="Social platforms"
        data-selection-motion={behavior} onKeyDown={handleKeys}>
        <div>{platforms.slice(0, 6).map((platform, i) => <PlatformTab key={platform.id} platform={platform} index={i} selected={selected} select={select} />)}</div>
        <div>{platforms.slice(6).map((platform, i) => <PlatformTab key={platform.id} platform={platform} index={i + 6} selected={selected} select={select} />)}</div>
      </div>
      <div className="service-panel" id="platform-panel" role="tabpanel" tabIndex={0} aria-labelledby={`platform-${current.id}`}>
        <div className="service-panel-inner">
          <div className="service-artwork" role={selected === 0 ? 'img' : undefined}
            aria-label={selected === 0 ? 'Facebook service illustration' : undefined}>
            <AnimatePresence initial={false} custom={behavior === 'instant' ? 0 : .18}>
              <motion.div key={current.id} className="service-artwork-frame" aria-hidden="true"
                custom={behavior === 'instant' ? 0 : .18} variants={serviceArtworkTransition}
                initial="enter" animate="visible" exit="exit">
                {selected === 0 ? <Art name="facebook" className="service-figure" /> :
                  <div className="platform-figure"><Art name={`tab-${current.id}`} /></div>}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="service-copy">
            <h3>{selected === 0 ? copy(9789) : `${current.label} SMM Panel Services`}</h3>
            <p>{selected === 0 ? copy(9790) : copy(9720)}</p>
            <Action dialog={{ title: `${current.label} services`, body: selected === 0 ? copy(9790) : copy(9720) }}>{selected === 0 ? copy(9792) : `Our ${current.label} Service`}</Action>
          </div>
        </div>
      </div>
      <Action dialog={{ title: 'Services & Prices', body: copy(9720) }}>{copy(9796)}</Action>
    </div>
  </section>
}

function PlatformTab({ platform, index, selected, select }) {
  return <button role="tab" id={`platform-${platform.id}`} type="button" tabIndex={selected === index ? 0 : -1}
    aria-selected={selected === index} aria-controls="platform-panel" onClick={(event) => select(index, event.detail === 0)}>
    <span className="service-tab-highlight" aria-hidden="true" />
    <Art name={`tab-${platform.id}`} /><span className="service-tab-label">{platform.label}</span>
  </button>
}

const steps = [
  [10558, 10559, 10564], [10571, 10572, 10575, '#payment-methods'],
  [10583, 10584, 10587, '#services'], [10596, 10597, 10600], [10609, 10610, 10613],
]

export function OrderSteps() {
  return <section className="lane order-steps separated" id="order-steps" aria-label="How to use the SMM panel">
    <Backdrop name="world-map" />
    <Heading label={copy(10551)} title={'Want To Start Placing Orders On Our Panel?\nFollow These Easy Steps.'} accent="Follow These Easy Steps." />
    <ol className="steps-grid">
      {steps.map(([title, description, cta, url], i) => <li className="step-card" key={title}>
        <span className="step-number" aria-hidden="true">{['I', 'II', 'III', 'IV', 'V'][i]}</span>
        <h3>{copy(title)}</h3><p>{copy(description)}</p>
        <Action variant={i === 0 ? 'primary' : 'outline'} icon={i === 0 ? 'lock' : null} href={url}>{copy(cta)}</Action>
      </li>)}
    </ol>
    <div className="order-steps-actions">
      <Action>{copy(10633)}</Action>
      <Action variant="plain" icon={null} className="order-preview-trigger" aria-haspopup="dialog"
        dialog={{ title: 'Preview an order', className: 'order-preview-dialog', content: <OrderPreview /> }}>
        Preview an order
      </Action>
    </div>
  </section>
}

export function PaymentMethods() {
  return <section className="lane payment-methods separated" id="payment-methods" aria-label="Payment methods">
    <Heading label={copy(10652)} title={'10+ Payment Methods Available\nFor International User and Local Users'} accent="10+ Payment Methods Available" description={copy(10655)} />
    <Action>{copy(10657)}</Action>
    <PaymentOrbit />
  </section>
}

const features = [[10772, 10779, 10780], [10785, 10792, 10793], [10798, 10805, 10806]]
const advantages = [
  [10923, 10940, 10941], [10948, 10978, 10979], [10986, 11045, 11046],
  [11055, 11059, 11060], [11067, 11071, 11072], [11079, 11083, 11084],
  [11093, 11097, 11098], [11105, 11109, 11110], [11117, 11121, 11122],
]

function FeatureCard({ item }) {
  const [icon, title, description] = item
  return <article className="feature-card">
    <Art name={`icon-${icon}`} className="feature-icon" />
    <h3>{copy(title)}</h3><p>{copy(description)}</p>
  </article>
}

export function Features({ repeat = false }) {
  return <section id={repeat ? 'features' : 'api'} className={`features ${repeat ? '' : 'separated'}`} aria-label={repeat ? 'SMM panel feature highlights' : 'SMM panel features'}>
    <Backdrop name="features-glow" />
    <div className="lane">
      <Heading label={copy(10767)} title={copy(10769)} accent="Our SMM Panel" description={copy(10770)} />
      <Carousel label={repeat ? 'feature highlights' : 'features'}>{features.map((item) => <FeatureCard key={item[0]} item={item} />)}</Carousel>
    </div>
  </section>
}

export function Story() {
  const illustration = useRef(null)
  const arrowsVisible = useInView(illustration, { amount: 0.35, once: true })

  return <section className="story split-section" id="about" aria-label="The story behind Inforisen">
    <Backdrop name="story-backdrop" />
    <div className="lane split">
      <div className="split-copy">
        <Heading align="left" label={copy(10846)} title={copy(10848)} accent="Inforisen" />
        {[10850, 10851, 10852].map((id) => <p key={id}>{copy(id)}</p>)}
        <Action icon="lock">{copy(10856)}</Action>
      </div>
      {/* Bundled Figma artwork lets CSS animate each arrow without moving the rings. */}
      <div className="split-art story-art" ref={illustration} aria-hidden="true"
        data-in-view={arrowsVisible} dangerouslySetInnerHTML={{ __html: bitcoinArt }} />
    </div>
  </section>
}

export function Advantages() {
  return <section className="advantages" aria-label="Advantages of using Inforisen">
    <Backdrop name="advantages-glow" />
    <div className="lane">
      <Heading label={copy(10914)} title={copy(10916)} accent="Our Top SMM Panels Services" description={copy(10917)} />
      <div className="advantage-grid">{advantages.map((item) => <FeatureCard key={item[0]} item={item} />)}</div>
      <Action href="#services">{copy(11128)}</Action>
    </div>
  </section>
}

const audienceRows = [
  [11185, copy(11186)], [11191, copy(9719)], [11196, copy(11177)],
  [11201, copy(9720)], [11206, copy(10917)], [11211, copy(11177)],
].map(([id, answer]) => ({ title: copy(id), answer }))

export function Audiences() {
  return <section className="audiences split-section" aria-label="Who can benefit from our services">
    <Backdrop name="waves" />
    <div className="lane split">
      <div className="split-copy">
        <Heading align="left" label={copy(11174)} title={'Who Can Benefit From\nOur SMM Services?'} accent="Who Can Benefit" description={copy(11177)} />
        <Action href="#services">{copy(11179)}</Action>
      </div>
      <Disclosures name="audience" items={audienceRows} />
    </div>
  </section>
}

export function Affiliate() {
  return <section className="affiliate split-section" aria-label="Affiliate and Child Panel">
    <Backdrop name="affiliate-backdrop" />
    <div className="lane split">
      <div className="split-copy">
        <Heading align="left" label={copy(11242)} title={copy(11244)} accent="Affiliate" />
        <p>{copy(11246)}</p><p>{copy(11247)}</p>
        <Action icon="lock">{copy(11251)}</Action>
      </div>
      <Art name="affiliate" className="split-art" alt="Affiliate panel illustration" />
    </div>
  </section>
}

export function ReviewPlatforms() {
  return <section className="review-platforms" aria-label="Why users choose us">
    <Backdrop name="review-backdrop" />
    <div className="lane">
      <Heading label={copy(11295)} title={copy(11297)} />
      <div className="review-grid">
        {[['Google', 11299], ['Trustpilot', 11325], ['Facebook', 11348]].map(([name, id]) => <Art key={id} name={`review-${id}`} alt={`${name} with five stars`} />)}
      </div>
    </div>
  </section>
}

const reviews = [[11484, 11490, 11491, 11488], [12329, 11517, 11518, 11515], [12348, 11544, 11545, 11542], [12367, 11571, 11572, 11569]]

export function Testimonials() {
  return <section className="testimonials separated" aria-label="Client feedback">
    <Heading label={copy(11460)} title={'Client feedback on our\nCheap SMM Panel Services'} accent="Cheap SMM Panel Services" description={copy(11463)} />
    <Carousel label="testimonials" testimonials>{reviews.map(([quote, name, job, photo]) => <figure className="testimonial" key={quote}>
      <blockquote>
        <Art name="rating-stars" className="rating-stars" alt="Five stars" />
        <p>{copy(quote)}</p>
      </blockquote>
      <figcaption><Art name={`avatar-${photo}`} /><div><strong>{copy(name)}</strong><span>{copy(job)}</span></div></figcaption>
    </figure>)}</Carousel>
  </section>
}

const countries = [[11606, 11607], [11610, 11611], [11625, 11626], [11614, 11615]]
const countryTrackDuration = 260

export function Countries() {
  const timeline = useRef(null)
  const [arrivalDelays, setArrivalDelays] = useState([])

  useEffect(() => {
    const nodes = Array.from(timeline.current.querySelectorAll('.timeline-node'))
    if (!window.IntersectionObserver) {
      setArrivalDelays(nodes.map(() => 0))
      return
    }

    let reachedCount = 0
    let nextTrackStart = 0
    const observer = new IntersectionObserver((entries) => {
      const entered = entries.filter((entry) => entry.isIntersecting)
      if (!entered.length) return
      for (const entry of entered) observer.unobserve(entry.target)

      const reached = 1 + Math.max(...entered.map((entry) => nodes.indexOf(entry.target)))
      if (reached <= reachedCount) return
      const now = performance.now()
      const firstDelay = Math.max(0, nextTrackStart - now)
      const delays = Array.from({ length: reached - reachedCount }, (_, index) =>
        firstDelay + index * countryTrackDuration)
      // A quick second scroll queues new arrivals behind segments that are already drawing.
      nextTrackStart = now + firstDelay + delays.length * countryTrackDuration
      reachedCount = reached
      setArrivalDelays((previous) => [...previous, ...delays])
    }, { rootMargin: '0px 0px -72px' })

    for (const node of nodes) observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <section className="countries separated" id="countries" aria-label="Country-specific services">
    <Backdrop name="country-glow" />
    <div className="lane">
      <Heading label={copy(11600)} title={copy(11602)} accent="By Countries" description={copy(11603)} />
      <ol className="timeline" ref={timeline} style={{ '--track-duration': `${countryTrackDuration}ms` }}>
        {countries.map(([title, body], index) => <li key={title}
          data-revealed={index < arrivalDelays.length}
          data-connected={index + 1 < arrivalDelays.length}
          style={{
            '--arrival-delay': `${arrivalDelays[index] ?? 0}ms`,
            '--track-delay': `${arrivalDelays[index + 1] ?? 0}ms`,
          }}>
          {index < countries.length - 1 && <span className="timeline-track" aria-hidden="true" />}
          <span className="timeline-node" aria-hidden="true" />
          <div className="country-card"><h3>{copy(title)}</h3><p>{copy(body)}</p></div>
        </li>)}
      </ol>
      <div className="country-note"><p>{copy(11617)}</p><Art name="countries-flags" alt="Flags of the USA, India, Bangladesh and England" /></div>
    </div>
  </section>
}

const faqRows = [
  [11670, copy(11671)],
  [11676, 'Contact the panel provider to confirm the account information required for your chosen service.'],
  [11681, copy(11084)], [11686, 'Check the refill terms for your chosen service before placing an order.'],
  [11691, copy(11110)], [11696, copy(10806)], [11701, copy(11060)],
].map(([id, answer]) => ({ title: copy(id), answer }))

export function Faq() {
  return <section className="faq split-section" aria-label="Frequently asked questions">
    <Backdrop name="faq-backdrop" />
    <div className="lane split">
      <div className="split-copy">
        <Heading align="left" label={copy(11659)} title={'Most Asked Questions\nOn Our SMM Panel'} accent="Most Asked Questions" description={copy(11662)} />
        <Action href="#contact">{copy(11664)}</Action>
      </div>
      <Disclosures name="faq" items={faqRows} />
    </div>
  </section>
}

const articles = [
  [11728, 11730, 11734, 11735, 11736],
  [11745, 11747, 11751, 11752, 11753],
  [11762, 11764, 11768, 11769, 11770],
]

export function Blogs() {
  return <section className="lane blogs separated" id="blog" aria-label="Recently posted blog">
    <Heading label={copy(11720)} title={copy(11722)} accent="Blog" description={copy(11723)} />
    <div className="blog-grid">
      {articles.map(([photo, tag, date, title, description]) => <article key={title}>
        <div className="blog-image"><Art name={`blog-${photo}`} /><span>{copy(tag)}</span></div>
        <time dateTime="2026-03-08">{copy(date)}</time>
        <h3>{copy(title)}</h3><p>{copy(description)}</p>
        <Action variant="plain" className="read-more" dialog={{ title: copy(title), body: copy(description) }}>Read More</Action>
      </article>)}
    </div>
    <Action dialog={{ title: 'Blog posts', body: articles.map(([, , , title]) => copy(title)).join(' • ') }}>{copy(11776)}</Action>
  </section>
}

const paymentNames = [
  ['Visa', 'Mastercard', 'American Express', 'UnionPay', 'bKash', 'Nagad', 'Rocket', 'Upay', 'OK Wallet', 'Tap', 'Islamic Wallet', 'CellFin', 'MTB', 'CityTouch', 'Dmoney', 'MCash'],
  ['Visa', 'Mastercard', 'American Express', 'NexusPay', 'UnionPay', 'Rocket', 'OK Wallet', 'bKash', 'Tap', 'MeghnaPay', 'Nagad', 'MCash', 'Upay', 'CellFin'],
]

export function PaymentLogos() {
  return <section className="lane payment-logos separated" aria-label="Payment gateways">
    {[['pay-station', 'Pay Station', copy(11939), paymentRows.slice(0, 2)], ['eps', 'EPS', copy(12085), paymentRows.slice(2)]].map(([art, name, label, rows], index) =>
      <div className={`logo-grid logo-grid--${art}`} key={art}>
        <div className="logo-title"><span>{label}</span><Art name={art} alt={name} /></div>
        {rows.flat().map((id, i) => <Art key={id} name={`pay-${id}`} alt={paymentNames[index][i]} />)}
      </div>)}
  </section>
}

const footerGroups = [
  [12424, [[12426, '#home'], [12427, '#services'], [12428]]],
  [12430, [[12432, '#api'], [12433, '#payment-methods'], [12434, '#blog'], [12435, '#order-steps']]],
  [12437, [12439, 12441, 12442, 12444, 12445, 12446].map((id) => [id, '#services'])],
  [12453, [12455, 12456, 12457, 12458, 12459, 12460].map((id) => [id, '#countries'])],
]

export function Footer() {
  return <footer className="footer separated" id="contact">
    <Backdrop name="footer-glow" />
    <div className="lane footer-inner">
      <div className="footer-header">
        <div><a href="#home" aria-label="Inforisen home"><Art name="footer-wordmark" /></a><p>{copy(12399)}</p></div>
        <div><h2>{copy(12401)}</h2><div className="footer-socials">
          {['Facebook', 'Instagram', 'LinkedIn', 'X', 'TikTok', 'Telegram'].map((name, i) => <Action key={name} variant="plain" icon={null} aria-label={name} dialog={{ title: name }}><Art name={`social-${12403 + i * 2}`} /></Action>)}
        </div></div>
      </div>
      <div className="footer-links">
        <div className="footer-address"><h2>{copy(12418)}</h2><address>{copy(12419)}</address><h2>{copy(12421)}</h2><span>{copy(12422)}</span></div>
        {footerGroups.map(([heading, items]) => <div key={heading}><h2>{copy(heading)}</h2><ul>
          {items.map(([id, href]) => <li key={id}><Action variant="plain" icon={null} href={href}>{copy(id)}</Action></li>)}
        </ul></div>)}
      </div>
      <div className="copyright"><p>{copy(12462)}</p><div><Action variant="plain" icon={null}>{copy(12464)}</Action><Action variant="plain" icon={null}>{copy(12465)}</Action></div></div>
    </div>
    <div className="footer-art"><Art name="footer-outline" /><Art name="footer-glass" /></div>
  </footer>
}
