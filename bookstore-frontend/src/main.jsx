import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import SearchContextShare from './context/SearchContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="533671861886-pnr5kbopqqkpahvj6pd0vrmlip00f0go.apps.googleusercontent.com">
      <SearchContextShare>
        <App />
      </SearchContextShare>
    </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
