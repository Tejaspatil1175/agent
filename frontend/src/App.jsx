import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Paywall from './pages/Paywall'
import PaywallView from './pages/PaywallView'
import Agent from './pages/Agent'
import Escrow from './pages/Escrow'
import Invoice from './pages/Invoice'

function App() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/dashboard" 
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />} 
          />
          <Route 
            path="/paywall" 
            element={isAuthenticated ? <Paywall /> : <Navigate to="/" />} 
          />
          <Route 
            path="/paywall/:id" 
            element={<PaywallView />} 
          />
          <Route 
            path="/agent" 
            element={isAuthenticated ? <Agent /> : <Navigate to="/" />} 
          />
          <Route 
            path="/escrow" 
            element={isAuthenticated ? <Escrow /> : <Navigate to="/" />} 
          />
          <Route 
            path="/invoice" 
            element={isAuthenticated ? <Invoice /> : <Navigate to="/" />} 
          />
        </Routes>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </div>
    </Router>
  )
}

export default App
