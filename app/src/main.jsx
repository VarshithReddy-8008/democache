import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SendSms from './SendSms.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <SendSms /> */}
  </StrictMode>,
)
