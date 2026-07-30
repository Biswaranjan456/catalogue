import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { sendLog } from './services/logSentinel'

sendLog(
  "INFO",
  "catalogue-frontend",
  "Application started"
);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
