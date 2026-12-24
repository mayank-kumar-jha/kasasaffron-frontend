import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n.js'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'

// Each page sets its own description; drop the static home-page fallback.
document.querySelector('meta[data-static-seo]')?.remove()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
)
