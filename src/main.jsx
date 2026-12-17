import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthFlowProvider } from './context/AuthFlowContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthFlowProvider>
      <App />
    </AuthFlowProvider>
  </StrictMode>,
)
