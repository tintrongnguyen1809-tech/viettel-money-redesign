import { createRoot } from 'react-dom/client'
import '@fontsource-variable/roboto'
import '@fontsource-variable/inter'
import './fonts.css'
import HomePage from './pages/HomePage.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(<HomePage />)
