import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import PinkApp from './pink/PinkApp.tsx'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
if (location.hash) (window as unknown as { __h?: string }).__h = location.hash
if (location.hash) history.replaceState(null, '', location.pathname + location.search)
window.scrollTo(0, 0)
window.addEventListener('pageshow', () => window.scrollTo(0, 0))

const pink = location.search.includes('pink') || location.pathname.startsWith('/pink')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {pink ? <PinkApp /> : <App />}
  </StrictMode>,
)
