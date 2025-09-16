import {BrowserRouter} from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import userContext from './context/userContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
     <userContext>
      <App />
      </userContext>
   
  </BrowserRouter>,
)
