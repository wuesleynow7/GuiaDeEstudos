import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' //importou o estilo padrao
import App from './App.jsx'//importou o componente App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

