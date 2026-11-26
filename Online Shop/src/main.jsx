import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { Auth } from './Auth.jsx'
import { Usecart } from './Usecart.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Auth>
      <Usecart>
        <App />
      </Usecart>
    </Auth>
    </BrowserRouter>
      </StrictMode>
)
