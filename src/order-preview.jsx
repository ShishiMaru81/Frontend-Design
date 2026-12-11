import { useEffect, useRef, useState } from 'react'
import { Art, Icon } from './components'
import { platforms } from './design'

const samplePlatforms = platforms.slice(0, 3)
const quantities = [100, 500, 1000]
const formatUnits = new Intl.NumberFormat('en-US')
const queuedFor = 850
const finishesAt = 3100
const stages = [
  ['Queued', 'Sample order received'],
  ['Processing', 'Sample units are being delivered'],
  ['Delivered', 'All sample units recorded'],
]

export function OrderPreview() {
  const [platform, setPlatform] = useState('')
  const [quantity, setQuantity] = useState(0)
  const [startedAt, setStartedAt] = useState(null)
  const [elapsed, setElapsed] = useState(0)
  const statusPanel = useRef(null)

  const phase = startedAt === null ? -1 : elapsed < queuedFor ? 0 : elapsed < finishesAt ? 1 : 2
  const running = phase === 0 || phase === 1
  const delivered = Math.floor(quantity * Math.max(0, (elapsed - queuedFor) / (finishesAt - queuedFor)))
  const progress = quantity ? delivered / quantity : 0

  useEffect(() => {
    if (startedAt === null) return
    const timer = setInterval(() => {
      const time = Math.min(finishesAt, performance.now() - startedAt)
      setElapsed(time)
      if (time >= finishesAt) clearInterval(timer)
    }, 75)
    return () => clearInterval(timer)
  }, [startedAt])

  const resetRun = () => {
    setStartedAt(null)
    setElapsed(0)
  }

  const runPreview = (event) => {
    event.preventDefault()
    if (running || !platform || !quantity) return
    setElapsed(0)
    setStartedAt(performance.now())
    statusPanel.current.scrollIntoView({
      block: 'nearest',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return <div className="order-preview-content">
    <div className="order-preview-intro">
      <p>Choose a platform and see how an order progresses.</p>
      <span>Sample walkthrough</span>
    </div>
    <div className="order-preview-grid">
      <form onSubmit={runPreview} aria-labelledby="sample-setup-title">
        <h3 id="sample-setup-title">Set up your sample</h3>
        <label className="order-preview-label" htmlFor="sample-platform">Platform</label>
        <div className="order-preview-select">
          {platform && <Art name={`tab-${platform}`} />}
          <select id="sample-platform" value={platform} disabled={running} required onChange={(event) => {
            setPlatform(event.target.value)
            resetRun()
          }}>
            <option value="" disabled>Select a platform</option>
            {samplePlatforms.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
        </div>
        <fieldset className="order-preview-quantities" disabled={running}>
          <legend className="order-preview-label">Quantity</legend>
          <div>
            {quantities.map((amount) => <label key={amount}>
              <input className="sr-only" type="radio" name="sample-quantity" value={amount}
                checked={quantity === amount} required onChange={() => {
                  setQuantity(amount)
                  resetRun()
                }} />
              <span>{formatUnits.format(amount)}</span>
            </label>)}
          </div>
        </fieldset>
        <button className="action action--primary order-preview-run" type="submit"
          disabled={!platform || !quantity} aria-disabled={running}>
          {running ? 'Preview running…' : phase === 2 ? 'Run again' : 'Run preview'}
        </button>
        <p className="order-preview-hint">Sample data only. No real order will be placed.</p>
      </form>
      <section className="order-preview-status" ref={statusPanel} aria-labelledby="sample-status-title">
        <h3 id="sample-status-title">Order status</h3>
        <span className="sr-only" role="status">{phase < 0 ? 'Waiting to run' : stages[phase][0]}</span>
        <ol>
          {stages.map(([label, description], index) => {
            const completed = index < phase || phase === 2
            const active = index === phase && !completed
            return <li key={label} data-state={completed ? 'done' : active ? 'active' : undefined}
              aria-current={active ? 'step' : undefined}>
              <span className="order-preview-mark" aria-hidden="true">
                {completed ? <Icon name="check" size={16} /> : index + 1}
              </span>
              <div><strong>{label}</strong><p>{description}</p></div>
            </li>
          })}
        </ol>
        <div className="order-preview-progress" role="progressbar" aria-label="Sample units delivered"
          aria-valuemin={0} aria-valuemax={quantity || 100} aria-valuenow={delivered}>
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <p className="order-preview-units">
          {phase < 0 ? 'Waiting to run' : `${formatUnits.format(delivered)} / ${formatUnits.format(quantity)} sample units`}
        </p>
      </section>
    </div>
  </div>
}
