import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import ThemeContextProvider from './Context/ThemeContext.jsx'


import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeContextProvider>
      <App/>
    </ThemeContextProvider>
  </BrowserRouter>,
)
