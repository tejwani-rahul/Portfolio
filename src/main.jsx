import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource-variable/fraunces'
import './index.css'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

export function Root() {
  return (
    <>
      <App />
      <Analytics />
      <SpeedInsights />
    </>
  )
}

if (typeof document !== 'undefined') {
  hydrateRoot(
    document.getElementById('root'),
    <StrictMode>
      <Root />
    </StrictMode>,
  )
}
