import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DataProvider from './Context/DataContext.jsx'
import ThemeProvider from './Context/ThemeContext.jsx'
import AuthoProvider from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthoProvider>
      <ThemeProvider>
        <DataProvider>
           <App />
        </DataProvider>
      </ThemeProvider>
    </AuthoProvider>
  </StrictMode>,
)
