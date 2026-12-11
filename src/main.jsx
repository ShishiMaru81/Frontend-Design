import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/poetsen-one/latin-400.css'
import '@fontsource-variable/inter'
import { ActionContext, Dialog, Header } from './components'
import {
  Advantages, Affiliate, Audiences, Blogs, Countries, Faq, Features, Footer, Growth, Hero,
  Metrics, OrderSteps, PaymentLogos, PaymentMethods, ReviewPlatforms, Services, Story, Testimonials,
} from './sections'
import './styles.css'
import './sections.css'
import './responsive.css'
import './order-preview.css'

function App() {
  const [light, setLight] = useState(() => localStorage.getItem('inforisen-theme') === 'light')
  const [dialog, openDialog] = useState(null)
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    localStorage.setItem('inforisen-theme', light ? 'light' : 'dark')
  }, [light])

  const showDialog = (details, trigger) => openDialog({ ...details, trigger })
  const closeDialog = () => {
    openDialog(null)
    requestAnimationFrame(() => dialog?.trigger?.focus({ preventScroll: true }))
  }

  return <ActionContext.Provider value={showDialog}>
    <a className="skip-link" href="#home">Skip to content</a>
    <Header light={light} toggleTheme={() => setLight(!light)} />
    <main>
      <Hero /><Growth /><Metrics /><Services /><OrderSteps /><PaymentMethods /><Features /><Story />
      <Advantages /><Audiences /><Affiliate /><ReviewPlatforms /><Features repeat /><Testimonials />
      <Countries /><Faq /><Blogs /><PaymentLogos />
    </main>
    <Footer />
    {dialog && <Dialog details={dialog} close={closeDialog} />}
  </ActionContext.Provider>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
