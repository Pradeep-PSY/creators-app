import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthFlowProvider } from './context/AuthFlowContext.jsx'
import { DashboardDataProvider } from './context/DashboardDataContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthFlowProvider>
      <DashboardDataProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </DashboardDataProvider>
    </AuthFlowProvider>
  </StrictMode>,
)
