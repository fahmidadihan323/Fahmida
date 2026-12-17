import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import App from './App'
import { AppProvider } from './context/AppContext'
import { site } from './config/site'
import './index.css'

// Optional privacy-friendly analytics (only when VITE_PLAUSIBLE_DOMAIN is set)
if (site.plausibleDomain) {
  const s = document.createElement('script')
  s.defer = true
  s.dataset.domain = site.plausibleDomain
  s.src = 'https://plausible.io/js/script.js'
  document.head.appendChild(s)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <AppProvider>
          <App />
        </AppProvider>
      </MotionConfig>
    </BrowserRouter>
  </React.StrictMode>
)
