import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CountryCitySelector from './App'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
