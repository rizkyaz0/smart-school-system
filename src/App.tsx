import { BrowserRouter as Router } from 'react-router-dom'
import { AppRoutes } from './routes'
import './index.css'
import MainLayout from './components/layout/MainLayout'
import { Toaster } from '@/components/ui/sonner'

function App() {
  return (
    <Router>
      <MainLayout>
        <AppRoutes />
      </MainLayout>
      <Toaster richColors closeButton />
    </Router>
  )
}

export default App

