import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
/* Tailwind via CDN - no PostCSS issues */
import App from './App.tsx'
import { FinanceProvider } from './contexts/FinanceContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FinanceProvider>
      <App />
    </FinanceProvider>
  </StrictMode>,
)
