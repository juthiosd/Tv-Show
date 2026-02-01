import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './Routes/routes'
import { RouterProvider } from 'react-router'
//import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className = 'font-sans'>
      <RouterProvider router={router}/>
    </div>
  </StrictMode>,
)
