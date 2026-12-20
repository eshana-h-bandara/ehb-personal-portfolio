import { MotionConfig } from 'framer-motion'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { NavigationProvider } from './context/NavigationProvider'
import { ThemeProvider } from './themes/ThemeProvider'
import './styles/index.css'

const container = document.getElementById('root')
if (!container) throw new Error('Missing #root element in index.html')

createRoot(container).render(
  <StrictMode>
    <ThemeProvider>
      <NavigationProvider>
        {/* Turns off movement, including the shared image, for reduced motion. */}
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </NavigationProvider>
    </ThemeProvider>
  </StrictMode>,
)
